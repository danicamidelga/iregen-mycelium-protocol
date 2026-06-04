// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Script, console} from "forge-std/Script.sol";
import {RegenToken} from "../src/RegenToken.sol";

/// @notice Deploys the $REGEN utility token for local development (Anvil).
/// @dev Reads configuration from environment variables:
///      - PRIVATE_KEY: deployer key (use an Anvil test key locally, never a real key).
///      - INITIAL_SUPPLY (optional): minted to the deployer/treasury. Defaults to 10M.
///      - MAX_SUPPLY (optional): hard cap. Defaults to 100M.
contract DeployRegenToken is Script {
    function run() external returns (RegenToken token) {
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");
        address treasury = vm.addr(deployerKey);

        uint256 initialSupply = vm.envOr("INITIAL_SUPPLY", uint256(10_000_000 ether));
        uint256 maxSupply = vm.envOr("MAX_SUPPLY", uint256(100_000_000 ether));

        vm.startBroadcast(deployerKey);
        token = new RegenToken(treasury, initialSupply, maxSupply);
        vm.stopBroadcast();

        console.log("RegenToken deployed at:", address(token));
        console.log("Treasury (initial supply holder):", treasury);
        console.log("Initial supply:", initialSupply);
        console.log("Max supply:", maxSupply);
    }
}
