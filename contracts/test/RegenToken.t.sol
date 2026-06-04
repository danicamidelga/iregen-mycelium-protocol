// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Test} from "forge-std/Test.sol";
import {RegenToken} from "../src/RegenToken.sol";
import {IERC20Errors} from "@openzeppelin/contracts/interfaces/draft-IERC6093.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";

contract RegenTokenTest is Test {
    RegenToken internal token;

    address internal gameContract = makeAddr("gameContract");
    address internal initiative = makeAddr("initiative");
    address internal funder = makeAddr("funder");

    uint256 internal constant INITIAL_SUPPLY = 10_000_000 ether;
    uint256 internal constant MAX_SUPPLY = 100_000_000 ether;

    event CommunicationOpened(address indexed initiative, address indexed funder, uint256 amount);

    function setUp() public {
        // Initial supply is assigned to the game contract for distribution.
        token = new RegenToken(gameContract, INITIAL_SUPPLY, MAX_SUPPLY);
    }

    /*//////////////////////////////////////////////////////////////
                              METADATA
    //////////////////////////////////////////////////////////////*/

    function test_Metadata() public view {
        assertEq(token.name(), "iRegen Utility Token");
        assertEq(token.symbol(), "REGEN");
        assertEq(token.decimals(), 18);
        assertEq(token.maxSupply(), MAX_SUPPLY);
        assertEq(token.owner(), gameContract);
    }

    /*//////////////////////////////////////////////////////////////
                          INITIAL DISTRIBUTION
    //////////////////////////////////////////////////////////////*/

    function test_InitialSupplyAssignedToGameContract() public view {
        assertEq(token.totalSupply(), INITIAL_SUPPLY);
        assertEq(token.balanceOf(gameContract), INITIAL_SUPPLY);
    }

    function test_RevertWhen_InitialSupplyExceedsMax() public {
        vm.expectRevert(
            abi.encodeWithSelector(RegenToken.MaxSupplyExceeded.selector, MAX_SUPPLY + 1, MAX_SUPPLY)
        );
        new RegenToken(gameContract, MAX_SUPPLY + 1, MAX_SUPPLY);
    }

    /*//////////////////////////////////////////////////////////////
                        spendForCommunication
    //////////////////////////////////////////////////////////////*/

    function test_SpendForCommunication_TransfersExactAmount() public {
        uint256 amount = 1_000 ether;
        // Fund the initiative from the game contract treasury.
        vm.prank(gameContract);
        token.transfer(initiative, amount);

        assertEq(token.balanceOf(initiative), amount);
        assertEq(token.balanceOf(funder), 0);

        vm.expectEmit(true, true, false, true);
        emit CommunicationOpened(initiative, funder, amount);

        vm.prank(initiative);
        token.spendForCommunication(funder, amount);

        // Exact amount moved from initiative to funder; total supply unchanged.
        assertEq(token.balanceOf(initiative), 0);
        assertEq(token.balanceOf(funder), amount);
        assertEq(token.totalSupply(), INITIAL_SUPPLY);
    }

    function test_RevertWhen_SpendingMoreThanBalance() public {
        // Initiative has no tokens -> unauthorized/overspend must revert.
        vm.prank(initiative);
        vm.expectRevert(
            abi.encodeWithSelector(IERC20Errors.ERC20InsufficientBalance.selector, initiative, 0, 1 ether)
        );
        token.spendForCommunication(funder, 1 ether);
    }

    function test_RevertWhen_FunderIsZeroAddress() public {
        vm.prank(initiative);
        vm.expectRevert(RegenToken.InvalidFunder.selector);
        token.spendForCommunication(address(0), 1 ether);
    }

    function test_RevertWhen_FunderIsSelf() public {
        vm.prank(initiative);
        vm.expectRevert(RegenToken.InvalidFunder.selector);
        token.spendForCommunication(initiative, 1 ether);
    }

    function test_RevertWhen_AmountIsZero() public {
        vm.prank(initiative);
        vm.expectRevert(RegenToken.AmountZero.selector);
        token.spendForCommunication(funder, 0);
    }

    /*//////////////////////////////////////////////////////////////
                                MINT
    //////////////////////////////////////////////////////////////*/

    function test_OwnerCanMintUpToCap() public {
        uint256 remaining = MAX_SUPPLY - INITIAL_SUPPLY;
        vm.prank(gameContract);
        token.mint(initiative, remaining);
        assertEq(token.totalSupply(), MAX_SUPPLY);
        assertEq(token.balanceOf(initiative), remaining);
    }

    function test_RevertWhen_MintExceedsCap() public {
        uint256 remaining = MAX_SUPPLY - INITIAL_SUPPLY;
        vm.prank(gameContract);
        vm.expectRevert(
            abi.encodeWithSelector(RegenToken.MaxSupplyExceeded.selector, MAX_SUPPLY + 1, MAX_SUPPLY)
        );
        token.mint(initiative, remaining + 1);
    }

    function test_RevertWhen_NonOwnerMints() public {
        vm.prank(initiative);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, initiative));
        token.mint(initiative, 1 ether);
    }

    /*//////////////////////////////////////////////////////////////
                            PAUSABLE
    //////////////////////////////////////////////////////////////*/

    function test_PauseBlocksTransfersAndCommunication() public {
        uint256 amount = 1_000 ether;
        vm.prank(gameContract);
        token.transfer(initiative, amount);

        vm.prank(gameContract);
        token.pause();
        assertTrue(token.paused());

        // Plain ERC20 transfers are blocked while paused.
        vm.prank(initiative);
        vm.expectRevert(Pausable.EnforcedPause.selector);
        token.transfer(funder, amount);

        // spendForCommunication is blocked while paused.
        vm.prank(initiative);
        vm.expectRevert(Pausable.EnforcedPause.selector);
        token.spendForCommunication(funder, amount);

        // After unpause, communication works again.
        vm.prank(gameContract);
        token.unpause();
        assertFalse(token.paused());

        vm.prank(initiative);
        token.spendForCommunication(funder, amount);
        assertEq(token.balanceOf(funder), amount);
    }

    function test_RevertWhen_NonOwnerPauses() public {
        vm.prank(initiative);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, initiative));
        token.pause();
    }

    /*//////////////////////////////////////////////////////////////
                            FUZZING
    //////////////////////////////////////////////////////////////*/

    function testFuzz_SpendForCommunication(uint256 amount) public {
        amount = bound(amount, 1, INITIAL_SUPPLY);
        vm.prank(gameContract);
        token.transfer(initiative, amount);

        vm.prank(initiative);
        token.spendForCommunication(funder, amount);

        assertEq(token.balanceOf(funder), amount);
        assertEq(token.balanceOf(initiative), 0);
    }
}
