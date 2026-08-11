import axios from 'axios';

export async function sendEmail(): Promise<'success' | 'error'> {
  try {
    await axios.post('login_url', {});
    return 'success';
  } catch {
    return 'error'
  }
}