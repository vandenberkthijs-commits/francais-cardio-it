const modules = [
 {id:1,title:'PM Foundations',icon:'🇫🇷',weeks:[
  ['Jezelf en je rol voorstellen','Presenting yourself and your role'],['Een klantmeeting openen','Opening a customer meeting'],['Vragen en verduidelijking','Questions and clarification'],['Professioneel reageren','Professional recovery language']]},
 {id:2,title:'Hospital & Cardio IT',icon:'🏥',weeks:[
  ['Ziekenhuis en cardiologie','Hospital and cardiology'],['ISCV-omgeving','ISCV environment'],['XperIM en cathlabs','XperIM and cath labs'],['IBE en interfaces','IBE and interfaces']]},
 {id:3,title:'Technical PM',icon:'🖥️',weeks:[
  ['Servers en virtualisatie','Servers and virtualisation'],['Netwerk en beveiliging','Network and security'],['Databases en opslag','Databases and storage'],['Installatie en validatie','Installation and validation']]},
 {id:4,title:'Project Control',icon:'📅',weeks:[
  ['Planning en mijlpalen','Planning and milestones'],['Acties en eigenaarschap','Actions and ownership'],['Risico’s en afhankelijkheden','Risks and dependencies'],['Escalaties en besluitvorming','Escalation and decisions']]},
 {id:5,title:'Cutover & Go-Live',icon:'🚀',weeks:[
  ['Cutovervoorbereiding','Cutover preparation'],['Downtime en continuïteit','Downtime and continuity'],['Migratie en validatie','Migration and validation'],['Go-live en nazorg','Go-live and aftercare']]},
 {id:6,title:'Meeting Mastery',icon:'🎤',weeks:[
  ['Kick-off simulatie','Kick-off simulation'],['Technische workshop','Technical workshop'],['Go/No-Go meeting','Go/No-Go meeting'],['Escalatie en eindtest','Escalation and final assessment']]}
];

const banks = {
  1:[['chef de projet','projectmanager'],['projet','project'],['responsable','verantwoordelijk'],['coordination','coördinatie'],['équipe','team'],['client','klant'],['réunion','vergadering'],['ordre du jour','agenda'],['objectif','doel'],['présentation','voorstelling'],['rôle','rol'],['responsabilité','verantwoordelijkheid'],['collaboration','samenwerking'],['contact principal','belangrijkste contactpersoon'],['participant','deelnemer'],['question','vraag'],['réponse','antwoord'],['préciser','verduidelijken'],['confirmer','bevestigen'],['résumer','samenvatten'],['expliquer','uitleggen'],['comprendre','begrijpen'],['répéter','herhalen'],['lentement','langzaam'],['prochaine étape','volgende stap']],
  2:[['hôpital','ziekenhuis'],['cardiologie','cardiologie'],['salle de cathétérisme','cathlab'],['cardiologue','cardioloog'],['infirmier','verpleegkundige'],['technicien','technicus'],['patient','patiënt'],['examen','onderzoek'],['dossier patient','patiëntendossier'],['poste de travail','werkstation'],['environnement ISCV','ISCV-omgeving'],['client XperIM','XperIM-client'],['interface IBE','IBE-interface'],['message ADT','ADT-bericht'],['production','productie'],['environnement de test','testomgeving'],['modalité','modaliteit'],['archive','archief'],['liste de travail','werklijst'],['image clinique','klinisch beeld'],['rapport','rapport'],['utilisateur clinique','klinische gebruiker'],['droits d’accès','toegangsrechten'],['service informatique','IT-afdeling'],['flux de données','gegevensstroom']],
  3:[['serveur','server'],['machine virtuelle','virtuele machine'],['processeur','processor'],['mémoire vive','werkgeheugen'],['espace disque','schijfruimte'],['stockage','opslag'],['système d’exploitation','besturingssysteem'],['base de données','database'],['sauvegarde','back-up'],['restauration','herstel'],['réseau','netwerk'],['adresse IP','IP-adres'],['pare-feu','firewall'],['port réseau','netwerkpoort'],['nom d’hôte','hostnaam'],['certificat','certificaat'],['compte de service','serviceaccount'],['domaine','domein'],['installation','installatie'],['configuration','configuratie'],['validation','validatie'],['test de connexion','verbindingstest'],['prérequis','voorwaarde'],['correctif','patch'],['journal système','systeemlogboek']],
  4:[['planning','planning'],['jalon','mijlpaal'],['date cible','streefdatum'],['échéance','deadline'],['action','actie'],['tâche','taak'],['propriétaire','eigenaar'],['statut','status'],['priorité','prioriteit'],['dépendance','afhankelijkheid'],['risque','risico'],['problème','probleem'],['impact','impact'],['retard','vertraging'],['disponibilité','beschikbaarheid'],['ressource','resource'],['décision','besluit'],['approbation','goedkeuring'],['escalade','escalatie'],['hypothèse','aanname'],['contrainte','beperking'],['périmètre','scope'],['hors périmètre','buiten scope'],['plan d’action','actieplan'],['compte rendu','notulen']],
  5:[['mise en production','go-live'],['basculement','omschakeling'],['migration','migratie'],['interruption de service','downtime'],['indisponibilité','onbeschikbaarheid'],['fenêtre de maintenance','onderhoudsvenster'],['plan de retour arrière','rollbackplan'],['sauvegarde finale','finale back-up'],['validation clinique','klinische validatie'],['validation technique','technische validatie'],['critère de succès','succescriterium'],['point de contrôle','controlepunt'],['gel des changements','change freeze'],['ancien système','oud systeem'],['nouveau système','nieuw systeem'],['activation','activering'],['désactivation','deactivering'],['continuité','continuïteit'],['assistance sur site','ondersteuning ter plaatse'],['hypercare','nazorg'],['incident critique','kritiek incident'],['go/no-go','go/no-go'],['plan de communication','communicatieplan'],['liste de contrôle','checklist'],['acceptation','acceptatie']],
  6:[['faciliter','faciliteren'],['négocier','onderhandelen'],['convaincre','overtuigen'],['reformuler','herformuleren'],['interrompre poliment','beleefd onderbreken'],['donner la parole','het woord geven'],['gérer le temps','tijd bewaken'],['conclure','concluderen'],['désaccord','meningsverschil'],['consensus','consensus'],['engagement','toezegging'],['objection','bezwaar'],['alternative','alternatief'],['recommandation','aanbeveling'],['prioriser','prioriteren'],['arbitrer','beslissen'],['documenter','documenteren'],['suivre','opvolgen'],['alerter','waarschuwen'],['rassurer','geruststellen'],['clarifier','verhelderen'],['valider ensemble','samen valideren'],['décision finale','eindbesluit'],['leçon apprise','geleerde les'],['amélioration continue','continue verbetering']]
};

const patterns = [
 ['Je voudrais discuter de {fr}.','Ik wil {nl} bespreken.'],
 ['Pouvez-vous confirmer {fr} ?','Kunt u {nl} bevestigen?'],
 ['Nous devons vérifier {fr}.','We moeten {nl} controleren.'],
 ['Qui est responsable de {fr} ?','Wie is verantwoordelijk voor {nl}?'],
 ['Quel est l’impact de {fr} sur le projet ?','Wat is de impact van {nl} op het project?'],
 ['{fr} doit être prêt avant la prochaine étape.','{nl} moet gereed zijn vóór de volgende stap.'],
 ['Nous allons documenter {fr} dans le compte rendu.','We leggen {nl} vast in de notulen.'],
 ['Je vais revenir vers vous concernant {fr}.','Ik kom bij u terug over {nl}.'],
 ['Est-ce que {fr} a déjà été validé ?','Is {nl} al gevalideerd?'],
 ['Merci de préparer {fr} avant la réunion.','Bereid {nl} voor de vergadering voor.'],
 ['Nous devons aligner les équipes sur {fr}.','We moeten de teams afstemmen over {nl}.'],
 ['J’aimerais clarifier {fr}.','Ik wil {nl} verduidelijken.'],
 ['Il reste une question ouverte concernant {fr}.','Er staat nog een vraag open over {nl}.'],
 ['Nous proposons de tester {fr} demain.','We stellen voor {nl} morgen te testen.'],
 ['Le client doit approuver {fr}.','De klant moet {nl} goedkeuren.'],
 ['Philips coordonnera {fr} avec l’hôpital.','Philips coördineert {nl} met het ziekenhuis.'],
 ['Nous suivrons {fr} comme une action prioritaire.','We volgen {nl} op als prioritaire actie.']
];

const lessons=[]; let globalId=1;
modules.forEach(m=>m.weeks.forEach((w,wi)=>{
 const week=(m.id-1)*4+wi+1; const entries=[]; const bank=banks[m.id];
 bank.forEach(([fr,nl],idx)=>{
  entries.push({id:globalId++,type:'word',fr,nl,example:`${patterns[idx%patterns.length][0].replace('{fr}',fr).replace('{nl}',nl)}`});
 });
 let pi=0;
 while(entries.length < (week<=4?105:104)){
  const [fr,nl]=bank[pi%bank.length]; const [fp,np]=patterns[Math.floor(pi/bank.length)%patterns.length];
  entries.push({id:globalId++,type:'phrase',fr:fp.replace('{fr}',fr).replace('{nl}',nl),nl:np.replace('{fr}',fr).replace('{nl}',nl),example:`Thème: ${w[0]}`}); pi++;
 }
 lessons.push({week,moduleId:m.id,title:w[0],subtitle:w[1],items:entries});
}));
// Exactly 2,500 items: 4*105 + 20*104 = 2,500
export {modules,lessons};
export const totalItems=lessons.reduce((n,l)=>n+l.items.length,0);
