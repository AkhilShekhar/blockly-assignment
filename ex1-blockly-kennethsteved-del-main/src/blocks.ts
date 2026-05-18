import * as Blockly from 'blockly';

export function defineBlocks() {
  Blockly.defineBlocksWithJsonArray([
    {
      type: 'rbac_policy',
      message0: 'Policy %1 Roles %2 Rules %3',
      args0: [
        {
          type: 'field_input',
          name: 'NAME',
          text: 'FleetVehicleManagement',
        },
        {
          type: 'input_statement',
          name: 'ROLES',
          check: 'rbac_role',
        },
        {
          type: 'input_statement',
          name: 'RULES',
          check: 'rbac_rule',
        },
      ],
      colour: 230,
    },

    {
      type: 'rbac_role',
      message0: 'Role %1',
      args0: [
        {
          type: 'field_dropdown',
          name: 'ROLE',
          options: [
            ['LogisticsDirector', 'LOGISTICSDIRECTOR'],
            ['Dispatcher', 'DISPATCHER'],
            ['Driver', 'DRIVER'],
          ],
        },
      ],
      previousStatement: 'rbac_role',
      nextStatement: 'rbac_role',
      colour: 160,
    },

    {
      type: 'rbac_rule',
      message0: 'Effect %1 Action %2 Resources %3',
      args0: [
        {
          type: 'field_dropdown',
          name: 'EFFECT',
          options: [
            ['Allow', 'Allow'],
            ['Deny', 'Deny'],
          ],
        },
        {
          type: 'field_dropdown',
          name: 'ACTION',
          options: [
            ['Decommission', 'DECOMMISSION'],
            ['Assign', 'ASSIGN'],
            ['Drive', 'DRIVE'],
          ],
        },
        {
          type: 'input_statement',
          name: 'RESOURCES',
          check: 'rbac_resource',
        },
      ],
      previousStatement: 'rbac_rule',
      nextStatement: 'rbac_rule',
      colour: 20,
    },

    {
      type: 'rbac_resource',
      message0: 'Resource %1',
      args0: [
        {
          type: 'field_dropdown',
          name: 'RES',
          options: [
            ['HeavyTrucks', 'HEAVYTRUCKS'],
            ['DeliveryRoutes', 'DELIVERYROUTES'],
            ['VehicleKeys', 'VEHICLEKEYS'],
          ],
        },
      ],
      previousStatement: 'rbac_resource',
      nextStatement: 'rbac_resource',
      colour: 65,
    },
  ]);
}