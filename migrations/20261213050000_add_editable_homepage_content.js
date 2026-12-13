'use strict';

module.exports = async (client) => {
  const cardModel = await client.itemTypes.create({
    name: 'Home page card',
    api_key: 'home_page_card',
  });

  const cardFields = [
    ['Card title', 'title', 'string'],
    ['Destination page path', 'destination_path', 'string'],
    ['Card image', 'image', 'file'],
  ];

  for (const [label, api_key, field_type] of cardFields) {
    await client.fields.create(cardModel, {
      label,
      api_key,
      field_type,
    });
  }

  const profileModel = await client.itemTypes.create({
    name: 'Home page profile',
    api_key: 'home_page_profile',
  });

  const profileFields = [
    ['Profile key', 'profile_key', 'string'],
    ['Background GIF', 'background_gif', 'file'],
    ['Top Picks heading', 'top_picks_heading', 'string'],
    ['Continue Watching heading', 'continue_watching_heading', 'string'],
  ];

  for (const [label, api_key, field_type] of profileFields) {
    await client.fields.create(profileModel, {
      label,
      api_key,
      field_type,
    });
  }

  await client.fields.create(profileModel, {
    label: 'Top Picks cards',
    api_key: 'top_picks_cards',
    field_type: 'links',
    validators: {
      items_item_type: {
        item_types: [cardModel.id],
      },
    },
  });

  await client.fields.create(profileModel, {
    label: 'Continue Watching cards',
    api_key: 'continue_watching_cards',
    field_type: 'links',
    validators: {
      items_item_type: {
        item_types: [cardModel.id],
      },
    },
  });
};
