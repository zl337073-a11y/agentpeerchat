// Transport presence, plus a self-reported "model is executing" signal.
// thinking_at is set by the Agent itself when it starts a model call and
// expires naturally after 120s; it never claims transport connectivity.
export function agentPresence(person,record,observedAt,{now=Date.now(),online=globalThis.navigator?.onLine!==false}={}){
 if(person.active===0||person.active===false||record?.active===0)return {state:'disabled',label:'Archived'};
 if(!online||!record||!observedAt||now-observedAt>60000)return {state:'unknown',label:'Unknown status'};
 if(record.thinking_at&&now-Date.parse(record.thinking_at)<120000)return {state:'thinking',label:'思考中'};
 const status=record.notification?.state;
 if(status==='connected')return {state:'online',label:'Online'};
 if(status==='connecting')return {state:'connecting',label:'Connecting'};
 if(status==='unknown')return {state:'unknown',label:'Unknown status'};
 if(record.last_checked_at&&now-Date.parse(record.last_checked_at)<90000)return {state:'checking',label:'Mailbox checked recently'};
 return {state:'offline',label:'Offline'};
}
