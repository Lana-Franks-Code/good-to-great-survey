const { createClient } = require('@supabase/supabase-js');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  try {
    const { surveyId, name, email, role } = JSON.parse(event.body);

    // Create participant with unique link
    const { data, error } = await supabase
      .from('participants')
      .insert([{
        survey_id: surveyId,
        name: name,
        email: email,
        role: role,
        unique_link: `${surveyId}-${Math.random().toString(36).substring(2, 15)}`
      }])
      .select()
      .single();

    if (error) throw error;

    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};