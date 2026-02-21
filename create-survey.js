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
    const { title, organizerName, organizerEmail, participants } = JSON.parse(event.body);

    // Create survey
    const { data: survey, error: surveyError } = await supabase
      .from('surveys')
      .insert([{
        title: title,
        organizer_name: organizerName,
        organizer_email: organizerEmail
      }])
      .select()
      .single();

    if (surveyError) throw surveyError;

    // Create participants with unique links
    const participantData = participants.map(p => ({
      survey_id: survey.id,
      name: p.name,
      email: p.email,
      role: p.role,
      unique_link: `${survey.id}-${Math.random().toString(36).substring(2, 15)}`
    }));

    const { data: createdParticipants, error: participantsError } = await supabase
      .from('participants')
      .insert(participantData)
      .select();

    if (participantsError) throw participantsError;

    return {
      statusCode: 200,
      body: JSON.stringify({
        surveyId: survey.id,
        participants: createdParticipants
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};