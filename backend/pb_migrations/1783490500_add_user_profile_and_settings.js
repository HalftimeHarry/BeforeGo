/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const users = app.findCollectionByNameOrId('users');

  const userProfile = new Collection({
    type: 'base',
    name: 'user_profile',
    listRule: 'user = @request.auth.id',
    viewRule: 'user = @request.auth.id',
    createRule: "@request.auth.id != '' && user = @request.auth.id",
    updateRule: 'user = @request.auth.id',
    deleteRule: 'user = @request.auth.id',
    fields: [
      {
        name: 'user',
        type: 'relation',
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true
      },
      {
        name: 'home_environment',
        type: 'text',
        max: 40
      },
      {
        name: 'climate_notes',
        type: 'text',
        max: 240
      },
      {
        name: 'region',
        type: 'text',
        max: 120
      },
      {
        name: 'terrain_notes',
        type: 'text',
        max: 240
      },
      {
        name: 'seasonal_context',
        type: 'text',
        max: 160
      }
    ]
  });

  app.save(userProfile);

  const userSettings = new Collection({
    type: 'base',
    name: 'user_settings',
    listRule: 'user = @request.auth.id',
    viewRule: 'user = @request.auth.id',
    createRule: "@request.auth.id != '' && user = @request.auth.id",
    updateRule: 'user = @request.auth.id',
    deleteRule: 'user = @request.auth.id',
    fields: [
      {
        name: 'user',
        type: 'relation',
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true
      },
      {
        name: 'checklist_detail',
        type: 'select',
        values: ['brief', 'balanced', 'thorough'],
        maxSelect: 1,
        required: true
      },
      {
        name: 'packing_style',
        type: 'select',
        values: ['minimal', 'balanced', 'thorough'],
        maxSelect: 1,
        required: true
      },
      {
        name: 'ai_tone',
        type: 'select',
        values: ['practical', 'friendly', 'upbeat', 'calm'],
        maxSelect: 1,
        required: true
      },
      {
        name: 'climate_sensitivity',
        type: 'select',
        values: ['standard', 'high', 'very high'],
        maxSelect: 1,
        required: true
      },
      {
        name: 'priority_notes',
        type: 'text',
        max: 500
      }
    ]
  });

  app.save(userSettings);
}, (app) => {
  app.delete(app.findCollectionByNameOrId('user_settings'));
  app.delete(app.findCollectionByNameOrId('user_profile'));
});
