import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

export const generator = javascriptGenerator;

generator.INDENT = '  ';

// helper function to read block output into  list 
function getList(code: string): string[] {
  return code
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);
}

/*
 Role Block 
 */
generator.forBlock['rbac_role'] = (block: Blockly.Block): string => {
  const role = block.getFieldValue('ROLE');
  return `"${role}"\n`;
};

/*
 Resource Blck
 */
generator.forBlock['rbac_resource'] = (block: Blockly.Block): string => {
  const resource = block.getFieldValue('RES');
  return `"${resource}"\n`;
};

/*
 Rule Block
 */
generator.forBlock['rbac_rule'] = (block: Blockly.Block): string => {
  const effect = block.getFieldValue('EFFECT');
  const action = block.getFieldValue('ACTION');

  const resourcesRaw = generator.statementToCode(block, 'RESOURCES');
  const resources = getList(resourcesRaw);

  const resourceArray =
    resources.length > 0 ? `[${resources.join(', ')}]` : '[]';
    const returnValue =
    effect === 'ALLOW' ? '"Allow"' : '"Deny"';

  return `
if (action === "${action}" && ${resourceArray}.includes(resource)) {
  return ${returnValue};
}
`;
};

/*
 Policu Block
 */
generator.forBlock['rbac_policy'] = (block: Blockly.Block): string => {
  const name = block.getFieldValue('NAME');

  const rolesRaw = generator.statementToCode(block, 'ROLES');
  const rulesCode = generator.statementToCode(block, 'RULES');

  const roles = getList(rolesRaw);
  const roleArray =
    roles.length > 0 ? `[${roles.join(', ')}]` : '[]';

  return `
function ${name}(role, action, resource) {

  const allowedRoles = ${roleArray};

  if (!allowedRoles.includes(role)) {
    return "Deny";
  }

${rulesCode}
  return "Deny";
}
`;
};