'use strict';

module.exports = async (client) => {
  const models = [
    {
      name: 'Profile banner',
      api_key: 'profile_banner',
      singleton: true,
      fields: [
        ['Headline', 'headline', 'string'],
        ['Resume link', 'resume_link', 'string'],
        ['LinkedIn link', 'linkedin_link', 'string'],
        ['Profile summary', 'profile_summary', 'text'],
      ],
    },
    {
      name: 'Contact details',
      api_key: 'contact_me',
      singleton: true,
      fields: [
        ['Name', 'name', 'string'],
        ['Title', 'title', 'string'],
        ['Summary', 'summary', 'text'],
        ['Company or school', 'company_university', 'string'],
        ['LinkedIn link', 'linkedin_link', 'string'],
        ['Email', 'email', 'string'],
        ['Phone number', 'phone_number', 'string'],
        ['Profile picture', 'profile_picture', 'file'],
        ['Contact introduction', 'contact_prompt', 'text'],
        ['Coffee message', 'coffee_message', 'string'],
      ],
    },
    {
      name: 'Work permit',
      api_key: 'work_permit',
      singleton: true,
      fields: [
        ['Visa status', 'visa_status', 'string'],
        ['Expiry date', 'expiry_date', 'date'],
        ['Summary', 'summary', 'text'],
        ['Additional information', 'additional_info', 'text'],
      ],
    },
    {
      name: 'Project',
      api_key: 'project',
      fields: [
        ['Title', 'title', 'string'],
        ['Description', 'description', 'text'],
        ['Technologies (comma separated)', 'tech_used', 'text'],
        ['Project image', 'image', 'file'],
      ],
    },
    {
      name: 'Skill',
      api_key: 'skill',
      fields: [
        ['Name', 'name', 'string'],
        ['Category', 'category', 'string'],
        ['Description', 'description', 'text'],
        ['Icon key', 'icon', 'string'],
      ],
    },
    {
      name: 'Work and education timeline',
      api_key: 'timeline',
      fields: [
        ['Organization or school', 'name', 'string'],
        ['Type (work or education)', 'timeline_type', 'string'],
        ['Role or qualification', 'title', 'string'],
        ['Technologies', 'tech_stack', 'text'],
        ['Summary points (one per line)', 'summary_points', 'text'],
        ['Date range', 'date_range', 'string'],
      ],
    },
    {
      name: 'Certification',
      api_key: 'certification',
      fields: [
        ['Title', 'title', 'string'],
        ['Issuer', 'issuer', 'string'],
        ['Issue date', 'issued_date', 'string'],
        ['Certificate link', 'link', 'string'],
        ['Icon key', 'icon_name', 'string'],
      ],
    },
    {
      name: 'About page',
      api_key: 'about_page',
      singleton: true,
      fields: [
        ['Heading', 'heading', 'string'],
        ['About text (separate paragraphs with blank lines)', 'body', 'text'],
      ],
    },
    {
      name: 'Blog page',
      api_key: 'blog_page',
      singleton: true,
      fields: [
        ['Heading', 'heading', 'string'],
        ['Introduction', 'intro', 'text'],
      ],
    },
    {
      name: 'Blog post',
      api_key: 'blog_post',
      fields: [
        ['Title', 'title', 'string'],
        ['Platform', 'platform', 'string'],
        ['Link', 'link', 'string'],
        ['Description', 'description', 'text'],
      ],
    },
    {
      name: 'Reading page',
      api_key: 'reading_page',
      singleton: true,
      fields: [
        ['Heading', 'heading', 'string'],
        ['Introduction', 'intro', 'text'],
      ],
    },
    {
      name: 'Book',
      api_key: 'book',
      fields: [
        ['Title', 'title', 'string'],
        ['Author', 'author', 'string'],
        ['Description', 'description', 'text'],
        ['Cover image', 'cover', 'file'],
      ],
    },
    {
      name: 'Music page',
      api_key: 'music_page',
      singleton: true,
      fields: [
        ['Quote', 'quote', 'text'],
        ['Genres heading', 'genres_heading', 'string'],
        ['Genres (one per line)', 'genres', 'text'],
        ['Albums heading', 'albums_heading', 'string'],
      ],
    },
    {
      name: 'Music album',
      api_key: 'music_album',
      fields: [
        ['Album title', 'title', 'string'],
        ['Artist', 'artist', 'string'],
        ['Album cover', 'image', 'file'],
      ],
    },
    {
      name: 'Places page',
      api_key: 'places_page',
      singleton: true,
      fields: [
        ['Heading', 'heading', 'string'],
        ['Introduction', 'intro', 'text'],
      ],
    },
    {
      name: 'Place visited',
      api_key: 'place_visited',
      fields: [
        ['Place name', 'name', 'string'],
        ['Country or region', 'location', 'string'],
        ['Description', 'description', 'text'],
        ['Photo', 'image', 'file'],
      ],
    },
    {
      name: 'Recommendations page',
      api_key: 'recommendations_page',
      singleton: true,
      fields: [
        ['Heading', 'heading', 'string'],
        ['Introduction', 'intro', 'text'],
      ],
    },
    {
      name: 'Recommendation',
      api_key: 'recommendation',
      fields: [
        ['Name', 'name', 'string'],
        ['Role or relationship', 'role', 'string'],
        ['Date', 'date', 'string'],
        ['Recommendation text', 'body', 'text'],
        ['Profile photo', 'photo', 'file'],
      ],
    },
  ];

  for (const definition of models) {
    const { fields, ...modelSettings } = definition;
    const model = await client.itemTypes.create(modelSettings);

    for (const [label, api_key, field_type] of fields) {
      await client.fields.create(model, {
        label,
        api_key,
        field_type,
      });
    }
  }
};
