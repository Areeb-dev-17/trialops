import {sites} from './mockSites';
import {z} from 'zod';
import {log} from '../lib/logger';
export const actionSchema=z.object({siteId:z.string().min(1),description:z.string().trim().min(5,'Enter at least 5 characters').max(300),assignee:z.string().min(1),priority:z.enum(['High','Medium','Low']),due:z.string().regex(/^\d{4}-\d{2}-\d{2}$/)});
const storedSchema=z.array(actionSchema.extend({id:z.string(),status:z.enum(['Open','In progress','Resolved'])}));
const key='trialops.actions.v1';
function read(){try{return storedSchema.parse(JSON.parse(localStorage.getItem(key)||'[]'));}catch{return [];}}
async function request(name,fn,signal){const start=performance.now();try{await new Promise((resolve,reject)=>{if(signal?.aborted)return reject(new DOMException('Aborted','AbortError'));const timer=setTimeout(()=>{signal?.removeEventListener('abort',abort);resolve();},250);function abort(){clearTimeout(timer);reject(new DOMException('Aborted','AbortError'));}signal?.addEventListener('abort',abort,{once:true});});if(new URLSearchParams(location.search).get('demoError')==='1')throw new Error('Simulated request failure');return fn();}finally{log(name,{durationMs:Math.round(performance.now()-start)});}}
export const getSites=({signal}={})=>request('sites.read',()=>sites,signal);
export const getActions=({signal}={})=>request('actions.read',read,signal);
export const addAction=input=>request('actions.create',()=>{const value=actionSchema.parse(input);if(!sites.some(s=>s.id===value.siteId))throw Error('Unknown site');const item={...value,id:crypto.randomUUID(),status:'Open'};localStorage.setItem(key,JSON.stringify([...read(),item]));return item;});
export const updateAction=({id,status})=>request('actions.update',()=>{const next=read().map(a=>a.id===id?{...a,status}:a);localStorage.setItem(key,JSON.stringify(storedSchema.parse(next)));});
