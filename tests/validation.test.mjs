import test from 'node:test';
import assert from 'node:assert/strict';
import { leadSchema } from '../lib/validation.ts';
const valid = { name:'Ana López', email:'ana@example.com', country:'México', service:'web', description:'Necesito una plataforma para mi negocio.', consent:true };
test('accepts a valid project request',()=>assert.equal(leadSchema.safeParse(valid).success,true));
test('rejects invalid contact information and missing consent',()=>{assert.equal(leadSchema.safeParse({...valid,email:'bad'}).success,false);assert.equal(leadSchema.safeParse({...valid,consent:false}).success,false)});
test('rejects spam honeypot and unsupported services',()=>{assert.equal(leadSchema.safeParse({...valid,website:'spam'}).success,false);assert.equal(leadSchema.safeParse({...valid,service:'unknown'}).success,false)});
