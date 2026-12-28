// Every night, turns finished days into totals and deletes the single records.
import {store,tidy} from '../shared/counts.mjs'
export const config={schedule:'20 9 * * *'}
export default async()=>{await tidy(store())}
