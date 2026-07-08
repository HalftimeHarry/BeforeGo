/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const ownerRule = "user = @request.auth.id";
  const ownerCreateRule = "@request.auth.id != '' && user = @request.auth.id";
  const selfRule = "id = @request.auth.id";
  const collectionNames = [
    "forgotten_items",
    "checklist_items",
    "checklists",
    "activity_templates",
    "activities",
    "users",
  ];

  collectionNames.forEach((name) => {
    try {
      app.delete(app.findCollectionByNameOrId(name));
    } catch (_) {}
  });

  const users = new Collection({
    type: "auth",
    name: "users",
    listRule: selfRule,
    viewRule: selfRule,
    createRule: "",
    updateRule: selfRule,
    deleteRule: selfRule,
    fields: [
      {
        name: "name",
        type: "text",
        max: 120,
        presentable: true,
      },
      {
        name: "preferences_json",
        type: "text",
        max: 2000,
      },
    ],
  });
  app.save(users);

  const activities = new Collection({
    type: "base",
    name: "activities",
    listRule: ownerRule,
    viewRule: ownerRule,
    createRule: ownerCreateRule,
    updateRule: ownerRule,
    deleteRule: ownerRule,
    fields: [
      {
        name: "user",
        type: "relation",
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "title",
        type: "text",
        max: 160,
        presentable: true,
        required: true,
      },
      {
        name: "category",
        type: "select",
        values: [
          "travel",
          "camping",
          "school",
          "beach",
          "commute",
          "theme_park",
          "health",
          "event",
          "outdoors",
          "custom",
        ],
        maxSelect: 1,
      },
      {
        name: "activity_date",
        type: "date",
      },
      {
        name: "location_label",
        type: "text",
        max: 160,
      },
      {
        name: "summary",
        type: "text",
        max: 500,
      },
      {
        name: "status",
        type: "select",
        values: ["draft", "planned", "completed", "archived"],
        maxSelect: 1,
        required: true,
      },
      {
        name: "remember_for_later",
        type: "bool",
      },
    ],
  });
  app.save(activities);

  const activityTemplates = new Collection({
    type: "base",
    name: "activity_templates",
    listRule: ownerRule,
    viewRule: ownerRule,
    createRule: ownerCreateRule,
    updateRule: ownerRule,
    deleteRule: ownerRule,
    fields: [
      {
        name: "user",
        type: "relation",
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "name",
        type: "text",
        max: 160,
        presentable: true,
        required: true,
      },
      {
        name: "category",
        type: "select",
        values: [
          "travel",
          "camping",
          "school",
          "beach",
          "commute",
          "theme_park",
          "health",
          "event",
          "outdoors",
          "custom",
        ],
        maxSelect: 1,
      },
      {
        name: "prompt",
        type: "text",
        max: 240,
        required: true,
      },
      {
        name: "description",
        type: "text",
        max: 500,
      },
      {
        name: "is_favorite",
        type: "bool",
      },
    ],
  });
  app.save(activityTemplates);

  const checklists = new Collection({
    type: "base",
    name: "checklists",
    listRule: ownerRule,
    viewRule: ownerRule,
    createRule: ownerCreateRule,
    updateRule: ownerRule,
    deleteRule: ownerRule,
    fields: [
      {
        name: "user",
        type: "relation",
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "activity",
        type: "relation",
        collectionId: activities.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "template",
        type: "relation",
        collectionId: activityTemplates.id,
        cascadeDelete: false,
        maxSelect: 1,
      },
      {
        name: "title",
        type: "text",
        max: 160,
        presentable: true,
        required: true,
      },
      {
        name: "status",
        type: "select",
        values: ["draft", "active", "completed", "archived"],
        maxSelect: 1,
        required: true,
      },
      {
        name: "generation_source",
        type: "text",
        max: 60,
      },
      {
        name: "notes",
        type: "text",
        max: 1000,
      },
    ],
  });
  app.save(checklists);

  const checklistItems = new Collection({
    type: "base",
    name: "checklist_items",
    listRule: ownerRule,
    viewRule: ownerRule,
    createRule: ownerCreateRule,
    updateRule: ownerRule,
    deleteRule: ownerRule,
    fields: [
      {
        name: "user",
        type: "relation",
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "checklist",
        type: "relation",
        collectionId: checklists.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "label",
        type: "text",
        max: 160,
        presentable: true,
        required: true,
      },
      {
        name: "notes",
        type: "text",
        max: 500,
      },
      {
        name: "sort_order",
        type: "number",
        onlyInt: true,
      },
      {
        name: "is_checked",
        type: "bool",
      },
      {
        name: "source",
        type: "text",
        max: 60,
      },
    ],
  });
  app.save(checklistItems);

  const forgottenItems = new Collection({
    type: "base",
    name: "forgotten_items",
    listRule: ownerRule,
    viewRule: ownerRule,
    createRule: ownerCreateRule,
    updateRule: ownerRule,
    deleteRule: ownerRule,
    fields: [
      {
        name: "user",
        type: "relation",
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
        required: true,
      },
      {
        name: "activity",
        type: "relation",
        collectionId: activities.id,
        cascadeDelete: true,
        maxSelect: 1,
      },
      {
        name: "label",
        type: "text",
        max: 160,
        presentable: true,
        required: true,
      },
      {
        name: "notes",
        type: "text",
        max: 500,
      },
      {
        name: "times_forgotten",
        type: "number",
        min: 0,
        onlyInt: true,
      },
      {
        name: "last_forgotten_at",
        type: "date",
      },
    ],
  });
  app.save(forgottenItems);
}, (app) => {
  [
    "forgotten_items",
    "checklist_items",
    "checklists",
    "activity_templates",
    "activities",
    "users",
  ].forEach((name) => {
    app.delete(app.findCollectionByNameOrId(name));
  });
});