#!/usr/bin/env node

/**
 * PocketBase Schema Setup Script
 * Recreates all collections from migrations using the PocketBase API
 * 
 * Usage: node setup-pocketbase.js <POCKETBASE_URL>
 * Reads admin credentials from .env (DEV_POCKETBASE_SUPERADMIN_EMAIL, DEV_POCKETBASE_SUPERADMIN_PASSWORD)
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Load .env file
require('dotenv').config({ path: path.join(__dirname, '.env') });

const args = process.argv.slice(2);
if (args.length < 1) {
  console.error('Usage: node setup-pocketbase.js <POCKETBASE_URL>');
  console.error('Example: node setup-pocketbase.js https://pocketbase-production-52ff.up.railway.app');
  process.exit(1);
}

const PB_URL = args[0];
const ADMIN_EMAIL = process.env.DEV_POCKETBASE_SUPERADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.DEV_POCKETBASE_SUPERADMIN_PASSWORD;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Error: DEV_POCKETBASE_SUPERADMIN_EMAIL and DEV_POCKETBASE_SUPERADMIN_PASSWORD not found in .env');
  process.exit(1);
}
const baseUrl = new URL(PB_URL);

let token = '';

function request(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: baseUrl.hostname,
      port: baseUrl.port || 443,
      path: `/api${path}`,
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          if (res.statusCode >= 400) {
            reject(new Error(`${res.statusCode}: ${JSON.stringify(parsed)}`));
          } else {
            resolve(parsed);
          }
        } catch (e) {
          reject(new Error(`Failed to parse response: ${body}`));
        }
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function authenticate() {
  console.log('Authenticating as admin...');
  const response = await request('POST', '/admins/auth-with-password', {
    identity: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  });
  token = response.token;
  console.log('✓ Authenticated');
}

async function createCollection(collection) {
  console.log(`Creating collection: ${collection.name}`);
  try {
    await request('POST', '/collections', collection);
    console.log(`✓ ${collection.name}`);
  } catch (e) {
    console.error(`✗ ${collection.name}: ${e.message}`);
    throw e;
  }
}

async function setup() {
  try {
    await authenticate();

    // Users collection (auth type)
    await createCollection({
      name: 'users',
      type: 'auth',
      schema: [
        {
          name: 'name',
          type: 'text',
          max: 120,
          presentable: true,
        },
        {
          name: 'preferences_json',
          type: 'text',
          max: 2000,
        },
        {
          name: 'prompt_generation_count',
          type: 'number',
          onlyInt: true,
          min: 0,
        },
        {
          name: 'free_prompt_limit',
          type: 'number',
          onlyInt: true,
          min: 0,
        },
        {
          name: 'subscription_status',
          type: 'select',
          values: ['free', 'active', 'past_due', 'canceled'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'billing_customer_id',
          type: 'text',
          max: 120,
        },
        {
          name: 'app_role',
          type: 'select',
          values: ['member', 'subscriber', 'support', 'partner_manager', 'admin'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'partnership_status',
          type: 'select',
          values: ['none', 'pending', 'active', 'suspended'],
          maxSelect: 1,
          required: true,
        },
      ],
      listRule: "id = @request.auth.id || @request.auth.app_role = 'admin' || @request.auth.app_role = 'support'",
      viewRule: "id = @request.auth.id || @request.auth.app_role = 'admin' || @request.auth.app_role = 'support'",
      createRule: '',
      updateRule: "id = @request.auth.id || @request.auth.app_role = 'admin' || @request.auth.app_role = 'support'",
      deleteRule: "id = @request.auth.id",
    });

    // Get users ID for relations
    const collections = await request('GET', '/collections?perPage=500');
    const usersCollection = collections.items.find(c => c.name === 'users');
    const usersId = usersCollection.id;

    // Activities collection
    await createCollection({
      name: 'activities',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          max: 160,
          presentable: true,
          required: true,
        },
        {
          name: 'category',
          type: 'select',
          values: ['travel', 'camping', 'school', 'beach', 'commute', 'theme_park', 'health', 'event', 'outdoors', 'custom'],
          maxSelect: 1,
        },
        {
          name: 'activity_date',
          type: 'date',
        },
        {
          name: 'location_label',
          type: 'text',
          max: 160,
        },
        {
          name: 'summary',
          type: 'text',
          max: 500,
        },
        {
          name: 'status',
          type: 'select',
          values: ['draft', 'planned', 'completed', 'archived'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'remember_for_later',
          type: 'bool',
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // Activity Templates collection
    await createCollection({
      name: 'activity_templates',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'name',
          type: 'text',
          max: 160,
          presentable: true,
          required: true,
        },
        {
          name: 'category',
          type: 'select',
          values: ['travel', 'camping', 'school', 'beach', 'commute', 'theme_park', 'health', 'event', 'outdoors', 'custom'],
          maxSelect: 1,
        },
        {
          name: 'prompt',
          type: 'text',
          max: 240,
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          max: 500,
        },
        {
          name: 'is_favorite',
          type: 'bool',
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // Checklists collection
    await createCollection({
      name: 'checklists',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'activity',
          type: 'relation',
          collectionId: (await request('GET', '/collections?perPage=500')).items.find(c => c.name === 'activities').id,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'template',
          type: 'relation',
          collectionId: (await request('GET', '/collections?perPage=500')).items.find(c => c.name === 'activity_templates').id,
          cascadeDelete: false,
          maxSelect: 1,
        },
        {
          name: 'title',
          type: 'text',
          max: 160,
          presentable: true,
          required: true,
        },
        {
          name: 'status',
          type: 'select',
          values: ['draft', 'active', 'completed', 'archived'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'generation_source',
          type: 'text',
          max: 60,
        },
        {
          name: 'notes',
          type: 'text',
          max: 1000,
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // Checklist Items collection
    await createCollection({
      name: 'checklist_items',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'checklist',
          type: 'relation',
          collectionId: (await request('GET', '/collections?perPage=500')).items.find(c => c.name === 'checklists').id,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          max: 160,
          presentable: true,
          required: true,
        },
        {
          name: 'notes',
          type: 'text',
          max: 500,
        },
        {
          name: 'sort_order',
          type: 'number',
          onlyInt: true,
        },
        {
          name: 'is_checked',
          type: 'bool',
        },
        {
          name: 'source',
          type: 'text',
          max: 60,
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // Forgotten Items collection
    await createCollection({
      name: 'forgotten_items',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'activity',
          type: 'relation',
          collectionId: (await request('GET', '/collections?perPage=500')).items.find(c => c.name === 'activities').id,
          cascadeDelete: true,
          maxSelect: 1,
        },
        {
          name: 'label',
          type: 'text',
          max: 160,
          presentable: true,
          required: true,
        },
        {
          name: 'notes',
          type: 'text',
          max: 500,
        },
        {
          name: 'times_forgotten',
          type: 'number',
          min: 0,
          onlyInt: true,
        },
        {
          name: 'last_forgotten_at',
          type: 'date',
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // Prompt Generations collection
    await createCollection({
      name: 'prompt_generations',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'activity_prompt',
          type: 'text',
          max: 240,
          required: true,
        },
        {
          name: 'source',
          type: 'text',
          max: 60,
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: null,
      deleteRule: 'user = @request.auth.id',
    });

    // User Profile collection
    await createCollection({
      name: 'user_profile',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'home_environment',
          type: 'text',
          max: 40,
        },
        {
          name: 'climate_notes',
          type: 'text',
          max: 240,
        },
        {
          name: 'region',
          type: 'text',
          max: 120,
        },
        {
          name: 'terrain_notes',
          type: 'text',
          max: 240,
        },
        {
          name: 'seasonal_context',
          type: 'text',
          max: 160,
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // User Settings collection
    await createCollection({
      name: 'user_settings',
      type: 'base',
      schema: [
        {
          name: 'user',
          type: 'relation',
          collectionId: usersId,
          cascadeDelete: true,
          maxSelect: 1,
          required: true,
        },
        {
          name: 'checklist_detail',
          type: 'select',
          values: ['brief', 'balanced', 'thorough'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'packing_style',
          type: 'select',
          values: ['minimal', 'balanced', 'thorough'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'ai_tone',
          type: 'select',
          values: ['practical', 'friendly', 'upbeat', 'calm'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'climate_sensitivity',
          type: 'select',
          values: ['standard', 'high', 'very high'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'priority_notes',
          type: 'text',
          max: 500,
        },
      ],
      listRule: 'user = @request.auth.id',
      viewRule: 'user = @request.auth.id',
      createRule: "@request.auth.id != '' && user = @request.auth.id",
      updateRule: 'user = @request.auth.id',
      deleteRule: 'user = @request.auth.id',
    });

    // Partner Products collection
    await createCollection({
      name: 'partner_products',
      type: 'base',
      schema: [
        {
          name: 'name',
          type: 'text',
          max: 140,
          presentable: true,
          required: true,
        },
        {
          name: 'partner_name',
          type: 'text',
          max: 140,
          required: true,
        },
        {
          name: 'target_category',
          type: 'select',
          values: ['all', 'travel', 'camping', 'school', 'beach', 'commute', 'theme_park', 'health', 'event', 'outdoors', 'custom'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          max: 400,
          required: true,
        },
        {
          name: 'price_note',
          type: 'text',
          max: 80,
        },
        {
          name: 'affiliate_url',
          type: 'url',
          required: true,
        },
        {
          name: 'commission_model',
          type: 'select',
          values: ['rev_share', 'flat_fee', 'cpa', 'hybrid'],
          maxSelect: 1,
          required: true,
        },
        {
          name: 'is_active',
          type: 'bool',
          required: true,
        },
      ],
      listRule: "@request.auth.id != ''",
      viewRule: "@request.auth.id != ''",
      createRule: "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager')",
      updateRule: "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager')",
      deleteRule: "@request.auth.id != '' && (@request.auth.app_role = 'admin' || @request.auth.app_role = 'partner_manager')",
    });

    console.log('\n✅ All collections created successfully!');
  } catch (e) {
    console.error('\n❌ Setup failed:', e.message);
    process.exit(1);
  }
}

setup();
