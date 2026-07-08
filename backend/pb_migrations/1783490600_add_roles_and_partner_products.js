/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const users = app.findCollectionByNameOrId('users');

  users.listRule = "id = @request.auth.id || @request.auth.app_role = 'admin' || @request.auth.app_role = 'support'";
  users.viewRule = users.listRule;
  users.updateRule = "id = @request.auth.id || @request.auth.app_role = 'admin' || @request.auth.app_role = 'support'";

  users.fields.add(
    new Field({
      name: 'app_role',
      type: 'select',
      values: ['member', 'subscriber', 'support', 'partner_manager', 'admin'],
      maxSelect: 1,
      required: true
    }),
    new Field({
      name: 'partnership_status',
      type: 'select',
      values: ['none', 'pending', 'active', 'suspended'],
      maxSelect: 1,
      required: true
    })
  );

  app.save(users);

  const partnerProducts = new Collection({
    type: 'base',
    name: 'partner_products',
    listRule: "@request.auth.id != ''",
    viewRule: "@request.auth.id != ''",
    createRule:
      "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager')",
    updateRule:
      "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager')",
    deleteRule:
      "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager')",
    fields: [
      {
        name: 'name',
        type: 'text',
        max: 140,
        presentable: true,
        required: true
      },
      {
        name: 'partner_name',
        type: 'text',
        max: 140,
        required: true
      },
      {
        name: 'target_category',
        type: 'select',
        values: [
          'all',
          'travel',
          'camping',
          'school',
          'beach',
          'commute',
          'theme_park',
          'health',
          'event',
          'outdoors',
          'custom'
        ],
        maxSelect: 1,
        required: true
      },
      {
        name: 'description',
        type: 'text',
        max: 400,
        required: true
      },
      {
        name: 'price_note',
        type: 'text',
        max: 80
      },
      {
        name: 'affiliate_url',
        type: 'url',
        required: true
      },
      {
        name: 'commission_model',
        type: 'select',
        values: ['rev_share', 'flat_fee', 'cpa', 'hybrid'],
        maxSelect: 1,
        required: true
      },
      {
        name: 'is_active',
        type: 'bool',
        required: true
      },
      {
        name: 'priority',
        type: 'number',
        onlyInt: true,
        min: 0
      },
      {
        name: 'created_by',
        type: 'relation',
        collectionId: users.id,
        cascadeDelete: false,
        maxSelect: 1
      }
    ]
  });

  app.save(partnerProducts);

  const partnerClicks = new Collection({
    type: 'base',
    name: 'partner_clicks',
    listRule:
      "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager' || user = @request.auth.id)",
    viewRule:
      "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager' || user = @request.auth.id)",
    createRule: "@request.auth.id != '' && user = @request.auth.id",
    updateRule: null,
    deleteRule: null,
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
        name: 'product',
        type: 'relation',
        collectionId: partnerProducts.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true
      },
      {
        name: 'activity_category',
        type: 'text',
        max: 40
      },
      {
        name: 'placement',
        type: 'text',
        max: 80
      }
    ]
  });

  app.save(partnerClicks);

  const allUsers = app.findRecordsByFilter('users', '', '', 2000, 0);

  allUsers.forEach((record) => {
    if (!record.get('app_role')) {
      record.set('app_role', 'member');
    }

    if (!record.get('partnership_status')) {
      record.set('partnership_status', 'none');
    }

    app.save(record);
  });
}, (app) => {
  app.delete(app.findCollectionByNameOrId('partner_clicks'));
  app.delete(app.findCollectionByNameOrId('partner_products'));

  const users = app.findCollectionByNameOrId('users');
  users.listRule = 'id = @request.auth.id';
  users.viewRule = 'id = @request.auth.id';
  users.updateRule = 'id = @request.auth.id';
  users.fields.removeByName('app_role');
  users.fields.removeByName('partnership_status');
  app.save(users);
});
