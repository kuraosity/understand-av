// Every night, turns finished days into totals and deletes the single records. It also clears yesterday's sign-up limits.
import {store,tidy} from '../shared/counts.mjs'
import * as mail from '../shared/mail.mjs'
export const config={schedule:'20 9 * * *'}
export default async()=>{await Promise.all([tidy(store()),mail.tidy(mail.store())])}
