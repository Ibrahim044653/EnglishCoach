require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('Running schema migration...');

    // Read and run schema.sql
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await client.query(schema);
    console.log('Schema applied successfully.');

    // Seed test users
    const testUsers = [
      { name: 'Free User',     email: 'free@test.com',    password: 'Test1234!', plan: 'free'    },
      { name: 'Sarah Monthly', email: 'monthly@test.com', password: 'Test1234!', plan: 'monthly' },
      { name: 'Marc Yearly',   email: 'yearly@test.com',  password: 'Test1234!', plan: 'yearly'  },
    ];

    console.log('\nSeeding test users...');
    for (const user of testUsers) {
      const existing = await client.query('SELECT id FROM users WHERE email = $1', [user.email]);
      if (existing.rows.length > 0) {
        console.log(`  Skipped (already exists): ${user.email}`);
        continue;
      }
      const passwordHash = await bcrypt.hash(user.password, 10);
      await client.query(
        'INSERT INTO users (name, email, password_hash, plan) VALUES ($1, $2, $3, $4)',
        [user.name, user.email, passwordHash, user.plan]
      );
      console.log(`  Created: ${user.email} (plan: ${user.plan})`);
    }

    // Seed sample courses
    const sampleCourses = [
      {
        name: 'Everyday English - Starter',
        description: 'Basic daily vocabulary and phrases',
        level: 'A1',
        is_free: true,
      },
      {
        name: 'Meeting & Greetings',
        description: 'How to introduce yourself confidently',
        level: 'A1',
        is_free: true,
      },
      {
        name: 'Speak with Confidence',
        description: 'Build fluency in real conversations',
        level: 'A2',
        is_free: false,
      },
      {
        name: 'English at Work',
        description: 'Professional vocabulary and email writing',
        level: 'B1',
        is_free: false,
      },
    ];

    console.log('\nSeeding sample courses...');
    for (const course of sampleCourses) {
      const existing = await client.query('SELECT id FROM courses WHERE name = $1', [course.name]);
      if (existing.rows.length > 0) {
        console.log(`  Skipped (already exists): ${course.name}`);
        continue;
      }
      await client.query(
        'INSERT INTO courses (name, description, level, is_free) VALUES ($1, $2, $3, $4)',
        [course.name, course.description, course.level, course.is_free]
      );
      console.log(`  Created: ${course.name} (level: ${course.level}, free: ${course.is_free})`);
    }

    console.log('\n========================================');
    console.log('Migration complete!');
    console.log('========================================');
    console.log('\nTest credentials:');
    console.log('  Free plan:    free@test.com    / Test1234!');
    console.log('  Monthly plan: monthly@test.com / Test1234!');
    console.log('  Yearly plan:  yearly@test.com  / Test1234!');
    console.log('========================================\n');
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
