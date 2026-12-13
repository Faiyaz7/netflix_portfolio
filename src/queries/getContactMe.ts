// queries/getContactMe.ts
import datoCMSClient from './datoCMSClient';
import { ContactMe } from '../types';

const GET_CONTACT_ME = `
  query {
    contactMe {
      profilePicture {
        url
      }
      name
      title
      summary
      companyUniversity
      linkedinLink
      email
      phoneNumber
      contactPrompt
      coffeeMessage
    }
  }
`;

export async function getContactMe(): Promise<ContactMe | null> {
  const data = await datoCMSClient.request<{ contactMe: ContactMe | null }>(GET_CONTACT_ME);
  return data.contactMe;
}
