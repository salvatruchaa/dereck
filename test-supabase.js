require('dotenv').config({ path: '.env.local' });

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

async function testConnection() {
  const { data, error } = await supabase
    .from('artistas')
    .select('*')
    .limit(1);

  if (error) {
    console.error('❌ Error:', error.message);
  } else {
    console.log('✅ Conexión exitosa con Supabase');
    console.log('Resultado:', data);
  }
}

testConnection();