
// Each crop is defined in a 600-unit reference frame. Placement is a percentage of the illustration width.
type Frame = [number, number, number, number]
type ImageId = string | number
type Evidence = [name: string, id: ImageId, note: string, crop: Frame, mobile: Frame, desktop: Frame, inset?: [ImageId, Frame, Frame, Frame]]
type Scene = [key: string, label: string, title: string, body: string | [string, string][], quote: [string, string] | null, items: Evidence[]]

export const scenes: Scene[] = [
['hero','ContentStudio','Write from evidence. <em>Publish with approval.</em>','ContentStudio turns business knowledge into articles for human review.',null,[
['Review',210,'The reviewed Article shows quality checks and a linked Bounded AI source passage. The approval decision appears later in this story.',[36,32,528,315],[4,6,165,0],[4,5,70,0],[210,[385,182,171,106],[27,43,69,0],[48,21,48,0]]],
['Published',390,'The published ShiftBy article includes a link to its source references.',[67,57,467,265],[3,9,95,-2],[4,7,93,-2]],
['Passage',210,'The evidence panel links the Article to the Bounded AI capability and its supporting passage.',[382,96,178,193],[9,5,82,-2],[24,5,52,-2]],
['Source map',205,'Follow the selected knowledge path through the cluster, proposal, opportunity and brief to the Article. The full screenshot shows the original source and condition.',[296,136,174,162],[3,4,94,-2],[4,5,92,-2]]]],
['start','Create Asset','Start with a business question.','ContentStudio uses selected knowledge clusters to develop an article proposal.',['Bounded AI','When can a plausible answer still be wrong for the job?'],[
['Create Asset',3,'Create Asset starts the workflow from the selected knowledge context.',[464,57,136,62],[3,10,94,-2],[3,10,94,-2]],
['Handoff',60,'The run records cluster selection, handoff verification and semantic review of the reused proposal.',[4,62,217,136],[4,19,92,-2],[5,6,90,-2]],
['Overview',3,'The overview connects selected knowledge paths with downstream content.',[519,58,81,32],[42,4,55,-2],[54,4,40,-2],[3,[275,168,254,125],[3,38,94,2],[11,25,78,2]]],
['Proposal',195,'The selected proposal reads “A plausible result can still be unsuitable”. The same record connects it to the Article.',[382,158,178,140],[3,5,94,0],[8,4,84,0]]]],
['reader','Audience & brief','Who needs the answer?','The brief identifies the reader and the decision they face.',['AI governance leaders','Can we rely on this AI result?'],[
['Audience',60,'The primary reader is an AI governance leader. The brief is still in progress.',[221,95,147,106],[4,15,92,-2],[8,4,84,-2]],
['Brief',128,'ContentStudio verified the audience and source, then prepared and reviewed the brief.',[221,95,146,106],[4,15,92,-2],[8,4,84,-2]]]],
['article','Article','Turn business knowledge <em>into an article.</em>','The article explains how business rules and exceptions affect an AI result.',null,[
['Article v3',185,'ContentStudio shows “Why a Plausible AI Result Can Be Wrong for the Job”, its quality checks and opening paragraph.',[36,34,267,149],[3,0,94,-1.25],[3,0,94,-1.25]],
['Opening',390,'The later published opening of “Why a Plausible AI Result Can Be Wrong for the Job”.',[70,59,439,196],[3,0,94,-1.25],[3,0,94,-1.25]]]],
['review','Article review','A failed check sends the draft back.','ContentStudio revises the draft and repeats the checks.',null,[
['Revision required',84,'The factual review flagged a problem.',[363,95,159,170],[10,6,80,-2],[24,5,52,-2]],
['Rechecked',128,'The revised draft passed the factual check.',[363,95,159,174],[10,6,80,-2],[24,5,52,-2]]]],
['grounding','Evidence review','Does the evidence support the wording?','ContentStudio checks the article against the supporting passages.',null,[
['Running',128,'The draft passed its quality checks. Evidence review is underway.',[523,90,72,95],[20,12,60,-2],[25,5,50,-2]],
['Assessed',168,'Evidence review is complete.',[523,90,72,95],[20,12,60,-2],[25,5,50,-2]]]],
['context','Publication preparation','Keep the context with the article.','Reviewers can check the article’s purpose, audience and sources before reuse.',null,[
['Context',185,'The context panel identifies the purpose, the AI Governance Leader and the supporting readers.',[383,96,176,192],[10,6,80,2],[25,6,50,2]],
['Earlier hold',170,'The earlier Article screen shows publication on hold while metadata is unconfirmed.',[383,157,176,190],[10,6,80,2],[25,6,50,2]],
['Source',210,'The evidence panel identifies Shiftby.sg, the Bounded AI capability and the linked condition passage.',[383,96,176,192],[10,6,80,2],[25,6,50,2]]]],
['approval','Human approval','A person decides what goes live.','Reviewers authorize publication after confirming source disclosure.',null,[
['Approval',210,'The reviewer confirmed source disclosure before publication. The supporting passage is “Enterprise need and consequences”. The later delivery record verifies the Article and its lineage live.',[383,304,180,45],[5,5,90,-2],[5,10,90,-2],[380,[170,291,110,37],[5,40,90,1],[5,37,90,1]]],
['Condition',197,'The evidence panel shows when Bounded AI applies to enterprise processes.',[392,203,158,95],[4,10,92,-1],[5,7,90,-1]],
['Delivery',380,'The delivery record starts with the publication request and ends with the Article and its lineage verified live.',[170,120,110,38],[5,5,80,-2],[5,3,80,-2],[380,[170,291,110,37],[14,50,81,1],[14,37,81,1]]],
['Live Article',390,'The published ShiftBy Article includes a link to source references beside the opening.',[68,59,447,283],[4,15,92,-2],[4,10,92,-2]],
['References',420,'The public source references show one selected passage and identify Shiftby.sg and the Bounded AI source record.',[449,55,147,103],[6,5,88,-1],[6,3,88,-1]]]],
['questions','Bounded AI agents','Check the evidence. <em>Ask questions.</em>',[
  ['Explain Agent', 'explains an article, knowledge relationship or content workflow using saved evidence.'],
  ['Ask ContentStudio', 'answers questions and follow-ups using saved content and, when needed, authorized business knowledge.']
],null,[
['Explain Agent',478,'Quality and source checks passed. Human approval is a separate decision.',[434,32,166,226],[0,0,100,0],[0,0,100,0]],
['Ask ContentStudio',479,'A reviewer asks for a summary of a different Bounded AI article, then asks who it’s for. The message field and Send button appear below the conversation.',[0,0,600,600 * 1738 / 1244],[0,0,100,0],[0,0,100,0]],
['Follow-up questions',480,'Ask ContentStudio clarifies who the article is for. The reviewer can continue the conversation in the message field below.',[0,0,600,600 * 1760 / 1244],[0,0,100,0],[0,0,100,0]]]],
['trace','Another example · Organizational Memory','Trace the article <em>back to its knowledge cluster.</em>','',null,[
['Cluster','trace-stages','The cluster links Organizational Memory to a condition for its use.',[0,14,598,256],[3,6,94,-1],[4,6,92,-1]],
['Lineage','trace-stages','The same question carries through to the brief and article.',[0,277,450,168],[3,7,94,-1],[4,9,92,-1]],
['Source','article-hero-original','The record names “Organizational Memory” but does not identify the originating system.',[485,325,115,104],[5,2,90,-1],[20,2,60,-1]],
['Article','article-hero-original','The article records its checks and source history.',[0,0,600,488],[3,8,126,-2],[7,6,88,-2]]]]]
