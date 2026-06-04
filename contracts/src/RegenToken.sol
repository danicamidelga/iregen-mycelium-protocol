// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Pausable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title iRegen Utility Token ($REGEN)
/// @notice Network utility token that powers the closed-loop economy of the
///         iRegen Mycelium Protocol simulator. Initiatives (ReFi startups)
///         spend $REGEN to open communication channels with funders, mitigating
///         message spam, while funders earn and reinject tokens back into the
///         network, emulating nutrient redistribution in a mycelial network.
/// @dev Supply is capped (limited). Transfers can be globally paused by the
///      owner (intended to be the game contract / treasury) and the token uses
///      OpenZeppelin's audited ERC20, Ownable and Pausable building blocks.
contract RegenToken is ERC20, ERC20Pausable, Ownable {
    /// @notice Hard cap on the total supply that can ever exist (limited supply).
    uint256 public immutable maxSupply;

    /// @notice Emitted when an initiative opens a communication channel with a
    ///         funder by spending $REGEN as an anti-spam stake.
    /// @param initiative The address spending tokens (msg.sender).
    /// @param funder The funder receiving the tokens.
    /// @param amount The amount of $REGEN transferred.
    event CommunicationOpened(address indexed initiative, address indexed funder, uint256 amount);

    error MaxSupplyExceeded(uint256 attemptedSupply, uint256 maxSupply);
    error InvalidFunder();
    error AmountZero();

    /// @param initialOwner The address that owns the token and receives the
    ///        initial supply (the game contract / treasury responsible for
    ///        initial distribution across the network).
    /// @param initialSupply The amount minted to `initialOwner` at deployment.
    /// @param maxSupply_ The hard cap on total supply. Must be >= initialSupply.
    constructor(address initialOwner, uint256 initialSupply, uint256 maxSupply_)
        ERC20("iRegen Utility Token", "REGEN")
        Ownable(initialOwner)
    {
        if (initialSupply > maxSupply_) {
            revert MaxSupplyExceeded(initialSupply, maxSupply_);
        }
        maxSupply = maxSupply_;
        _mint(initialOwner, initialSupply);
    }

    /// @notice Spend $REGEN to open a communication channel with a funder.
    /// @dev Transfers `amount` from the caller (an initiative) directly to the
    ///      `funder`. The funder thus earns tokens for accepting the contact,
    ///      reinforcing the circular economy. Reverts (via ERC20) if the caller
    ///      has insufficient balance, preventing unauthorized transfers.
    /// @param funder The funder to open communication with.
    /// @param amount The amount of $REGEN to spend.
    function spendForCommunication(address funder, uint256 amount) external whenNotPaused {
        if (funder == address(0) || funder == msg.sender) {
            revert InvalidFunder();
        }
        if (amount == 0) {
            revert AmountZero();
        }
        _transfer(msg.sender, funder, amount);
        emit CommunicationOpened(msg.sender, funder, amount);
    }

    /// @notice Mint additional $REGEN, respecting the hard cap.
    /// @dev Restricted to the owner (game contract) for controlled distribution.
    /// @param to The recipient of the newly minted tokens.
    /// @param amount The amount to mint.
    function mint(address to, uint256 amount) external onlyOwner {
        if (totalSupply() + amount > maxSupply) {
            revert MaxSupplyExceeded(totalSupply() + amount, maxSupply);
        }
        _mint(to, amount);
    }

    /// @notice Pause all token transfers. Only callable by the owner.
    function pause() external onlyOwner {
        _pause();
    }

    /// @notice Resume all token transfers. Only callable by the owner.
    function unpause() external onlyOwner {
        _unpause();
    }

    /// @dev Resolves the multiple-inheritance _update hook between ERC20 and
    ///      ERC20Pausable so the pause guard is enforced on every transfer/mint.
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }
}
