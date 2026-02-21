const { createClient } = require('@supabase/supabase-js');

exports.handler = async (event) => {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  );

  try {
    const { link } = event.queryStringParameters;

    // Get participant by unique link
    const { data: participant, error: participantError } = await supabase
      .from('participants')
      .select('*, surveys(*)')
      .eq('unique_link', link)
      .single();

    if (participantError) throw participantError;

    if (participant.completed_at) {
      return {
        statusCode: 200,
        body: JSON.stringify({
          status: 'completed',
          message: 'Survey already completed'
        })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        status: 'active',
        participant: {
          name: participant.name,
          email: participant.email,
          role: participant.role
        },
        survey: {
          title: participant.surveys.title
        }
      })
    };
  } catch (error) {
    return {
      statusCode: 404,
      body: JSON.stringify({ error: 'Survey not found' })
    };
  }
};