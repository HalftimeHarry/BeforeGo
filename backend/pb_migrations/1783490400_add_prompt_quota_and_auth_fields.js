/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const users = app.findCollectionByNameOrId('users');

  users.fields.add(
    new Field({
      name: 'prompt_generation_count',
      type: 'number',
      onlyInt: true,
      min: 0
    }),
    new Field({
      name: 'free_prompt_limit',
      type: 'number',
      onlyInt: true,
      min: 0
    }),
    new Field({
      name: 'subscription_status',
      type: 'select',
      values: ['free', 'active', 'past_due', 'canceled'],
      maxSelect: 1,
      required: true
    }),
    new Field({
      name: 'billing_customer_id',
      type: 'text',
      max: 120
    })
  );

  app.save(users);

  const promptGenerations = new Collection({
    type: 'base',
    name: 'prompt_generations',
    listRule: 'user = @request.auth.id',
    viewRule: 'user = @request.auth.id',
    createRule: "@request.auth.id != '' && user = @request.auth.id",
    updateRule: null,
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
        name: 'activity_prompt',
        type: 'text',
        max: 240,
        required: true
      },
      {
        name: 'source',
        type: 'text',
        max: 60
      }
    ]
  });

  app.save(promptGenerations);
}, (app) => {
  app.delete(app.findCollectionByNameOrId('prompt_generations'));

  const users = app.findCollectionByNameOrId('users');
  users.fields.removeByName('prompt_generation_count');
  users.fields.removeByName('free_prompt_limit');
  users.fields.removeByName('subscription_status');
  users.fields.removeByName('billing_customer_id');
  app.save(users);
});