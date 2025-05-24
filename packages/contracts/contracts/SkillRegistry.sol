// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SkillRegistry {
    struct Skill {
        uint256 id;
        string name;
    }

    mapping(uint256 => Skill) public skills;
    mapping(address => uint256[]) public employeeSkills;

    address public admin;
    uint256 private nextSkillId;

    constructor() {
        admin = msg.sender;
        nextSkillId = 1;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Not authorized");
        _;
    }

    function createSkill(string memory name) public onlyAdmin {
        skills[nextSkillId] = Skill(nextSkillId, name);
        nextSkillId++;
    }

    function assignSkill(address employee, uint256 skillId) public onlyAdmin {
        employeeSkills[employee].push(skillId);
    }

    function getSkillsFor(address employee) public view returns (Skill[] memory) {
        uint256[] memory skillIds = employeeSkills[employee];
        Skill[] memory userSkills = new Skill[](skillIds.length);
        for (uint i = 0; i < skillIds.length; i++) {
            userSkills[i] = skills[skillIds[i]];
        }
        return userSkills;
    }
}
