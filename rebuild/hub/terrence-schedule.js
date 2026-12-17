/* Approved weekly plan and work windows. Planned activity never creates attendance or completed actions. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EpiTerrenceSchedule=api;})(globalThis,function(){
'use strict';
const days=Object.freeze(['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
const definition=Object.freeze({workdays:Object.freeze([2,3,4,5,6]),daysOff:Object.freeze([0,1]),weekdayStart:600,weekdayEnd:1080,weekendStart:540,weekendEnd:1020,lunchStart:780,lunchEnd:810});
function window(at){
 if(!Number.isSafeInteger(at)||at<0)throw Error('Use actual nonnegative whole game minutes.');
 const dayIndex=Math.floor(at/1440)%7,minute=at%1440,dayOff=definition.daysOff.includes(dayIndex),weekend=dayIndex>=5;
 const start=weekend?definition.weekendStart:definition.weekdayStart,end=weekend?definition.weekendEnd:definition.weekdayEnd;
 const onShift=!dayOff&&minute>=start&&minute<end,onLunch=onShift&&minute>=definition.lunchStart&&minute<definition.lunchEnd;
 return {day:days[dayIndex],dayIndex,minute,dayOff,start:dayOff?null:start,end:dayOff?null:end,onShift,onLunch,working:onShift&&!onLunch};
}
function covers(at,duration){
 if(!Number.isSafeInteger(duration)||duration<=0)return false;
 const w=window(at);if(!w.working||w.minute+duration>w.end)return false;
 return !(w.minute<definition.lunchStart&&w.minute+duration>definition.lunchStart);
}
function routine(at){
 const w=window(at),wake=w.dayOff?480:w.dayIndex>=5?360:420,bed=[4,5].includes(w.dayIndex)?1320:1380;
 const depart=w.dayOff?null:w.start-80,homeArrival=w.dayOff?null:w.end+65;
 let phase='day-off';
 if(w.minute<wake||w.minute>=bed)phase='sleep';
 else if(w.minute<wake+60)phase='morning-care-and-breakfast';
 else if(!w.dayOff){
  if(w.minute<depart)phase='pack-lunch-and-prepare';
  else if(w.minute<w.start)phase='commute-and-work-preparation';
  else if(w.onLunch)phase='packed-lunch';
  else if(w.working)phase='work';
  else if(w.minute<homeArrival)phase='commute-home';
  else phase='home-dinner-and-evening';
 }
 const offDuty=w.dayIndex===0?{
  alternatives:[{destination:'Groceries Aplenty',purpose:'Needed groceries,not an automatic daily purchase'},{destination:'Neko Cafe',purpose:'Enjoy lunch and try salmon rice or assorted sushi'},{destination:'Central Hub SW',purpose:'Walk,sit and socialize when someone is available'}],
  sequence:'Breakfast;needed groceries or laundry;Neko Cafe lunch;southwest Hub park;home dinner and relaxed evening.'
 }:w.dayIndex===1?{
  alternatives:[{destination:null,purpose:'Daytime woodland-edge outing;actual access point unresolved;no camping'},{destination:'The Cloistered Madame',purpose:'Visit the psychic when actual access and service are available'}],
  sequence:'Choose a nature outing or psychic visit,not a mandatory circuit;return for dinner and preparation for Wednesday.'
 }:{alternatives:[],sequence:[4,5].includes(w.dayIndex)?'Home dinner,relaxation and care before the earlier bedtime.':'Home dinner,sports,available conversation or a short walk.'};
 return {kind:'approved-intent-only',day:w.day,wakeMinute:wake,bedMinute:bed,phase,
  commute:{departMinute:depart,districtMinutes:65,estimatedHomeMinute:homeArrival,apartmentTransitAdditional:true},
  meals:{breakfast:['Eggs on toast','Porridge with fruit','Larger cooked breakfast on a day off'],packedLunch:['Chicken or cheese sandwich with fruit','Leftover rice with chicken and vegetables'],homeDinner:['Chicken and rice','Sausages,potatoes and vegetables','Pasta with different sauces'],drinks:['Water through the day and at work','Fruit juice with breakfast','Chai tea at Neko Cafe'],snacks:['Savoury crisps','Cheese and crackers with sports or an action movie','Occasional pastry on a casual outing'],enjoysTryingNewIngredients:true,enjoysTryingNewSnacks:true},
  offDuty,
  relaxedOutings:[{destination:'Dock Gazebo',purpose:'A leisurely docks stroll or quiet sit'},{destination:'Sports Field',purpose:'Watch a game when a real dated event is running'},{destination:'Neko Cafe',purpose:'An unhurried meal or drink when service is available'},{destination:'Central Hub SW',purpose:'A short walk,bench time or an available friendly conversation'}],
  homeActivities:['Action movies','Comedies','Painting','Watching available sports','Reading or discussing horoscopes and astrology'],
  personalCare:{workMorning:'Shower,coat care and teeth before work',workEvening:'Quick wash and brushing',daysOff:'Morning grooming before errands,outings or chores;laundry when needed and actual facilities are available'},
  interests:['Food and new foods','Ball sports','Friendly conversation','Squeaky toys','Nature and woodland edges without camping','Psychic visits,horoscopes and astrology','Action movies and comedies','Painting'],
  priorities:['Immediate safety;pause hands-on grooming safely','Actual work commitments and essential care','Optional outings can be postponed;resume interrupted tasks from actual saved progress'],
  execution:{implemented:false,dependencies:['Actual actor and home placement','Approved home facilities,care and finite food supplies','Actual movement and household routine adapters','Available grocery,cafe and psychic services','Specific woodland access point','Actual sports viewing equipment or event','Actual film playback equipment/media and finite painting supplies'],rule:'This is an approved plan,not actual location,sleep,meal consumption,attendance,purchase,reading or completed history. No television,media,painting tools,ingredients,owned toy or service is granted. Relaxed outings are flexible alternatives,not extra compulsory visits or invented live sports events.'}};
}
function context(s,{compact=false,message=''}={}){
 const at=s.worldClock?.minutes??0,plan=routine(at),food=/eat|food|meal|lunch|breakfast|dinner|drink|snack|\btea\b|chai|juice|\bwater\b|crisps|crackers|pastr|thirst/i.test(message),leisure=/day.?off|monday|tuesday|out|park|wood|psychic|astrol|hobb|sport|movie|film|comed|paint|interest|enjoy|relax|\bfun\b/i.test(message);
 const dailyRoutine=compact?{kind:plan.kind,day:plan.day,phase:plan.phase,wakeMinute:plan.wakeMinute,bedMinute:plan.bedMinute,
  ...(food?{meals:plan.meals}:{}),...(leisure?{offDuty:plan.offDuty,relaxedOutings:plan.relaxedOutings,homeActivities:plan.homeActivities,interests:plan.interests}:{}),
  personalCare:plan.personalCare,execution:{implemented:false,dependencies:plan.execution.dependencies,rule:'Intent only;no completed action,attendance,consumption or granted equipment.'}}:plan;
 return {weeklyHours:'Wednesday–Friday10:00–18:00;Saturday–Sunday09:00–17:00;Monday/Tuesdayoff',lunch:'13:00–13:30 on workdays',current:window(at),dailyRoutine,rules:'Approved plans do not prove actual presence,travel,sleep,work,meals or services. Full physical execution remains unfinished.'};
}
function describe(){return 'Wednesday–Friday 10:00–18:00; Saturday–Sunday 09:00–17:00. Monday and Tuesday off. Lunch 13:00–13:30 on workdays.';}
return Object.freeze({definition,window,covers,routine,context,describe});
});
