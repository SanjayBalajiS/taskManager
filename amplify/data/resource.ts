
import {
  a,
  defineData,
  type ClientSchema
} from '@aws-amplify/backend';

const schema = a.schema({

  Task: a.model({

    title: a.string().required(),

    completed: a.boolean().required()

  }).authorization(allow => [
    allow.owner()
  ])

});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,

  authorizationModes: {
    defaultAuthorizationMode: 'userPool'
  }
});
