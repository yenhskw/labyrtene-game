// @ts-nocheck
import * as THREE from 'three';

const $=s=>document.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)],ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const stage=$('#stage16x9');let SCALE=1;
const GFX={retro:true};
const LANGUAGE={value:localStorage.getItem('labyrtene-language')==='en'?'en':'ko',set(v){this.value=v==='en'?'en':'ko';localStorage.setItem('labyrtene-language',this.value);document.documentElement.lang=this.value;translatePage();refreshLocalizedRuntime();}};
const UI_TRANSLATIONS=[
 // 화면 상단 헤더 (영문 중복 표기 방지)
 ['PARTY DRAFT · 원정대 고용','PARTY DRAFT'],
 ['TOWER ENTRANCE · 미로 입구','TOWER ENTRANCE'],
 ['LABYRINTH MAP · 미로 지도','LABYRINTH MAP'],
 ['WANDERING MERCHANT · 떠돌이 상인','WANDERING MERCHANT'],
 ['LABYRINTH SANCTUM · 미로 심층 성소','LABYRINTH SANCTUM'],
 // 타이틀 · 도움말 · 설정
 ['새 원정 시작','Start New Expedition'],['조작 · 규칙 안내','Controls & Rules'],['ENTER 키로 시작','Press ENTER to Start'],
 ['3대 속성','3 Attributes'],['힘 ▶ 체력 ▶ 속도 ▶ 힘 (상성 우위 1.35×)','Attack ▶ Vitality ▶ Speed ▶ Attack (1.35× Advantage)'],
 ['영웅 9인 중 속성별 1명씩 합류 · 고용은 원정당 1회 · 카드 클릭/방향키=영웅 정보 보기','1 of 3 heroes per attribute joins · Recruit once per run · Click card / Arrow keys = Hero details'],
 ['시작 골드 60G · 수호자 클릭(또는 1·2·3키) · 소지품 더블클릭=반값 판매','Start with 60G · Click a Guardian (or keys 1·2·3) · Double-click inventory = Sell for half'],
 ['1막·2막·3막, 각 막 40노드 · 빛나는 노드를 눌러 이동','Acts 1–3, 40 nodes per act · Click a glowing node to move'],
 ['3D 전투','3D Combat'],['기본 스킬 6장으로 시작 · 이후 무작위 보충(최대 6장) · 턴당 최대 3장 예약 후 속도(SPD) 순 일제 실행','Start with 6 base skills · Draw random cards afterward (max 6) · Plan up to 3 cards/turn, then execute in SPD order'],
 ['사운드 음량','Sound Volume'],['음소거 해제됨','Unmuted'],['음소거 하기','Mute'],['음소거 해제','Unmute'],['음악 음량','Music Volume'],['음악 음소거 하기','Mute Music'],['음악 음소거 해제','Unmute Music'],['언어 설정','Language'],['한국어','한국어'],['확인','Confirm'],['타겟됨','TARGETED'],
 // 편성 · 신청원 · 영웅 정보
 ['원정대 고용','Expedition Recruitment'],['영웅 9인 중 속성별 1명씩 무작위로 합류합니다','One hero from each attribute joins at random'],['타이틀','Title'],['설정','Settings'],
 ['양피지 모집 구역','Parchment Recruitment'],['원정대 신청원','Expedition Applicants'],['속성별 후보 · 영웅별 합류 확률 33.3%','Candidates by attribute · 33.3% join chance per hero'],
 ['속성별 후보','Candidates by attribute'],['합류 확률','Join chance'],['신청 확률','Join chance'],
 ['고용 전에는 양피지가 닫혀 있으며, 왼쪽부터 차례로 펼쳐집니다.','The parchments remain sealed until recruitment and unfold from left to right.'],
 ['닫기','Close'],['드래그로 회전 · 방향키로 영웅 확인','Drag to rotate · Use the arrow keys to inspect heroes'],['미로로 진입','Enter the Labyrinth'],
 ['미공개','Undisclosed'],['고용 완료','Recruitment Complete'],['모집 중…','Recruiting…'],['원정대가 결성되었습니다!','The expedition has been formed!'],
 ['편성된 영웅이 없습니다','No heroes recruited'],['충전 게이지','Charge Gauge'],['합류','Joined'],
 ['STR 힘','힘'],['VIT 체력','체력'],['AGI 속도','속도'],['군주','BOSS'],
 // 영웅 9인 이름 · 칭호 · 역할 · 패시브 · 스킬 · 필살기
 ['대검의 처형자','Greatsword Executioner'],['단일 처형 딜러','Single-Target Executioner'],['처형자의 눈','Executioner\'s Eye'],
 ['체력 30% 이하의 적에게 주는 피해 +50%.','+50% damage against enemies at 30% HP or below.'],
 ['대검 강타','Greatsword Smash'],['적 1명에게 STR×1.2 피해.','Deal STR×1.2 damage to 1 enemy.'],
 ['참격 일섬','Flashing Slash'],['적 1명에게 8 피해, 치명타(1.5×) 발동.','Deal 8 damage to 1 enemy, guaranteed Crit (1.5×).'],
 ['단두대 처형','Guillotine Execution'],['적 1명에게 STR×3 피해. 체력 40% 이하라면 즉시 처형.','Deal STR×3 damage to 1 enemy. Execute immediately if HP ≤ 40%.'],
 ['분쇄하는 광전사','Crushing Berserker'],['광역 딜러','AoE Damage Dealer'],['광전사의 피','Berserker\'s Blood'],
 ['체력이 절반 이하일 때 광역 피해 +25%.','+25% AoE damage when HP is at or below 50%.'],
 ['회전 베기','Whirlwind Cleave'],['적 전체에게 5 피해.','Deal 5 damage to all enemies.'],
 ['도끼 투척','Axe Throw'],['적 1명에게 10 피해, 방어 감소 1턴.','Deal 10 damage to 1 enemy and inflict DEF Down (1T).'],
 ['대지 분쇄','Earth Shatter'],['적 전체에게 STR×2 피해 + 약화 2턴.','Deal STR×2 damage to all enemies + Weaken (2T).'],
 ['빛의 성녀','Saint of Light'],['회복 · 보호막 지원','Heal & Shield Support'],['성녀의 가호','Saint\'s Grace'],
 ['매 턴 시작 시 체력이 가장 낮은 아군을 3 회복.','At turn start, heal the lowest-HP ally for 3.'],
 ['치유의 빛','Healing Light'],['아군 1명을 12 회복.','Heal 1 ally for 12.'],
 ['수호 성역','Sanctuary Ward'],['아군 1명에게 보호막 10.','Grant 10 Shield to 1 ally.'],
 ['천상의 축복','Heavenly Blessing'],['파티 전원 20 회복 + 보호막 10.','Heal all allies for 20 + 10 Shield.'],
 ['대지의 수호자','Guardian of Earth'],['피해 분산 · 보호막 전사','Shield & Bleed Bruiser'],['대지의 가호','Earth\'s Ward'],
 ['보호막이 있는 동안 받는 피해 -15%.','Take 15% less damage while shielded.'],
 ['가시 덩굴','Thorn Vines'],['적 1명에게 6 피해 + 출혈 2.','Deal 6 damage to 1 enemy + Bleed 2.'],
 ['생명의 장막','Veil of Life'],['아군 전체에 보호막 6.','Grant 6 Shield to all allies.'],
 ['대지의 품','Embrace of Earth'],['파티 전원 12 회복 + 보호막 8.','Heal all allies for 12 + 8 Shield.'],
 ['독의 연금술사','Venom Alchemist'],['중독 · 흡혈','Poison & Lifesteal'],['혈액 연금','Blood Alchemy'],
 ['입힌 피해의 15%를 체력으로 흡수.','Lifesteal 15% of damage dealt.'],
 ['독 단검','Venom Dagger'],['적 1명에게 4 피해 + 중독 3 (3턴).','Deal 4 damage to 1 enemy + Poison 3 (3T).'],
 ['피의 시약','Blood Reagent'],['적 1명에게 6 피해, 피해의 50% 회복.','Deal 6 damage to 1 enemy and heal for 50% of damage dealt.'],
 ['역병의 만찬','Plague Feast'],['적 전체에 중독 5 부여, 중독 총량만큼 회복.','Apply Poison 5 to all enemies and heal for total Poison.'],
 ['철벽의 수호기사','Ironwall Knight'],['전체 보호막 · 반격','Party Shield & Counter'],['철벽의 맹세','Ironwall Oath'],
 ['보호막 보유 시 받는 피해 -20%, 공격받으면 3 반격.','-20% damage taken while shielded; deal 3 Counter damage when hit.'],
 ['방패 밀치기','Shield Bash'],['적 1명에게 5 피해 + 자신 보호막 6.','Deal 5 damage to 1 enemy + 6 self Shield.'],
 ['수호의 장막','Aegis Veil'],['아군 전체에 보호막 5.','Grant 5 Shield to all allies.'],
 ['불굴의 진형','Unyielding Formation'],['아군 전체 보호막 12, 2턴간 반격 6.','Grant 12 Shield to all allies and Counter 6 for 2T.'],
 ['폭풍의 궁수','Storm Archer'],['관통 · 출혈','Pierce & Bleed'],['바람의 사수','Wind Marksman'],
 ['모든 공격이 관통하여 다른 적들에게 50% 피해.','All attacks pierce, dealing 50% damage to other enemies.'],
 ['관통 사격','Piercing Shot'],['적 1명 7 피해, 다른 적에게 50%.','Deal 7 damage to 1 enemy, 50% to other enemies.'],
 ['갈퀴 화살','Barbed Arrow'],['적 1명 5 피해 + 출혈 2 (3턴).','Deal 5 damage to 1 enemy + Bleed 2 (3T).'],
 ['폭풍의 화살비','Storm Arrow Rain'],['적 전체에게 6 피해 + 출혈 3.','Deal 6 damage to all enemies + Bleed 3.'],
 ['별을 읽는 마도사','Star-Reading Mage'],['필살기 충전 · 약화','Ult Charge & Debuff'],['마력 순환','Mana Circulation'],
 ['매 턴 시작 시 필살기 게이지 +1 자동 충전.','Gain +1 Ultimate gauge automatically at turn start.'],
 ['마력 파동','Arcane Pulse'],['적 1명에게 6 피해 + 약화 1턴.','Deal 6 damage to 1 enemy + Weaken (1T).'],
 ['쇠약의 낙인','Brand of Frailty'],['적 전체 약화 (힘 -25%, 2턴).','Weaken all enemies (ATK -25%, 2T).'],
 ['별의 붕괴','Star Collapse'],['적 전체 STR×1.8 피해 + 약화 3턴, 아군 필살기 +1.','Deal STR×1.8 damage to all enemies + Weaken (3T), Allies Ult +1.'],
 ['전장의 음유시인','Battlefield Bard'],['속력 버프 · 카드 +1','SPD Buff & Card Draw'],['지휘자의 박자','Conductor\'s Beat'],
 ['매 턴 첫 카드 사용 시 카드 +1 추가 보충.','Draw +1 extra card on the first card played each turn.'],
 ['진군가','Marching Hymn'],['아군 전체 속력 +3 (1턴).','All allies SPD +3 (1T).'],
 ['즉흥 연주','Improvisation'],['적 1명에게 4 피해 + 카드 1장 추가 보충.','Deal 4 damage to 1 enemy + draw 1 extra card.'],
 ['앙코르','Encore'],['아군 전원 속력 +3, 카드 3장 보충, 필살기 1칸 충전.','All allies SPD +3, draw 3 cards, charge Ult +1.'],
 ['카인','Kain'],['발렌','Valen'],['세라핀','Seraphin'],['가이아','Gaia'],['모르간','Morgan'],['리안','Rian'],['제피르','Zephyr'],['엘라라','Elara'],['루시안','Lucian'],
 // 상점 · NPC · 대사
 ['미로 심층 성소','Labyrinth Sanctum'],['미로 입구','Labyrinth Entrance'],['떠돌이 상인','Wandering Merchant'],
 ['미로 안에서 고대의 수호자 파편을 조우했습니다','You encountered an ancient Guardian Shard within the labyrinth'],
 ['떠돌이 상인 오르디르스와 거래하십시오','Trade with the Wandering Merchant Ordirs'],
 ['수호자의 파편과 거래하십시오','Trade with the Guardian Shard'],
 ['세 가지 성소의 축복 중 하나를 선택하십시오','Choose one of the three Sanctum Blessings'],
 ['떠돌이 상인 오르디르스를 클릭하여 대화하십시오','Click the Wandering Merchant Ordirs to talk'],
 ['수호자의 파편을 클릭하여 대화하십시오','Click the Guardian Shard to talk'],
 ['미로 탐색 시작','Start Labyrinth Exploration'],['3가지 축복 중 1택','Pick 1 of 3 blessings'],['클릭하여 거래','Click to trade'],
 ['진홍의 파편','Crimson Shard'],['카르민','Carmine'],['전투의 수호자 · 근력 계열','Guardian of Battle · STR Line'],
 ['피 냄새를 몰고 왔군. 진홍의 파편 카르민이다. 무기가 무뎌지기 전에 필요한 걸 집어 가라.','You bring the scent of blood. I am Carmine, the Crimson Shard. Take what you need before your blade dulls.'],
 ['몸에 새겨 두면 싸움이 끝날 때까지 힘을 보태지.','Carve it into your body, and it will lend you strength until the fight ends.'],
 ['결정적인 순간에 한 번 울려 퍼지는 전장의 비수다.','A battlefield dagger struck once at the decisive moment.'],
 ['숨을 고르면 몇 번이고 다시 꺼내 들 수 있다.','Catch your breath, and you can draw it again and again.'],
 ['망설이지 말고 던져라. 한 번으로 판을 뒤집는다.','Throw it without hesitation. One strike turns the tide.'],
 ['좋은 선택이다. 피가 그것을 기억할 것이다.','A fine choice. Blood will remember it.'],
 ['거래 성립이다. 부디 쓸모 있게 죽어라… 아니, 살아라.','Deal struck. Die usefully… no, live.'],
 ['골드가 모자란다. 내 파편은 공짜가 아니다.','Not enough gold. My shards are not free.'],
 ['소지품이 가득 찼다. 무언가를 버리고 와라.','Your inventory is full. Discard something first.'],
 ['비취의 파편','Jade Shard'],['비리디아','Viridia'],['생존의 수호자 · 체력 계열','Guardian of Survival · VIT Line'],
 ['어서 오세요… 저는 비취의 파편 비리디아예요. 어두운 미로에 들어가기 전에 상처를 막아줄 물건을 챙겨가세요.','Welcome… I am Viridia, the Jade Shard. Please take something to shield your wounds before entering the dark labyrinth.'],
 ['곁에 지니고만 있어도 은은한 가호가 감쌀 거예요.','Just keeping it close will wrap you in a gentle blessing.'],
 ['위급할 때 한 번, 모두를 지켜주는 종소리랍니다.','A chime rung once in peril to protect everyone.'],
 ['시간이 지나면 다시 샘물이 차오르니 아끼지 마세요.','The spring refills with time, so do not hold back.'],
 ['상처가 깊어지기 전에 바로 마시는 게 좋아요.','It is best to drink it before the wound runs deep.'],
 ['잘 골랐어요. 부디 다치지 말아요.','A wise choice. Please stay safe.'],
 ['고마워요. 이 아이가 당신들을 지켜줄 거예요.','Thank you. This one will watch over you all.'],
 ['어쩌죠, 골드가 조금 모자라네요. 다른 물건을 보시겠어요?','Oh dear, you are a little short on gold. Care to browse something else?'],
 ['손이 모자라겠어요. 먼저 짐을 정리해 주세요.','Your hands are full. Please make room in your pack first.'],
 ['창공의 파편','Azure Shard'],['아주라','Azura'],['바람의 수호자 · 속력 계열','Guardian of Wind · AGI Line'],
 ['야호! 바람을 타는 창공의 파편, 아주라야! 남들보다 한 발 먼저 움직이고 싶다면 내 물건이 딱이지!','Hey there! I\'m Azura, the Azure Shard riding the wind! Want to move a step ahead of everyone? My gear\'s just the thing!'],
 ['가볍고 날렵해서 들고만 있어도 발걸음이 빨라질걸?','Light and nimble—just carrying it will quicken your stride!'],
 ['타이밍 맞춰 쓰면 시간을 훔친 것처럼 유리해져!','Use it on cue and it\'ll feel like stealing time itself!'],
 ['몇 턴만 기다리면 금방 다시 쓸 수 있어서 실속 있지~','Wait a couple of turns and it\'s ready again—super handy!'],
 ['짜릿한 번개 한 방! 느린 녀석들을 꼼짝 못 하게 해줘.','One jolt of lightning! Leaves slowpokes frozen in their tracks.'],
 ['좋아좋아! 그거 분명 도움이 될 거야~','Nice, nice! That\'s definitely gonna help!'],
 ['앗, 센스 있다! 행운을 빌게!','Ooh, great taste! Good luck out there!'],
 ['에이~ 골드가 부족해! 조금만 더 깎아 줄 수는 없으니까…','Aww, not enough gold! Sorry, no discounts here…'],
 ['어어, 가방이 꽉 찼어! 하나 비우고 와~','Whoa, your bag\'s full! Free up a slot and come back!'],
 ['오르디르스','Ordirs'],['심연의 행상인 · 전 계열 취급','Abyssal Peddler · All Lines'],
 ['허허, 이 깊은 미궁까지 살아서 걸어 들어오다니 반갑구먼! 내 이름은 오르디르스. 목숨값 톡톡히 할 물건들이 잔뜩 있다네.','Ho ho, pleased to see you walk this deep into the labyrinth alive! I\'m Ordirs, stocked with wares well worth your life.'],
 ['몸에 지니기만 해도 제값을 하는 고대 유물들이지.','Ancient relics that earn their keep merely by being carried.'],
 ['위기의 순간에 꺼내 들면 판세가 뒤집힐 걸세.','Pull one out in a crisis and the tide will turn.'],
 ['마력이 다시 차오르니 몇 번이고 요긴하게 쓸 수 있지.','Their mana refills, so you can rely on them again and again.'],
 ['아끼다 똥 된다네! 쓸 수 있을 때 과감히 쓰게.','Hoarding won\'t save you! Use them boldly when the chance comes.'],
 ['껄껄, 안목이 아주 훌륭하구먼! 잘 쓰게나.','Heh heh, a sharp eye indeed! Put it to good use.'],
 ['좋은 거래였네! 살아 돌아오면 또 보자고.','A fine bargain! Come back alive and we\'ll trade again.'],
 ['허허, 주머니가 가볍구먼. 골드를 좀 더 모아오게나.','Ho ho, your purse is light. Gather a bit more gold first.'],
 ['짐보따리가 꽉 찼네그려. 먼저 자리를 비우고 오게.','Your pack is bursting. Clear a slot first.'],
 ['이 분류의 물건은 취급하지 않습니다.','No items available in this category.'],
 ['소지품이 가득 찼습니다','Inventory is full'],['구매한 아이템이 없습니다.','No purchased items.'],
 ['보유한 유물이나 아이템이 없습니다.','You have no relics or items.'],
 ['오버: 설명 · 더블클릭: 반값 판매','Hover: details · Double-click: sell for half price'],
 ['전체','All'],['원정대','Expedition'],['소지품','Inventory'],['최대','MAX'],['보유','OWNED'],['선택됨','Selected'],
 ['미로 진입 준비 완료','Ready to enter the labyrinth'],['상점으로','To Shop'],['원정대 확인','View Expedition'],
 // 유물 · 아이템 16종
 ['피에 젖은 인장','Bloodstained Sigil'],['파티 전원의 치명타 확률 +10%.','Party-wide Crit chance +10%.'],
 ['분노의 뿔피리','Warhorn of Fury'],['전투당 1회 사용: 이번 턴 아군 전체 피해 +30%.','Once per battle: All allies deal +30% damage this turn.'],
 ['처형인의 숫돌','Executioner\'s Whetstone'],['재사용 대기 2턴: 아군 1명의 다음 공격 피해 +6.','Cooldown 2T: Next attack by an ally deals +6 damage.'],
 ['유황 화염병','Brimstone Flask'],['적 전체에게 8 피해.','Deal 8 damage to all enemies.'],
 ['전쟁 북','War Drum'],['공격 스킬로 주는 피해 +10%.','Attack skills deal +10% damage.'],
 ['비취 부적','Jade Talisman'],['전투 시작 시 아군 전체에게 보호막 4.','At battle start, grant 4 Shield to all allies.'],
 ['생명의 샘물병','Springwater Vial'],['재사용 대기 3턴: 아군 1명을 10 회복.','Cooldown 3T: Heal 1 ally for 10.'],
 ['치유 물약','Healing Potion'],['아군 1명을 25 회복.','Heal 1 ally for 25.'],
 ['가시 갑주 파편','Thornplate Shard'],['보호막 보유 중 받는 피해 -10%, 공격받으면 2 반격.','-10% damage taken while shielded; deal 2 Counter damage when hit.'],
 ['정화의 종','Bell of Purification'],['전투당 1회 사용: 파티 전원의 약화·중독 해제 + 5 회복.','Once per battle: Cleanse Weaken & Poison from all allies + heal 5.'],
 ['질풍의 깃털','Gale Feather'],['아군 전체 속력(SPD) +1.','All allies SPD +1.'],
 ['시간의 모래시계','Hourglass of Time'],['전투당 1회 사용: 핸드 카드 3장 즉시 보충.','Once per battle: Immediately draw 3 cards.'],
 ['예언가의 구슬','Seer\'s Orb'],['재사용 대기 2턴: 핸드 1장을 버리고 새 카드 2장 보충.','Cooldown 2T: Discard 1 card and draw 2 new cards.'],
 ['번개 두루마리','Lightning Scroll'],['적 1명에게 14 피해, 가장 빠른 적의 속력 -3.','Deal 14 damage to 1 enemy and reduce the fastest enemy\'s SPD by 3.'],
 ['별빛 룬석','Starlight Runestone'],['전투 시작 시 아군 필살기 게이지 +1.','At battle start, allies gain +1 Ultimate gauge.'],
 // 지도 · 막 · 노드 · 이벤트 · 모달 · 승패/포기
 ['미로 지도','Labyrinth Map'],['현재 위치','Current Location'],['미로 안내','Labyrinth Guide'],
 ['밝게 빛나는 방만 선택할 수 있습니다. 노드에 마우스를 올리면 정보를 볼 수 있습니다.','Only glowing rooms can be selected. Hover over a node to view details.'],
 ['외곽 미로','Outer Labyrinth'],['낡은 석벽과 붉은 안개의 미궁','A maze of crumbling stone walls and crimson mist'],
 ['지하 성소','Subterranean Sanctum'],['독기 어린 푸른 불빛의 지하 예배당','An underground chapel bathed in venomous blue flames'],
 ['왕좌 회랑','Throne Corridor'],['군주 말라카르가 기다리는 핏빛 회랑','The blood-stained corridor where Lord Malakar awaits'],
 ['원정의 시작점.','Starting point of the expedition.'],
 ['미로를 배회하는 적과 교전합니다. 승리하면 골드와 유물 3택 1.','Engage roaming enemies. Win to earn Gold and Relics.'],
 ['강화된 적. 위험하지만 보상이 큽니다.','Empowered enemies. Dangerous, with greater rewards.'],
 ['모닥불 곁에서 파티의 체력을 회복합니다.','Restore the party\'s HP beside the campfire.'],
 ['수호자의 파편이 길목에서 물건을 팝니다.','A merchant sells wares along the passage.'],
 ['봉인된 상자. 골드와 유물을 얻습니다.','A sealed chest containing Gold and Relics.'],
 ['무슨 일이 벌어질지 알 수 없습니다.','You never know what awaits ahead.'],
 ['심연의 군주 말라카르가 기다립니다.','Malakar, Lord of the Abyss, awaits.'],
 ['정예 전투','Elite Battle'],['봉인된 보물 상자','Sealed Treasure Chest'],['떠돌이 상점','Wandering Shop'],
 ['미지의 사건','Unknown Event'],['왕좌의 문','Throne Gate'],['야영지','Campfire'],['입구','Entrance'],['정예','Elite'],
 ['타오르는 모닥불 곁에 천막이 쳐져 있습니다. 잠시 쉬면 파티 전원의 체력이 ','A tent stands beside a blazing campfire. Resting restores '],
 [' 회복됩니다.',' of the entire party\'s HP.'],
 ['휴식한다 (HP +35%)','Rest (HP +35%)'],['파티가 체력을 회복했습니다','The party restored HP'],
 ['길목에 떠돌이 상인 ','The Wandering Merchant '],['가 봇짐을 풀고 기다리고 있습니다.',' has unpacked his wares along the passage.'],
 ['현재 골드 ','Current Gold: '],['거래하러 간다','Go Trade'],
 ['먼지 쌓인 철제 상자가 놓여 있습니다. 자물쇠는 이미 삭아 있습니다.','A dusty iron chest lies ahead. Its lock has already rusted away.'],
 ['상자를 연다','Open Chest'],['상자가 열렸다','Chest Opened'],
 ['속삭이는 제단','Whispering Altar'],['피에 굶주린 석제단이 낮게 속삭입니다. "바쳐라… 그러면 주리라…"','A blood-starved stone altar whispers low: "Offer… and you shall receive…"'],
 ['피를 바친다 — 전원 HP −12%, 유물 1택','Offer blood — All HP −12%, Choose 1 Relic'],
 ['제단이 붉게 타오르며 선물을 내립니다.','The altar flares crimson and bestows a gift.'],
 ['지나친다','Pass by'],['속삭임이 등 뒤로 멀어집니다.','The whispers fade behind you.'],
 ['버려진 보급 수레','Abandoned Supply Cart'],['부서진 수레 위에 누군가 남기고 간 짐이 보입니다.','Abandoned supplies rest atop a broken cart.'],
 ['뒤져본다 — 골드 +15~28','Search — Gold +15–28'],['불을 지펴 쉰다 — 전원 HP +15%','Make a fire and rest — All HP +15%'],
 ['잠시 몸을 녹이며 숨을 돌렸습니다.','You warmed up and caught your breath.'],
 ['눈먼 점술가','Blind Fortune Teller'],['두 눈이 없는 노파가 뼈 조각을 흔들며 웃습니다. "운명을 봐줄까?"','An eyeless crone rattles bone shards and laughs. "Care to see your fate?"'],
 ['점을 본다 (−10G) — 전원 HP +25%','Read fortune (−10G) — All HP +25%'],
 ['노파가 약초 향이 나는 연기를 불어줍니다. 몸이 가벼워집니다.','The crone blows fragrant herbal smoke over you. Your body feels lighter.'],
 ['거절한다','Decline'],['노파는 어깨를 으쓱하고 사라졌습니다.','The crone shrugs and vanishes.'],
 ['찢어진 깃발','Torn Banner'],['바닥에 군주의 문장이 새겨진 깃발이 떨어져 있습니다.','A banner bearing the Lord\'s crest lies on the ground.'],
 ['깃발을 줍는다 — 유물 1택','Pick up the banner — Choose 1 Relic'],['깃발 속에 무언가 감추어져 있었습니다.','Something was hidden inside the banner.'],
 ['태워 버린다 — 골드 +10','Burn it — Gold +10'],
 ['결과','Result'],['유물 선택','Select Relics'],['제단의 선물','Altar\'s Gift'],['유물 하나를 고르십시오.','Choose one relic.'],
 ['유물은 1개 이상, 최대 2개까지 선택하십시오.','Select at least 1 and up to 2 relics.'],
 ['심연의 군주를 쓰러뜨렸다','Lord of the Abyss Defeated'],['원정대는 미로의 끝에 도달했습니다.','The expedition has reached the end of the labyrinth.'],
 ['정말 원정을 포기하시겠습니까?','Abandon the Expedition?'],
 ['현재 원정을 포기하면 진행 상황이 종료됩니다. 포기하시려면 아래 버튼을 한 번 더 누르십시오.','Abandoning will end your current run. Press the button below once more to confirm.'],
 ['네, 원정 포기','Yes, Abandon Run'],['원정을 포기했습니다','Expedition Abandoned'],['원정대가 쓰러졌습니다…','The Expedition Has Fallen…'],
 ['어둠 속에 원정 기록이 남았습니다.','Your expedition record remains in the darkness.'],
 ['어둠의 심연 속에서 파티가 전멸했습니다.','The party was wiped out in the abyssal dark.'],
 ['지난 방','Rooms Cleared'],['입힌 피해','Damage Dealt'],['처치한 몹','Enemies Slain'],['원정대 재고용','Recruit New Expedition'],
 // 적 4종 · 전투 UI · 로그 · 가방 · 토스트
 ['심연의 군주 말라카르','Malakar, Lord of the Abyss'],['흑요석 광신도','Obsidian Cultist'],['심연 추적자','Abyssal Stalker'],['가시 석상병','Thorn Golem'],
 ['약점 추격','Weakpoint Hunt'],['위협 집중','Focus Threat'],['방어막 분쇄','Shield Crusher'],['처형 표적','Execution Mark'],
 ['예약 초기화','Clear Plan'],['전투 기록','Combat Log'],['턴 종료 (속도순 실행)','End Turn (execute by speed)'],
 ['가방','Bag'],['현재 보유한 유물과 아이템을 확인할 수 있습니다.','View your relics and items.'],
 ['전투에서 사용할 수 있는 아이템','Items usable in combat'],['사용하기','Use'],['사용됨','Used'],['전투에서 사용할 수 없음','Unavailable in combat'],
 ['속도순 행동 개시','Actions execute by speed'],['속력순 행동 개시','Actions execute by speed'],['속도순','Turn Order'],['예약 슬롯','Plan Slot'],
 ['전투 시작','Battle Start'],['전투 승리!','Battle Victory!'],['전투 승리','Battle Victory'],['막 보스 격파!','Act Boss Defeated!'],
 ['전투 개시! 기본 스킬 카드가 지급됩니다.','Battle begins! Basic skill cards are dealt.'],
 ['행동할 수 없는 영웅입니다','This hero cannot act'],['턴당 최대 3장까지 예약할 수 있습니다','You can plan up to 3 cards per turn'],
 ['적 대상을 선택하십시오','Select an enemy target'],['아군 대상을 선택하십시오','Select an ally target'],
 ['길게 눌러 정보 확인 · 짧게 클릭: 예약 취소','Hold for info · Click: Cancel plan'],
 ['길게 눌러 정보 확인 · 짧게 클릭: 대상/예약','Hold for info · Click: Target / Plan'],
 ['적 1명','1 Enemy'],['적 전체','All Enemies'],['아군 1명','1 Ally'],['아군 전체','All Allies'],['대상:','Target:'],['스킬','Skill'],
 ['처형!','EXECUTED!'],
 ['스킬 패','Skill Hand'],
 ['베타 테스트 안내','Beta Test Notice'],
 ['베타테스트는 여기까지 입니다','This concludes the Beta Test.'],
 [': 이번 턴 아군 피해 +30%',': Allies deal +30% damage this turn'],
 [': 이번 턴 공격 피해 +6',': +6 attack damage this turn'],
 [': 적 전체 8 피해',': 8 damage to all enemies'],
 [': 약화·중독 해제 & 5 회복',': Cleansed Weaken & Poison & healed 5'],
 [': 카드 3장 보충',': Drew 3 cards'],
 [': 카드 교체 및 2장 보충',': Replaced 1 card & drew 2'],
 // 공통 단어 (가장 짧은 단어는 긴 문구 치환 뒤에 적용되도록 정렬됨)
 ['포기','Abandon'],['타이틀로','To Title'],['계속 진행','Continue'],['계속','Continue'],['돌아가기','Back'],['지도로 돌아가기','Return to Map'],
 ['전투','Battle'],['보물','Treasure'],['휴식','Rest'],['사건','Event'],['상점','Shop'],['보스','Boss'],
 ['공격','Attack'],['치유','Heal'],['보호막','Shield'],['지원','Support'],['약화','Debuff'],
 ['패시브','Passive'],['필살기','Ultimate'],['필살','ULT'],['액티브','Active'],['재사용','Reusable'],['1회용','One-time'],
 ['힘','Attack'],['체력','HP'],['속도','Speed']
];
const UI_TRANSLATIONS_SORTED=UI_TRANSLATIONS.slice().sort((a,b)=>b[0].length-a[0].length);
const UI_EXACT_MAP=new Map(UI_TRANSLATIONS);
const UI_LONG_PHRASES=UI_TRANSLATIONS_SORTED.filter(([k])=>k.length>=4);
const UI_SHORT_WORDS=UI_TRANSLATIONS_SORTED.filter(([k])=>k.length<4);
const UI_TRANSLATION_PATTERNS=[
 [/^(\d+)턴 · 행동 예약$/,(_,n)=>`Turn ${n} · Plan Actions`],
 [/현재 (\d+)\/(\d+)층 · 경로를 선택하십시오/g,(_,f,m)=>`Floor ${f}/${m} · Choose your path`],
 [/표시된 유물 (\d+)개를 (모두 )?선택하여 획득하십시오\./g,(_,n,all)=>`Select ${all?'all ':''}${n} shown relic${n==='1'?'':'s'} to claim.`],
 [/유물은 최대 (\d+)개까지 선택할 수 있습니다/g,(_,n)=>`You can select up to ${n} relic${n==='1'?'':'s'}`],
 [/유물 선택 \((\d+)\/(\d+)\)/g,(_,a,b)=>`Select Relics (${a}/${b})`],
 [/유물 선택 \(1~2개\)/g,()=>'Select Relics (1–2)'],
 [/유물 (\d+)개 획득!/g,(_,n)=>`Obtained ${n} relic${n==='1'?'':'s'}!`],
 [/유물 (\d+)개 획득/g,(_,n)=>`Claim ${n} Relic${n==='1'?'':'s'}`],
 [/소지품이 가득 차 대신 골드 \+(\d+)G/g,(_,g)=>`Inventory full — gained +${g}G instead`],
 [/남은 골드 (\d+)G \(미로로 이월됩니다\)/g,(_,g)=>`Remaining Gold: ${g}G (carries into the labyrinth)`],
 [/골드 \+(\d+)G 획득! 다음 막으로 진입합니다\./g,(_,g)=>`Gained +${g}G! Advancing to the next act.`],
 [/골드 \+(\d+)G 획득! 상자 바닥에서 유물도 발견했습니다\./g,(_,g)=>`Gained +${g}G! Found relics at the bottom of the chest.`],
 [/전리품 골드 \+(\d+)G 획득!/g,(_,g)=>`Looted +${g}G!`],
 [/동전 주머니를 찾았습니다\. \+(\d+)G/g,(_,g)=>`Found a coin pouch. +${g}G`],
 [/재 속에서 금속 조각이 나왔습니다\. \+(\d+)G/g,(_,g)=>`Found metal scraps in the ashes. +${g}G`],
 [/완료한 전투 (\d+)회 · 도달 층수 (\d+)층/g,(_,b,f)=>`Battles Cleared: ${b} · Floor Reached: ${f}`],
 [/치른 전투 /g,()=>'Battles Fought: '],
 [/ · 남은 골드 /g,()=>' · Remaining Gold: '],
 [/ · 소지품 (\d+)개/g,(_,n)=>` · Inventory: ${n}`],
 [/더블클릭: 판매 \(\+(\d+)G\)/g,(_,g)=>`Double-click: Sell (+${g}G)`],
 [/사용 대기 (\d+)턴/g,(_,n)=>`Cooldown ${n}T`],
 [/근력 (\d+) · 체력 (\d+) · 속력 (\d+)/g,(_,s,v,a)=>`STR ${s} · VIT ${v} · AGI ${a}`],
 [/(근력|체력|속력) 속성/g,(_,a)=>`${a==='근력'?'STR':a==='체력'?'VIT':'AGI'} Attribute`],
 [/▶ 강타 \((\d+)\)/g,(_,n)=>`▶ Strike (${n})`],
 [/반격 -(\d+)/g,(_,n)=>`Counter -${n}`],
 [/중독 -(\d+)/g,(_,n)=>`Poison -${n}`],
 [/출혈 -(\d+)/g,(_,n)=>`Bleed -${n}`],
 [/정화 \+(\d+)/g,(_,n)=>`Cleanse +${n}`],
 [/코스트 (\d+)/g,(_,n)=>`Cost ${n}`],
 [/예약 (\d+)번/g,(_,n)=>`Slot #${n}`],
 [/기본 (\d+)/g,(_,n)=>`Base ${n}`],
 [/보유 (\d+)\/(\d+)/g,(_,a,b)=>`Owned ${a}/${b}`],
 [/^✔ \[(.+?)\] 선택 완료 · 우측 하단 '미로 탐색 시작'을 누르십시오$/,(_,nm)=>`✔ [${translateTextToEn(nm)}] selected · Click 'Start Labyrinth Exploration' below`],
 [/^(.+?) 축복을 받았습니다!$/,(_,nm)=>`Received the blessing of ${translateTextToEn(nm)}!`],
 [/^(.+?) 구매 \((−|-?)(\d+)G\)$/,(_,nm,sign,g)=>`Bought ${translateTextToEn(nm)} (${sign}${g}G)`],
 [/^(.+?) 판매 \(\+(\d+)G\)$/,(_,nm,g)=>`Sold ${translateTextToEn(nm)} (+${g}G)`],
 [/^(.+?): 대상을 클릭하십시오$/,(_,nm)=>`${translateTextToEn(nm)}: Click a target`],
 [/^: \[(.+?)\] 사용$/,(_,sk)=>`: Used [${translateTextToEn(sk)}]`],
 [/^ ▶ (.+?) 공격(\s*)$/,(_,nm,sp)=>` ▶ attacks ${translateTextToEn(nm)}${sp}`],
 [/^: (.+?) (\d+) 회복$/,(_,nm,n)=>`: Healed ${translateTextToEn(nm)} for ${n}`],
 [/^: (.+?) (\d+) 피해 & 속력 -(\d+)$/,(_,nm,d,s)=>`: ${d} dmg to ${translateTextToEn(nm)} & SPD -${s}`]
];
const UI_UNIT_PATTERNS=[
 [/^(\d+)회$/,(_,n)=>`${n}`],
 [/(\d+)막/g,(_,n)=>`Act ${n}`],
 [/(\d+)층/g,(_,n)=>`Floor ${n}`],
 [/(\d+)턴/g,(_,n)=>`${n}T`]
];
function translateTextToEn(text){
 if(!text||!/[가-힣]/.test(text))return text;
 const exact=UI_EXACT_MAP.get(text);
 if(exact!==undefined)return exact;
 const trimmed=text.trim();
 if(trimmed!==text&&UI_EXACT_MAP.has(trimmed))return text.replace(trimmed,UI_EXACT_MAP.get(trimmed));
 let v=text;
 for(const [re,fn] of UI_TRANSLATION_PATTERNS)v=v.replace(re,fn);
 for(const [from,to] of UI_LONG_PHRASES){if(v.includes(from))v=v.split(from).join(to);}
 if(/[가-힣]/.test(v)){for(const [re,fn] of UI_UNIT_PATTERNS)v=v.replace(re,fn);}
 if(/[가-힣]/.test(v)){for(const [from,to] of UI_SHORT_WORDS){if(v.includes(from))v=v.split(from).join(to);}}
 return v;
}
const localizeText=text=>LANGUAGE.value==='en'?translateTextToEn(String(text??'')):String(text??'');
const ORIGIN_TEXT=new WeakMap(),LAST_APPLIED=new WeakMap();
let isTranslating=false;
function translatePage(){
 if(isTranslating||!document.body)return;
 isTranslating=true;
 try{
  const isEn=LANGUAGE.value==='en';
  const walk=node=>{
   if(node.nodeType===Node.TEXT_NODE){
    const cur=node.nodeValue??'';
    if(!ORIGIN_TEXT.has(node)||cur!==LAST_APPLIED.get(node))ORIGIN_TEXT.set(node,cur);
    const raw=ORIGIN_TEXT.get(node);
    const next=isEn?translateTextToEn(raw):raw;
    if(cur!==next)node.nodeValue=next;
    LAST_APPLIED.set(node,next);
   }else if(node.nodeType===Node.ELEMENT_NODE&&!['SCRIPT','STYLE'].includes(node.tagName)){
    node.childNodes.forEach(walk);
   }
  };
  walk(document.body);document.title='Labyrtene';
 }finally{isTranslating=false;}
}
function refreshLocalizedRuntime(){
 if(typeof refreshRecruitScrollLabels==='function')refreshRecruitScrollLabels();
 if(typeof Say!=='undefined'&&Say.raw){
  const el=$('#say');
  if(el){clearInterval(Say.t);const out=localizeText(Say.raw);el.textContent=out;Say.cur=Say.raw;}
 }
}
const UI_TRANSLATION_OBSERVER=new MutationObserver(()=>{if(!isTranslating&&LANGUAGE.value==='en')translatePage();});
UI_TRANSLATION_OBSERVER.observe(document.body,{childList:true,subtree:true,characterData:true});
translatePage();
const pr=()=>GFX.retro?.55:Math.min(2,devicePixelRatio||1);
function fit(){const vw=visualViewport?.width||innerWidth,vh=visualViewport?.height||innerHeight;SCALE=Math.min(vw/1280,vh/720);stage.style.transform=`translate(-50%,-50%) scale(${SCALE})`;}
addEventListener('resize',fit);visualViewport?.addEventListener('resize',fit);visualViewport?.addEventListener('scroll',fit);fit();
(function(){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');
 for(let i=0;i<2400;i++){const v=Math.random()*255|0;x.fillStyle=`rgba(${v},${v},${v},.045)`;x.fillRect(Math.random()*96,Math.random()*96,2,2);}
 document.documentElement.style.setProperty('--noise',`url(${c.toDataURL()})`);})();

/* ============ 사운드 ============ */
const SFX={ctx:null,master:null,on:true,vol:1,
 init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=this.on?this.vol*.5:0;this.master.connect(this.ctx.destination);this.drone();}catch(e){}},
 tone(f,d=.12,type='square',v=.12,slide=0,delay=0){if(!this.ctx||!this.on||this.vol<=0)return;const t=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f+slide),t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+d+.03);},
 drone(){const c=this.ctx,lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=160;const g=c.createGain();g.gain.value=.05;
  [55,55.6,82.4].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);o.start();});lp.connect(g);g.connect(this.master);},
 hover(){this.tone(900,.04,'square',.03)},click(){this.tone(300,.08,'square',.1,-120)},tick(){this.tone(420+Math.random()*120,.03,'square',.022)},
 coin(){this.tone(1180,.08,'square',.09);this.tone(1580,.16,'square',.09,0,.07)},
 pick(){this.tone(392,.12,'triangle',.15);this.tone(523,.12,'triangle',.15,0,.08);this.tone(659,.2,'triangle',.15,0,.16)},
 drop(){this.tone(330,.12,'triangle',.12,-150);this.tone(220,.16,'triangle',.12,-80,.08)},
 err(){this.tone(110,.25,'sawtooth',.14,-40)},lock(){this.tone(180,.12,'square',.1,-70);this.tone(95,.2,'triangle',.08,-20,.06)},
 hit(){this.tone(155,.16,'sawtooth',.15,-95)},
 heal(){this.tone(523,.11,'triangle',.13);this.tone(659,.13,'triangle',.13,0,.07);this.tone(784,.18,'triangle',.13,0,.14)},
 ult(){this.tone(220,.26,'sawtooth',.15,440);this.tone(660,.3,'triangle',.15,220,.12)},
 go(){[196,247,294,392].forEach((f,i)=>this.tone(f,.5,'triangle',.14,0,i*.09));this.tone(98,1,'sawtooth',.1,0,0)},
 applyVol(){if(this.master)this.master.gain.value=(this.on&&this.vol>0)?this.vol*.5:0;},
 setVol(v){this.vol=Math.max(0,Math.min(1,v));this.on=this.vol>0;this.applyVol();},
 toggle(){this.on=!this.on;if(this.on&&this.vol<=0)this.vol=.5;this.applyVol();}};
const TITLE_BGM=new Audio('/audio/despair_bgm.mp3');
TITLE_BGM.loop=true;TITLE_BGM.preload='auto';
let MUSIC_ON=true,MUSIC_VOL=.35;
function applyMusicVol(){TITLE_BGM.volume=MUSIC_ON?MUSIC_VOL:0;}
function syncTitleBgm(active){
 if(active){applyMusicVol();const p=TITLE_BGM.play();if(p&&p.catch)p.catch(()=>{});}
 else{TITLE_BGM.pause();TITLE_BGM.currentTime=0;}
}
addEventListener('pointerdown',()=>{SFX.init();SFX.ctx&&SFX.ctx.resume();if(Game.state==='TITLE')syncTitleBgm(true);});

/* ============ 영웅 데이터 ============ */
const ATTR={STR:'힘',VIT:'체력',AGI:'속도'}, ATTR_COL={STR:0xe0493c,VIT:0x52c26e,AGI:0x4aa8ec};
const HEROES=[
 {id:'kain',name:'카인',title:'대검의 처형자',attr:'STR',glyph:'⚔️',role:'단일 처형 딜러',st:{hp:110,str:9,vit:4,agi:5,spd:5},
  passive:{n:'처형자의 눈',d:'체력이 40% 이하인 적에게 주는 피해가 30% 증가합니다.'},
  skills:[
   {n:'대검 강타',c:1,t:'공격',tg:'enemy',pow:1.2,stat:'str',d:'적 1명에게 힘의 120% 피해.'},
   {n:'참격 일섬',c:1,t:'공격',tg:'enemy',pow:1,stat:'str',d:'적 1명에게 힘의 100% 피해.'}
  ],
  ult:{n:'처형의 검 해방',atkMult:3,atkDur:5,d:'5턴 동안 자신의 힘이 3배 증가합니다.'},
  look:{armor:0x3a3d45,trim:0x9a2020,cloth:0x2a1a1a,cape:0x7a1616,head:'helm',eye:0xff3a2a,weapon:'greatsword'},
  idle:{sway:.01,fn:(P,t)=>{P.extra.w.rotation.z=-.12+Math.sin(t*.8)*.05}}},
 {id:'valen',name:'발렌',title:'분쇄하는 광전사',attr:'STR',glyph:'🪓',role:'광역 딜러',st:{hp:130,str:8,vit:6,agi:3,spd:3},
  passive:{n:'광전사의 피',d:'체력이 감소할수록 힘이 증가합니다. 최소 1.1배, 최대 4배.'},
  skills:[
   {n:'회전 베기',c:2,t:'공격',tg:'all',pow:1,stat:'str',d:'적 전체에게 힘의 100% 피해.'},
   {n:'도끼 투척',c:1,t:'공격',tg:'enemy',pow:1.2,stat:'str',defDown:2,d:'적 1명에게 힘의 120% 피해, 2턴 동안 방어력 감소.'}
  ],
  ult:{n:'대지 분쇄',tg:'all',pow:1,stat:'str',crush:true,d:'적 전체에게 힘의 100% 분쇄 피해.'},
  look:{armor:0x5a4630,trim:0xb07a2a,cloth:0x3b2a1a,head:'horns',eye:0xff9a2a,weapon:'axe',pauld:1.5,scale:[1.12,1.06,1.12]},
  idle:{bob:.02,arm:.08,speed:.9,fn:(P,t)=>{P.extra.w.rotation.z=Math.sin(t*1.1)*.08}}},
 {id:'seraphin',name:'세라핀',title:'빛의 성녀',attr:'VIT',glyph:'✨',role:'회복 · 보호막 지원',st:{hp:90,str:3,vit:8,agi:5,spd:5},
  passive:{n:'성녀의 가호',d:'매 턴 시작 시 체력이 가장 낮은 아군을 잃은 체력의 15%만큼 회복합니다.'},
  skills:[
   {n:'치유의 빛',c:1,t:'치유',tg:'ally',healStat:'str',d:'아군 1명을 자신의 힘만큼 회복.'},
   {n:'수호의 성역',c:1,t:'보호막',tg:'allies',shd:0,reflect:.4,lightShield:true,d:'모든 아군에게 빛의 방패를 부여합니다. 받은 피해의 40%를 반사.'}
  ],
  ult:{n:'신의 축복',tg:'allies',heal:20,shd:10,cleanse:true,d:'모든 아군의 디버프를 해제하고 체력 20 회복, 보호막 10 부여.'},
  look:{armor:0xdcd6c4,trim:0xe8c15a,cloth:0xefe8d8,cape:0xe4dcc4,head:'hair',hair:0xe8d27a,longHair:1,halo:1,eye:0xa6ffb0,weapon:'staff'},
  idle:{hover:.1,bob:.04,speed:.8,cape:.6}},
 {id:'gaia',name:'가이아',title:'대지의 수호자',attr:'VIT',glyph:'🌿',role:'피해 분산 · 보호막 전사',st:{hp:120,str:5,vit:8,agi:4,spd:4},
  passive:{n:'대지의 가호',d:'보호막 스킬 사용 시 자신의 체력 5 회복. 보호막이 사라지면 3턴 동안 대지의 보호를 얻습니다.'},
  skills:[
   {n:'가시덩굴',c:1,t:'공격',tg:'enemy',flat:5,bld:4,bldPct:.08,d:'적 1명에게 5 피해와 4턴 출혈. 출혈은 매턴 최대 체력의 8% 피해.'},
   {n:'생명의 장막',c:2,t:'보호막',tg:'allies',shd:7,d:'모든 아군에게 보호막 7 부여.'}
  ],
  ult:{n:'대지의 분노',tg:'all',shdAll:10,shieldDamage:true,d:'모든 아군에게 보호막 10을 부여하고, 자신의 보호막만큼 적 전체에 피해.'},
  look:{armor:0x405b48,trim:0x9ac46b,cloth:0x263b2b,cape:0x1e3025,head:'hood',eye:0xb8ff83,weapon:'staff'},
  idle:{bob:.018,sway:.015,speed:.75,cape:1.1}},
 {id:'morgan',name:'모르간',title:'독의 연금술사',attr:'STR',glyph:'🧪',role:'중독 · 흡혈',st:{hp:95,str:6,vit:5,agi:6,spd:6},
  passive:{n:'혈액 연금',d:'피해를 입히면 피해량의 30%를 회복합니다. 출혈·맹독·중독이 있는 적에게는 50% 회복.'},
  skills:[
   {n:'독 단검',c:1,t:'공격',tg:'enemy',pow:1,stat:'str',psn:4,pierce:true,d:'적 1명에게 힘의 100% 관통 피해, 4턴 중독.'},
   {n:'연금술',c:1,t:'약화',tg:'all',selfCost:4,venom:5,d:'자신의 체력 4를 소모하고 모든 적에게 5턴 맹독.'}
  ],
  ult:{n:'역병의 부름',tg:'all',psn:5,bld:5,venom:5,d:'적 전체에게 중독·출혈·맹독을 5턴 부여.'},
  look:{armor:0x2b3a2b,trim:0x6ccf4a,cloth:0x1c2a1e,cape:0x16241a,head:'hood',eye:0x7dff5a,weapon:'dagger'},
  idle:{bob:.012,sway:.02,arm:.06,speed:1.2,look:.3}},
 {id:'rian',name:'리안',title:'철벽의 수호기사',attr:'VIT',glyph:'🛡️',role:'전체 보호막 · 반격',st:{hp:140,str:4,vit:9,agi:3,spd:3},
  passive:{n:'철벽의 맹세',d:'보호막 스킬을 사용할 때마다 받는 피해가 5%씩 감소합니다(최대 50%).'},
  skills:[
   {n:'방패 타격',c:1,t:'공격',tg:'enemy',pow:1,stat:'str',selfShd:5,d:'적 1명에게 힘의 100% 피해, 자신에게 보호막 5.'},
   {n:'수호의 방패',c:2,t:'보호막',tg:'allies',shd:8,d:'모든 아군에게 보호막 8 부여.'}
  ],
  ult:{n:'불굴의 방패',tg:'allies',shd:10,taunt:2,d:'모든 아군에게 보호막 10, 2턴 동안 도발.'},
  look:{armor:0x4b5a6e,trim:0xc0a050,cloth:0x24303f,cape:0x1c2a44,head:'helm',eye:0x8fd0ff,weapon:'swordshield',pauld:1.3,scale:[1.1,1.04,1.1]},
  idle:{bob:.006,arm:.025,speed:.7,fn:(P,t)=>{P.extra.sh.rotation.y=.2+Math.sin(t*.9)*.06}}},
 {id:'zephyr',name:'제피르',title:'폭풍의 궁수',attr:'AGI',glyph:'🏹',role:'관통 · 출혈',st:{hp:85,str:6,vit:3,agi:9,spd:8},
  passive:{n:'바람의 사수',d:'모든 공격으로 준 피해의 절반만큼 다른 적들에게 추가 피해.'},
  skills:[
   {n:'관통 사격',c:1,t:'공격',tg:'enemy',pow:1.2,stat:'str',pierce:true,d:'적 1명에게 힘의 120% 관통 피해.'},
   {n:'갈퀴 화살',c:1,t:'공격',tg:'enemy',flat:8,d:'적 1명에게 8 피해.'}
  ],
  ult:{n:'폭풍 화살비',tg:'all',flat:14,aliveBonus:8,d:'적 전체에게 14 피해, 살아있는 적 수만큼 피해 +8.'},
  look:{armor:0x3c5a45,trim:0x9ad0b0,cloth:0x2a4a38,cape:0x23402f,head:'hood',eye:0xbfffe0,weapon:'bow'},
  idle:{bob:.015,sway:.03,speed:1.4,cape:1.8,fn:(P,t)=>{P.extra.bow.rotation.z=Math.sin(t*1.5)*.06}}},
 {id:'elara',name:'엘라라',title:'별을 읽는 마도사',attr:'AGI',glyph:'🔮',role:'필살기 충전 · 약화',st:{hp:80,str:5,vit:4,agi:8,spd:7},
  passive:{n:'마력 순환',d:'필살기 게이지 한 칸당 주는 피해가 15% 증가합니다.'},
  skills:[
   {n:'마력 파동',c:1,t:'공격',tg:'enemy',pow:.5,stat:'str',magic:true,stun:2,d:'적 1명에게 힘의 50% 마력 피해. 필살기 게이지가 4칸 이상이면 2턴 기절.'},
   {n:'쇠약의 낙인',c:2,t:'약화',tg:'all',wk:3,d:'적 전체에게 3턴 동안 힘 -25%.'}
  ],
  ult:{n:'별의 붕괴',tg:'all',flat:22,d:'적 전체에게 22 피해.'},
  look:{armor:0x3a2a5a,trim:0xb78cff,cloth:0x2a1f48,cape:0x22183c,head:'wizhat',eye:0xe0b8ff,weapon:'orb'},
  idle:{hover:.08,bob:.035,speed:1,cape:.8}},
 {id:'lucian',name:'루시안',title:'전장의 음유시인',attr:'AGI',glyph:'🎶',role:'속도 버프 · 지원',st:{hp:90,str:4,vit:5,agi:9,spd:9},
  passive:{n:'지휘자의 박자',d:'지원 스킬 사용 시 모든 적에게 4 피해.'},
  skills:[
   {n:'진군가',c:1,t:'지원',tg:'allies',spdUp:3,spdDur:3,d:'모든 아군 속도 +3 (3턴).'},
   {n:'즉흥 연주',c:1,t:'지원',tg:'allies',supportAll:true,flat:5,shd:5,d:'모든 적에게 5 피해, 모든 아군에게 보호막 5.'}
  ],
  ult:{n:'앙코르',tg:'allies',spdUp:7,spdDur:5,allyUlt:2,d:'모든 아군 속도 +7 (5턴), 필살기 +2 충전.'},
  look:{armor:0x7a2f4a,trim:0xf0d060,cloth:0x3a1f35,cape:0x5a1f3a,head:'crown',hair:0xf0c860,eye:0xffe08a,weapon:'rapier'},
  idle:{bob:.02,sway:.04,arm:.05,speed:1.6,look:.25,fn:(P,t)=>{P.extra.lute.rotation.z=Math.sin(t*3.2)*.07;P.extra.w.rotation.z=Math.sin(t*1.3)*.1}}}
];
const heroOf=id=>HEROES.find(h=>h.id===id);

/* ============ 상점 데이터 ============ */
const CATS=['패시브','액티브','재사용','1회용'];
const CAT_EN={'패시브':'PASSIVE','액티브':'ACTIVE','재사용':'REUSE','1회용':'ONCE'};
const isRelic=it=>it.cat==='패시브'||it.cat==='액티브';
const MAX_SLOTS=8,MAX_STACK=3;
const NPCS=[
 {id:'crimson',name:'진홍의 파편',who:'카르민',sub:'전투의 수호자 · 근력 계열',color:0xe0493c,css:'#e0493c',x:-3.4,
  greet:'피 냄새를 몰고 왔군. 진홍의 파편 카르민이다. 무기가 무뎌지기 전에 필요한 걸 집어 가라.',
  lines:{'패시브':'몸에 새겨 두면 싸움이 끝날 때까지 힘을 보태지.','액티브':'결정적인 순간에 한 번 울려 퍼지는 전장의 비수다.','재사용':'숨을 고르면 몇 번이고 다시 꺼내 들 수 있다.','1회용':'망설이지 말고 던져라. 한 번으로 판을 뒤집는다.'},
  buy:['좋은 선택이다. 피가 그것을 기억할 것이다.','거래 성립이다. 부디 쓸모 있게 죽어라… 아니, 살아라.'],
  poor:'골드가 모자란다. 내 파편은 공짜가 아니다.',full:'소지품이 가득 찼다. 무언가를 버리고 와라.'},
 {id:'jade',name:'비취의 파편',who:'비리디아',sub:'생존의 수호자 · 체력 계열',color:0x52c26e,css:'#52c26e',x:0,
  greet:'어서 오세요… 저는 비취의 파편 비리디아예요. 어두운 미로에 들어가기 전에 상처를 막아줄 물건을 챙겨가세요.',
  lines:{'패시브':'곁에 지니고만 있어도 은은한 가호가 감쌀 거예요.','액티브':'위급할 때 한 번, 모두를 지켜주는 종소리랍니다.','재사용':'시간이 지나면 다시 샘물이 차오르니 아끼지 마세요.','1회용':'상처가 깊어지기 전에 바로 마시는 게 좋아요.'},
  buy:['잘 골랐어요. 부디 다치지 말아요.','고마워요. 이 아이가 당신들을 지켜줄 거예요.'],
  poor:'어쩌죠, 골드가 조금 모자라네요. 다른 물건을 보시겠어요?',full:'손이 모자라겠어요. 먼저 짐을 정리해 주세요.'},
 {id:'azure',name:'창공의 파편',who:'아주라',sub:'바람의 수호자 · 속력 계열',color:0x4aa8ec,css:'#4aa8ec',x:3.4,
  greet:'야호! 바람을 타는 창공의 파편, 아주라야! 남들보다 한 발 먼저 움직이고 싶다면 내 물건이 딱이지!',
  lines:{'패시브':'가볍고 날렵해서 들고만 있어도 발걸음이 빨라질걸?','액티브':'타이밍 맞춰 쓰면 시간을 훔친 것처럼 유리해져!','재사용':'몇 턴만 기다리면 금방 다시 쓸 수 있어서 실속 있지~','1회용':'짜릿한 번개 한 방! 느린 녀석들을 꼼짝 못 하게 해줘.'},
  buy:['좋아좋아! 그거 분명 도움이 될 거야~','앗, 센스 있다! 행운을 빌게!'],
  poor:'에이~ 골드가 부족해! 조금만 더 깎아 줄 수는 없으니까…',full:'어어, 가방이 꽉 찼어! 하나 비우고 와~'}
];
const ORDIRS_NPC={id:'ordirs',name:'떠돌이 상인',who:'오르디르스',sub:'심연의 행상인 · 전 계열 취급',color:0xe2b857,css:'#e2b857',x:0,
 greet:'허허, 이 깊은 미궁까지 살아서 걸어 들어오다니 반갑구먼! 내 이름은 오르디르스. 목숨값 톡톡히 할 물건들이 잔뜩 있다네.',
 lines:{'패시브':'몸에 지니기만 해도 제값을 하는 고대 유물들이지.','액티브':'위기의 순간에 꺼내 들면 판세가 뒤집힐 걸세.','재사용':'마력이 다시 차오르니 몇 번이고 요긴하게 쓸 수 있지.','1회용':'아끼다 똥 된다네! 쓸 수 있을 때 과감히 쓰게.'},
 buy:['껄껄, 안목이 아주 훌륭하구먼! 잘 쓰게나.','좋은 거래였네! 살아 돌아오면 또 보자고.'],
 poor:'허허, 주머니가 가볍구먼. 골드를 좀 더 모아오게나.',full:'짐보따리가 꽉 찼네그려. 먼저 자리를 비우고 오게.'};
const ITEMS=[
 {id:'sigil',npc:'crimson',cat:'패시브',name:'피에 젖은 인장',icon:'🩸',price:24,desc:'파티 전원의 치명타 확률 +10%.'},
 {id:'warhorn',npc:'crimson',cat:'액티브',name:'분노의 뿔피리',icon:'📯',price:40,desc:'전투당 1회 사용: 이번 턴 아군 전체 피해 +30%.'},
 {id:'whet',npc:'crimson',cat:'재사용',name:'처형인의 숫돌',icon:'🪨',price:48,desc:'재사용 대기 2턴: 아군 1명의 다음 공격 피해 +6.'},
 {id:'molotov',npc:'crimson',cat:'1회용',name:'유황 화염병',icon:'🔥',price:18,desc:'적 전체에게 8 피해.'},
 {id:'drum',npc:'crimson',cat:'패시브',name:'전쟁 북',icon:'🥁',price:36,desc:'공격 스킬로 주는 피해 +10%.'},
 {id:'charm',npc:'jade',cat:'패시브',name:'비취 부적',icon:'🧿',price:24,desc:'전투 시작 시 아군 전체에게 보호막 4.'},
 {id:'flask',npc:'jade',cat:'재사용',name:'생명의 샘물병',icon:'🍶',price:44,desc:'재사용 대기 3턴: 아군 1명을 10 회복.'},
 {id:'potion',npc:'jade',cat:'1회용',name:'치유 물약',icon:'🧪',price:16,desc:'아군 1명을 25 회복.'},
 {id:'thorn',npc:'jade',cat:'패시브',name:'가시 갑주 파편',icon:'🌿',price:36,desc:'보호막 보유 중 받는 피해 -10%, 공격받으면 2 반격.'},
 {id:'bell',npc:'jade',cat:'액티브',name:'정화의 종',icon:'🔔',price:40,desc:'전투당 1회 사용: 파티 전원의 약화·중독 해제 + 5 회복.'},
 {id:'feather',npc:'azure',cat:'패시브',name:'질풍의 깃털',icon:'🪶',price:28,desc:'아군 전체 속력(SPD) +1.'},
 {id:'hourglass',npc:'azure',cat:'액티브',name:'시간의 모래시계',icon:'⏳',price:52,desc:'전투당 1회 사용: 핸드 카드 3장 즉시 보충.'},
 {id:'orb',npc:'azure',cat:'재사용',name:'예언가의 구슬',icon:'🔮',price:40,desc:'재사용 대기 2턴: 핸드 1장을 버리고 새 카드 2장 보충.'},
 {id:'scroll',npc:'azure',cat:'1회용',name:'번개 두루마리',icon:'📜',price:22,desc:'적 1명에게 14 피해, 가장 빠른 적의 속력 -3.'},
 {id:'rune',npc:'azure',cat:'패시브',name:'별빛 룬석',icon:'💠',price:48,desc:'전투 시작 시 아군 필살기 게이지 +1.'}
];
const itemById=id=>ITEMS.find(i=>i.id===id);

/* ============ 지도 데이터 ============ */
const ACTS=[{n:'1막',t:'외곽 미로',s:'낡은 석벽과 붉은 안개의 미궁'},{n:'2막',t:'지하 성소',s:'독기 어린 푸른 불빛의 지하 예배당'},{n:'3막',t:'왕좌 회랑',s:'군주 말라카르가 기다리는 핏빛 회랑'}];
const actOf=f=>f<=3?0:f<=6?1:2;
const NT={START:{ic:'🚪',n:'입구',d:'원정의 시작점.'},
 BATTLE:{ic:'⚔️',n:'전투',d:'미로를 배회하는 적과 교전합니다. 승리하면 골드와 유물 3택 1.'},
 ELITE:{ic:'💀',n:'정예',d:'강화된 적. 위험하지만 보상이 큽니다.'},
 REST:{ic:'🔥',n:'야영지',d:'모닥불 곁에서 파티의 체력을 회복합니다.'},
 SHOP:{ic:'💰',n:'떠돌이 상점',d:'수호자의 파편이 길목에서 물건을 팝니다.'},
 TREASURE:{ic:'📦',n:'보물',d:'봉인된 상자. 골드와 유물을 얻습니다.'},
 EVENT:{ic:'❓',n:'미지의 사건',d:'무슨 일이 벌어질지 알 수 없습니다.'},
 BOSS:{ic:'👁️',n:'왕좌의 문',d:'심연의 군주 말라카르가 기다립니다.'}};
const ENEMIES=[
 {id:'cultist',n:'흑요석 광신도',attr:'STR',glyph:'🗡️',hp:28,atk:9,spd:5},
 {id:'stalker',n:'심연 추적자',attr:'AGI',glyph:'🐺',hp:22,atk:8,spd:8},
 {id:'thorn',n:'가시 석상병',attr:'VIT',glyph:'🗿',hp:36,atk:7,spd:3}
];
const BOSS={id:'malakar',n:'심연의 군주 말라카르',attr:'BOSS',glyph:'👁️',hp:140,atk:14,spd:6,elite:true};
const MW=1244,FLOORY=[1250,1050,850,650,450,250,50];
function campBuffOf(id){return Game.run?.campBuffs?.[id]||{str:0,hp:0,def:0};}
function campStats(h){const b=campBuffOf(h.id);return{str:h.st.str+b.str,maxHp:h.st.hp+b.hp,def:b.def};}
const hurtAll=f=>Game.party.forEach(id=>{const m=campStats(heroOf(id)).maxHp;Game.hp[id]=Math.max(1,Game.hp[id]-Math.round(m*f));});
const healAll=f=>Game.party.forEach(id=>{const m=campStats(heroOf(id)).maxHp;Game.hp[id]=Math.min(m,Game.hp[id]+Math.round(m*f));});
const EVENTS=[
 {t:'속삭이는 제단',d:'피에 굶주린 석제단이 낮게 속삭입니다. "바쳐라… 그러면 주리라…"',o:[
  {l:'피를 바친다 — 전원 HP −12%, 유물 1택',f:()=>{hurtAll(.12);return{msg:'제단이 붉게 타오르며 선물을 내립니다.',relic:true}}},
  {l:'지나친다',f:()=>({msg:'속삭임이 등 뒤로 멀어집니다.'})}]},
 {t:'버려진 보급 수레',d:'부서진 수레 위에 누군가 남기고 간 짐이 보입니다.',o:[
  {l:'뒤져본다 — 골드 +15~28',f:()=>{const g=ri(15,28);Game.gold+=g;return{msg:`동전 주머니를 찾았습니다. +${g}G`}}},
  {l:'불을 지펴 쉰다 — 전원 HP +15%',f:()=>{healAll(.15);return{msg:'잠시 몸을 녹이며 숨을 돌렸습니다.'}}}]},
 {t:'눈먼 점술가',d:'두 눈이 없는 노파가 뼈 조각을 흔들며 웃습니다. "운명을 봐줄까?"',o:[
  {l:'점을 본다 (−10G) — 전원 HP +25%',need:10,f:()=>{Game.gold-=10;healAll(.25);return{msg:'노파가 약초 향이 나는 연기를 불어줍니다. 몸이 가벼워집니다.'}}},
  {l:'거절한다',f:()=>({msg:'노파는 어깨를 으쓱하고 사라졌습니다.'})}]},
 {t:'찢어진 깃발',d:'바닥에 군주의 문장이 새겨진 깃발이 떨어져 있습니다.',o:[
  {l:'깃발을 줍는다 — 유물 1택',f:()=>({msg:'깃발 속에 무언가 감추어져 있었습니다.',relic:true})},
  {l:'태워 버린다 — 골드 +10',f:()=>{Game.gold+=10;return{msg:'재 속에서 금속 조각이 나왔습니다. +10G'}}}]}
];

/* ============ 게임 상태 ============ */
const Game={state:'TITLE',mode:'prep',party:[],preview:0,gold:60,inv:[],hp:{},run:null,hired:false,drawing:false,prepNpc:0};
function setState(s){Game.state=s;}
function newGame(){Object.assign(Game,{mode:'prep',party:[],preview:0,gold:60,inv:[],hp:{},run:null,hired:false,drawing:false,prepNpc:ri(0,NPCS.length-1)});}

/* ============ 재질 헬퍼 (레트로: 플랫 셰이딩 · 니어리스트 텍스처) ============ */
const mat=(c,o={})=>{const m=(o.metalness||0)>.5,p={color:c,flatShading:true,shininess:m?40:8,specular:m?0x666666:0x0d0d0d};
 ['emissive','emissiveIntensity','transparent','opacity','side'].forEach(k=>{if(o[k]!==undefined)p[k]=o[k];});return new THREE.MeshPhongMaterial(p);};
const add=(p,g,m,x,y,z)=>{const me=new THREE.Mesh(g,m);me.position.set(x||0,y||0,z||0);p.add(me);return me;};
const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),C=(a,b,h,s)=>new THREE.CylinderGeometry(a,b,h,s||8),S=(r,w,h)=>new THREE.SphereGeometry(r,Math.min(w||8,8),Math.min(h||6,6));
function stoneTex(rx,ry,tone,tint){
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#100d0a';x.fillRect(0,0,64,64);
 const tr=tint==='g'?[.8,1.02,.8]:tint==='r'?[1.08,.85,.8]:[1,.93,.84];
 for(let r=0;r<4;r++){const off=r%2?8:0;for(let i=-1;i<5;i++){const px=i*16+off,v=tone+Math.random()*30;
  x.fillStyle=`rgb(${v*tr[0]|0},${v*tr[1]|0},${v*tr[2]|0})`;x.fillRect(px+1,r*16+1,14,14);}}
 for(let k=0;k<280;k++){const s=Math.random()*28-14;x.fillStyle=s>0?`rgba(255,240,210,${s/150})`:`rgba(0,0,0,${-s/80})`;x.fillRect(Math.random()*64|0,Math.random()*64|0,1,1);}
 if(tint==='g'){x.fillStyle='rgba(70,120,40,.4)';for(let k=0;k<60;k++)x.fillRect(Math.random()*64|0,Math.random()*64|0,2,1);}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;return t;}
const stoneMat=(rx,ry,tone=60,tint)=>new THREE.MeshPhongMaterial({map:stoneTex(rx,ry,tone,tint),shininess:2,specular:0x000000});
function glowTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');
 x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);}
const GLOW=glowTex();

/* ============ DRAFT 3D 장면 ============ */
const view=$('#view3d');
window.renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setClearColor(0x120b07);view.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x1e130b,.07);
const camera=new THREE.PerspectiveCamera(32,1,.1,60);camera.position.set(0,1.75,6.4);camera.lookAt(0,1.05,0);
function resize3D(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;renderer.setPixelRatio(pr());renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
const floor=new THREE.Mesh(new THREE.CircleGeometry(5,24),stoneMat(3,3,70));floor.rotation.x=-Math.PI/2;scene.add(floor);
const wall=new THREE.Mesh(new THREE.PlaneGeometry(16,8),stoneMat(5,3,50,'g'));wall.position.set(0,3,-4.8);scene.add(wall);
const torches=[];
[[-2.9,-2.6],[2.9,-2.6],[-4.2,-4.4],[4.2,-4.4]].forEach(([x,z])=>{
 const p=new THREE.Mesh(new THREE.CylinderGeometry(.38,.45,6,8),stoneMat(1,3,64));p.position.set(x,3,z);scene.add(p);
 const cap=new THREE.Mesh(new THREE.BoxGeometry(1,.3,1),stoneMat(1,1,80));cap.position.set(x,.15,z);scene.add(cap);
 const tx=x>0?x-.5:x+.5;
 add(scene,B(.12,.5,.12),mat(0x2a2420),tx,1.9,z+.05);
 const fl=new THREE.Mesh(new THREE.ConeGeometry(.1,.34,6),new THREE.MeshBasicMaterial({color:0xffa040}));fl.position.set(tx,2.28,z+.05);scene.add(fl);
 const L=new THREE.PointLight(0xff8a3a,1.3,9,2);L.position.set(tx,2.3,z+.5);scene.add(L);torches.push({L,fl,ph:Math.random()*9});});
const arch=new THREE.Mesh(new THREE.TorusGeometry(2.9,.26,5,12,Math.PI),stoneMat(6,1,70));arch.position.set(0,2.2,-4.6);scene.add(arch);
add(scene,new THREE.PlaneGeometry(5.8,2.2),new THREE.MeshBasicMaterial({color:0x020102}),0,1.1,-4.7);
scene.add(new THREE.AmbientLight(0x4a3a30,.95));
scene.add(new THREE.HemisphereLight(0x7a6a50,0x1a120c,.45));
const key=new THREE.DirectionalLight(0xffd8a8,.85);key.position.set(-3,4.5,5);scene.add(key);
const rim=new THREE.PointLight(0xffffff,1.6,10,2);rim.position.set(0,2.6,-2.2);scene.add(rim);
const flash=new THREE.PointLight(0xffffff,0,8,2);flash.position.set(0,1.2,1.5);scene.add(flash);
const runeMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,side:THREE.DoubleSide});
const rune1=new THREE.Mesh(new THREE.RingGeometry(1.15,1.3,6),runeMat),rune2=new THREE.Mesh(new THREE.RingGeometry(.7,.76,3),runeMat);
[rune1,rune2].forEach(r=>{r.rotation.x=-Math.PI/2;r.position.y=.02;scene.add(r);});
const rune3=new THREE.Mesh(new THREE.RingGeometry(1.5,1.54,32),runeMat);rune3.rotation.x=-Math.PI/2;rune3.position.y=.02;scene.add(rune3);
const EMB=90,embGeo=new THREE.BufferGeometry(),embPos=new Float32Array(EMB*3),embV=[];
for(let i=0;i<EMB;i++){embPos[i*3]=(Math.random()-.5)*7;embPos[i*3+1]=Math.random()*4;embPos[i*3+2]=(Math.random()-.5)*5-1;embV.push(.1+Math.random()*.25);}
embGeo.setAttribute('position',new THREE.BufferAttribute(embPos,3));
scene.add(new THREE.Points(embGeo,new THREE.PointsMaterial({color:0xff9a50,size:.06,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false})));

/* ============ 영웅 3D 모델 ============ */
function buildHero(h){
 const L=h.look,root=new THREE.Group(),body=new THREE.Group();root.add(body);
 const armor=mat(L.armor,{metalness:.58}),armorDark=mat(L.armor,{metalness:.38}),trim=mat(L.trim,{metalness:.82}),
  cloth=mat(L.cloth),leather=mat(0x221712),skin=mat(0xcfa486),steel=mat(0xc2cad6,{metalness:.92}),
  steelDark=mat(0x525a66,{metalness:.82}),wood=mat(0x563922),bone=mat(0xded2ba),
  glow=(c,i)=>mat(c,{emissive:c,emissiveIntensity:i||1.45});
 armorDark.color.multiplyScalar(.68);
 const P={spins:[],floats:[],extra:{}};
 // 바닥 접지 그림자 + 은은한 속성 오라 링
 const shd=add(root,new THREE.CircleGeometry(.52,14),new THREE.MeshBasicMaterial({color:0x050302,transparent:true,opacity:.42,depthWrite:false}),0,.015,0);
 shd.rotation.x=-Math.PI/2;
 const aRing=add(root,new THREE.RingGeometry(.46,.53,16),new THREE.MeshBasicMaterial({color:ATTR_COL[h.attr],transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false}),0,.022,0);
 aRing.rotation.x=-Math.PI/2;
 if(L.scale)body.scale.set(...L.scale);
 // 다리: 허벅지 · 무릎 보호대 · 정강이 각반 · 판금 부츠
 [-1,1].forEach(s=>{
  add(body,C(.105,.095,.42,7),cloth,s*.165,.62,0);
  add(body,B(.22,.22,.24),armorDark,s*.165,.66,0);
  add(body,B(.18,.15,.22),armor,s*.165,.44,.04);
  add(body,B(.1,.08,.05),trim,s*.165,.44,.155);
  add(body,C(.095,.115,.36,7),armor,s*.165,.24,0);
  add(body,B(.24,.14,.35),armorDark,s*.165,.07,.05);
  add(body,B(.22,.05,.18),trim,s*.165,.14,.14);
 });
 // 상체: 역삼각형 흉갑 · 등판 척추 리브 · 다층 허리띠 & 태싯
 P.torso=new THREE.Group();P.torso.position.y=1.18;body.add(P.torso);
 add(P.torso,B(.54,.36,.32),armorDark,0,-.18,0);
 add(P.torso,B(.68,.46,.4),armor,0,.14,0);
 add(P.torso,B(.54,.38,.09),armor,0,.14,.19);
 add(P.torso,B(.46,.34,.08),armorDark,0,.12,-.2);
 // 등판 금장 척추 라인 & 문장 (전투 뒷모습 디테일)
 add(P.torso,B(.09,.44,.05),trim,0,.12,-.23);
 add(P.torso,B(.42,.07,.06),trim,0,.28,-.22);
 add(P.torso,new THREE.OctahedronGeometry(.075),glow(ATTR_COL[h.attr],1.1),0,.14,-.25);
 // 쇄골 가드 & 목 칼라
 add(P.torso,C(.22,.29,.12,8),trim,0,.38,0);
 add(P.torso,C(.18,.22,.1,8),cloth,0,.43,0);
 // 허리 벨트 · 버클 · 앞/뒤/측면 태싯 스커트
 add(P.torso,B(.68,.12,.42),leather,0,-.34,0);
 add(P.torso,B(.7,.05,.44),trim,0,-.34,0);
 add(P.torso,B(.16,.15,.07),trim,0,-.34,.21);
 add(P.torso,B(.38,.52,.05),cloth,0,-.6,.19);
 add(P.torso,B(.42,.05,.06),trim,0,-.84,.19);
 add(P.torso,B(.42,.48,.05),cloth,0,-.58,-.19);
 add(P.torso,B(.44,.05,.06),trim,0,-.8,-.19);
 [-1,1].forEach(s=>{
  const ts=add(P.torso,B(.14,.32,.34),armor,s*.35,-.46,0);ts.rotation.z=s*.16;
  add(P.torso,B(.15,.04,.36),trim,s*.37,-.6,0).rotation.z=s*.16;
 });
 // 가슴 중앙 속성 보석 브로치
 add(P.torso,new THREE.OctahedronGeometry(.095),trim,0,.14,.245).rotation.y=Math.PI/4;
 add(P.torso,S(.055,6,5),glow(L.eye,1.5),0,.14,.275);
 // 2단 곡면 어깨 견갑 (Pauldrons)
 const ps=L.pauld||1;
 [-1,1].forEach(s=>{
  const pg=new THREE.Group();pg.position.set(s*.43,.31,0);pg.scale.setScalar(ps);P.torso.add(pg);
  add(pg,S(.21,8,6),armor,0,0,0).scale.set(1.1,.85,1.15);
  add(pg,B(.28,.07,.32),trim,s*.04,.12,0).rotation.z=-s*.24;
  add(pg,B(.24,.14,.3),armorDark,s*.08,-.08,0).rotation.z=-s*.32;
  if(h.id==='kain'||h.id==='valen'){
   add(pg,new THREE.ConeGeometry(.055,.24,5),h.id==='valen'?bone:trim,s*.1,.22,0).rotation.z=-s*.45;
  }
  if(h.id==='valen')add(pg,S(.16,7,5),mat(0xc9b898),0,.08,-.04).scale.set(1.1,.65,1.2);
  if(h.id==='gaia'){
   add(pg,new THREE.ConeGeometry(.07,.2,5),mat(0x52a846),s*.08,.18,.04).rotation.z=-s*.5;
   add(pg,new THREE.ConeGeometry(.06,.18,5),mat(0x74c958),s*.12,.14,-.08).rotation.z=-s*.7;
  }
 });
 // 양팔: 상완 · 팔꿈치 가드 · 건틀릿 · 커프 · 장갑
 const mkArm=s=>{
  const a=new THREE.Group();a.position.set(s*.46,.28,0);
  add(a,C(.09,.085,.34,7),cloth,0,-.18,0);
  add(a,S(.1,6,5),armorDark,0,-.34,0);
  add(a,C(.105,.09,.3,7),armor,0,-.48,0);
  add(a,C(.118,.112,.06,7),trim,0,-.37,0);
  add(a,S(.095,7,6),leather,0,-.66,0);
  P.torso.add(a);return a;
 };
 P.armL=mkArm(-1);P.armR=mkArm(1);P.armL.rotation.z=.1;P.armR.rotation.z=-.1;
 // 머리 & 장비 (투구 · 다단 뿔투구 · 아치형 후드 · 다층 헤어 · 왕관 · 마법사 모자)
 P.head=new THREE.Group();P.head.position.y=.64;P.torso.add(P.head);
 add(P.head,C(.09,.1,.14,7),skin,0,-.16,0);
 add(P.head,S(.205,10,8),skin,0,.02,0);
 const ez=(L.head==='helm'||L.head==='horns')?.235:.195;
 [-1,1].forEach(s=>add(P.head,B(.055,.032,.025),glow(L.eye,2.3),s*.075,.03,ez));
 const hairM=mat(L.hair||0x2e201a);
 switch(L.head){
  case'helm':{
   add(P.head,C(.22,.24,.34,8),armor,0,.04,0);
   add(P.head,S(.235,10,8),armor,0,.1,0);
   add(P.head,B(.44,.09,.44),trim,0,.11,0);
   add(P.head,B(.34,.12,.06),mat(0x0c0a0b),0,.03,.21);
   add(P.head,B(.06,.24,.06),trim,0,.04,.23);
   add(P.head,B(.46,.14,.18),armorDark,0,-.08,-.12);
   // 투구 상단 깃털/볏 장식
   const crestM=h.id==='kain'?mat(0xb81c1c):trim;
   add(P.head,B(.06,.22,.42),crestM,0,.3,-.04);
   add(P.head,B(.05,.32,.14),crestM,0,.16,-.26).rotation.x=.32;
   break;
  }
  case'horns':{
   add(P.head,S(.235,10,8),armor,0,.08,0);
   add(P.head,C(.245,.245,.07,10),trim,0,.09,0);
   add(P.head,B(.07,.18,.07),trim,0,.02,.22);
   add(P.head,B(.28,.16,.14),mat(0x4a2c1c),0,-.12,.14);
   [-1,1].forEach(s=>{
    const h1=add(P.head,C(.05,.085,.24,6),bone,s*.24,.18,0);h1.rotation.z=-s*.95;
    const h2=add(P.head,new THREE.ConeGeometry(.055,.3,6),bone,s*.38,.34,.02);h2.rotation.z=-s*.35;
   });
   break;
  }
  case'hood':{
   add(P.head,S(.255,10,8),cloth,0,.04,-.04);
   add(P.head,new THREE.TorusGeometry(.215,.045,6,12),trim,0,.04,.12);
   const tip=add(P.head,new THREE.ConeGeometry(.24,.48,8),cloth,0,.16,-.18);tip.rotation.x=-.72;
   add(P.head,C(.24,.28,.12,8),cloth,0,-.13,0);
   if(h.id==='morgan')add(P.head,B(.28,.13,.1),mat(0x162218),0,-.07,.17);
   break;
  }
  case'hair':case'crown':{
   add(P.head,S(.23,10,8),hairM,0,.05,-.04);
   add(P.head,B(.42,.09,.12),hairM,0,.16,.13);
   [-1,1].forEach(s=>add(P.head,B(.09,.28,.12),hairM,s*.19,-.04,.06));
   if(L.longHair){
    add(P.head,B(.42,.58,.14),hairM,0,-.24,-.15);
    [-1,1].forEach(s=>add(P.head,B(.14,.46,.1),hairM,s*.18,-.26,-.12).rotation.z=s*.12);
   }
   if(L.head==='crown'){
    const cr=add(P.head,new THREE.TorusGeometry(.19,.03,5,10),trim,0,.22,0);cr.rotation.x=Math.PI/2;
    for(let k=0;k<5;k++){const a=(k/5)*Math.PI*2;add(P.head,new THREE.ConeGeometry(.032,.13,4),trim,Math.sin(a)*.18,.29,Math.cos(a)*.18);}
    const f=add(P.head,B(.045,.34,.11),mat(0xc9283c),.18,.3,-.06);f.rotation.z=-.55;
   }
   break;
  }
  case'wizhat':{
   add(P.head,B(.38,.44,.14),mat(0x281a38),0,-.18,-.13);
   add(P.head,C(.44,.44,.045,12),cloth,0,.17,0);
   add(P.head,new THREE.TorusGeometry(.44,.018,5,14),trim,0,.17,0).rotation.x=Math.PI/2;
   add(P.head,C(.24,.24,.07,10),trim,0,.21,0);
   const c1=add(P.head,C(.11,.24,.4,8),cloth,0,.4,0);c1.rotation.z=.12;
   const c2=add(P.head,new THREE.ConeGeometry(.12,.34,8),cloth,-.12,.68,-.04);c2.rotation.z=.65;
   add(P.head,new THREE.OctahedronGeometry(.055),glow(0xe6c2ff,1.9),-.28,.76,-.05);
   break;
  }
 }
 // 세라핀: 이중 회전 황금 후광 + 등 뒤 빛의 깃털 날개 장식
 if(L.halo){
  const hl=add(P.head,new THREE.TorusGeometry(.28,.032,6,18),glow(0xffe080,2.0),0,.52,-.06);hl.rotation.x=Math.PI/2.3;P.spins.push([hl,'y',1.5]);
  const hl2=add(P.head,new THREE.TorusGeometry(.36,.016,5,18),glow(0xfff4c2,1.6),0,.52,-.06);hl2.rotation.x=Math.PI/2.3;P.spins.push([hl2,'y',-1.0]);
  [-1,1].forEach(s=>{
   for(let k=0;k<3;k++){
    const wg=add(P.torso,B(.11,.42-k*.08,.035),glow(0xffeaa8,1.15),s*(.32+k*.14),.22-k*.1,-.27);
    wg.rotation.z=-s*(.45+k*.22);wg.rotation.y=s*.25;
   }
  });
 }
 // 다층 망토 (어깨 케이프 칼라 + 중앙 + 좌우 주름 패널 + 하단 금실 테두리)
 if(L.cape){
  const capeM=mat(L.cape,{side:THREE.DoubleSide});
  P.cape=new THREE.Group();P.cape.position.set(0,.36,-.2);P.torso.add(P.cape);
  add(P.cape,B(.78,.14,.16),capeM,0,.02,.03);
  add(P.cape,B(.8,.04,.18),trim,0,.08,.03);
  add(P.cape,B(.58,1.18,.04),capeM,0,-.58,-.03);
  add(P.cape,B(.62,.06,.05),trim,0,-1.15,-.03);
  add(P.cape,B(.08,.72,.05),trim,0,-.52,-.05);
  [-1,1].forEach(s=>{
   const fl=add(P.cape,B(.24,1.12,.04),capeM,s*.34,-.56,-.01);fl.rotation.y=-s*.28;fl.rotation.z=s*.08;
  });
 }
 // 영웅별 등 장식 (모르간 독약 벨트, 엘라라 부유 점성술 룬)
 if(h.id==='morgan'){
  [-.18,0,.18].forEach(vx=>{
   add(P.torso,C(.045,.045,.15,6),glow(0x6cff50,1.4),vx,-.3,-.25);
   add(P.torso,C(.03,.03,.04,6),wood,vx,-.21,-.25);
  });
 }
 if(h.id==='elara'){
  const br=new THREE.Group();br.position.set(0,.28,-.33);P.torso.add(br);
  add(br,new THREE.TorusGeometry(.38,.018,5,16),glow(0xc592ff,1.6),0,0,0);
  for(let k=0;k<4;k++){const a=k*Math.PI/2;add(br,new THREE.OctahedronGeometry(.045),glow(0xf0d8ff,1.8),Math.cos(a)*.38,Math.sin(a)*.38,0);}
  P.spins.push([br,'z',1.3]);
 }
 const hold=(arm,w,tilt)=>{w.position.set(0,-.65,0);w.rotation.x=-arm.rotation.x+(tilt||0);arm.add(w);};
 const W={
  greatsword(){P.armR.rotation.x=-.5;P.armL.rotation.x=-.2;const w=new THREE.Group();
   add(w,B(.18,1.66,.045),steel,0,1.0,0);
   add(w,B(.06,1.42,.058),steelDark,0,.94,0);
   add(w,B(.028,1.22,.065),glow(0xff3a2a,1.4),0,.96,0);
   add(w,new THREE.ConeGeometry(.13,.28,4),steel,0,1.96,0).rotation.y=Math.PI/4;
   add(w,B(.62,.1,.11),trim,0,.16,0);
   [-1,1].forEach(s=>add(w,new THREE.ConeGeometry(.05,.2,4),trim,s*.34,.22,0).rotation.z=-s*.7);
   add(w,new THREE.OctahedronGeometry(.08),glow(0xff3a2a,1.5),0,.16,.07);
   add(w,C(.042,.042,.44,7),leather,0,-.06,0);
   add(w,S(.08,7,5),trim,0,-.3,0);
   hold(P.armR,w,.1);P.extra.w=w;},
  axe(){P.armR.rotation.x=-.55;P.armL.rotation.x=-.45;const w=new THREE.Group();
   add(w,C(.045,.05,1.68,7),wood,0,.5,0);
   add(w,C(.06,.06,.22,7),leather,0,-.12,0);
   add(w,S(.08,6,5),trim,0,-.34,0);
   add(w,B(.18,.48,.15),trim,0,1.1,0);
   [-1,1].forEach(s=>{
    const b1=add(w,B(.46,.46,.055),steel,s*.28,1.1,0);b1.rotation.z=s*.14;
    const b2=add(w,B(.1,.54,.04),glow(0xff8e2a,1.1),s*.5,1.1,0);b2.rotation.z=s*.14;
   });
   add(w,new THREE.ConeGeometry(.07,.28,5),steel,0,1.46,0);
   hold(P.armR,w,.1);P.extra.w=w;},
  staff(){P.armR.rotation.x=-.4;const w=new THREE.Group();
   const col=h.id==='seraphin'?0xffe9a0:0x9aff70;
   add(w,C(.04,.055,1.96,7),h.id==='seraphin'?trim:wood,0,.62,0);
   add(w,C(.07,.07,.1,7),trim,0,1.38,0);
   const r=add(w,new THREE.TorusGeometry(.22,.032,6,14),trim,0,1.68,0);
   const r2=add(w,new THREE.TorusGeometry(.3,.016,5,14),glow(col,1.5),0,1.68,0);
   const o=add(w,new THREE.OctahedronGeometry(.13),glow(col,2.1),0,1.68,0);
   const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:col,transparent:true,opacity:.65,blending:THREE.AdditiveBlending,depthWrite:false}));
   gl.position.set(0,1.68,0);gl.scale.set(.75,.75,1);w.add(gl);
   const pl=new THREE.PointLight(col,1.0,4.5);pl.position.set(0,1.68,.12);w.add(pl);
   P.spins.push([r,'z',1.3],[r2,'y',-1.6]);P.floats.push([o,1.68,.045,2.2]);hold(P.armR,w,0);P.extra.w=w;},
  dagger(){P.armR.rotation.x=-.6;P.armL.rotation.x=-.75;const w=new THREE.Group();
   add(w,B(.08,.54,.025),steel,0,.36,0);add(w,B(.03,.46,.035),glow(0x6cff50,1.6),0,.38,0);
   add(w,new THREE.ConeGeometry(.048,.18,4),steel,0,.72,0).rotation.y=Math.PI/4;
   add(w,B(.26,.05,.07),trim,0,.08,0);add(w,C(.032,.032,.2,6),leather,0,-.05,0);
   hold(P.armR,w,.5);P.extra.w=w;
   const f=new THREE.Group();add(f,S(.12,8,6),glow(0x6cff50,1.6),0,.12,0);
   add(f,C(.04,.04,.12,6),mat(0xd8f5dc),0,.26,0);add(f,C(.05,.05,.04,6),wood,0,.34,0);
   const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0x6cff50,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));
   gl.position.set(0,.12,0);gl.scale.set(.52,.52,1);f.add(gl);
   hold(P.armL,f,.8);P.extra.l=f;P.floats.push([f,-.65,.02,2.5]);},
  swordshield(){P.armR.rotation.x=-.5;P.armL.rotation.x=-.3;const w=new THREE.Group();
   add(w,B(.12,1.12,.035),steel,0,.68,0);add(w,B(.035,.95,.045),steelDark,0,.64,0);
   add(w,new THREE.ConeGeometry(.065,.18,4),steel,0,1.33,0).rotation.y=Math.PI/4;
   add(w,B(.46,.08,.09),trim,0,.12,0);add(w,C(.038,.038,.32,6),leather,0,-.06,0);add(w,S(.065,6,5),trim,0,-.23,0);
   hold(P.armR,w,.2);P.extra.w=w;
   const sh=new THREE.Group();sh.position.set(-.12,-.36,.18);P.armL.add(sh);
   const d=add(sh,C(.48,.48,.08,6),armor,0,0,0);d.rotation.x=Math.PI/2;
   const rg=add(sh,C(.53,.53,.06,6),trim,0,0,-.015);rg.rotation.x=Math.PI/2;
   add(sh,B(.12,.68,.03),trim,0,0,.055);add(sh,B(.44,.12,.03),trim,0,.08,.055);
   add(sh,new THREE.OctahedronGeometry(.11),glow(0x8fd0ff,1.5),0,.08,.085);
   sh.rotation.y=.2;P.extra.sh=sh;},
  bow(){P.armL.rotation.x=-.8;P.armR.rotation.x=-.2;const g=new THREE.Group();
   const arc=add(g,new THREE.TorusGeometry(.7,.035,6,16,Math.PI),wood,0,0,0);arc.rotation.z=-Math.PI/2;
   [-1,1].forEach(s=>add(g,C(.04,.025,.16,6),trim,.06,s*.72,0).rotation.z=s*.45);
   add(g,C(.045,.045,.22,6),leather,.7,0,0);
   add(g,B(.014,1.4,.014),mat(0xebe5d5),0,0,0);
   // 활에 걸린 바람 화살
   add(g,C(.014,.014,.92,5),wood,.34,0,0).rotation.z=Math.PI/2;
   add(g,new THREE.ConeGeometry(.035,.12,4),glow(0xbfffe0,1.6),.82,0,0).rotation.z=-Math.PI/2;
   g.rotation.y=-Math.PI/2;
   const h2=new THREE.Group();h2.add(g);hold(P.armL,h2,0);P.extra.bow=h2;
   // 등 화살통 & 깃털 화살 5발
   const q=new THREE.Group();q.position.set(.18,.12,-.28);q.rotation.z=.34;P.torso.add(q);
   add(q,C(.1,.085,.66,8),leather,0,0,0);add(q,C(.115,.115,.08,8),trim,0,.3,0);
   for(let i=-2;i<=2;i++){
    add(q,C(.012,.012,.22,5),wood,i*.026,.42,(i%2)*.024);
    add(q,B(.04,.09,.01),mat(0xbfffe0),i*.026,.51,(i%2)*.024);
   }},
  orb(){P.armL.rotation.x=-.95;P.armR.rotation.x=-.45;const og=new THREE.Group();
   const o=add(og,new THREE.OctahedronGeometry(.15),glow(0xc896ff,2.1),0,.42,0);
   const r1=add(og,new THREE.TorusGeometry(.25,.022,5,16),trim,0,.42,0),r2=add(og,new THREE.TorusGeometry(.33,.018,5,16),glow(0xb78cff,1.7),0,.42,0);
   const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xc896ff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));
   gl.position.set(0,.42,0);gl.scale.set(.8,.8,1);og.add(gl);
   const pl=new THREE.PointLight(0xb78cff,1.2,4.5);pl.position.set(0,.42,.1);og.add(pl);
   P.spins.push([o,'y',2.0],[r1,'x',2.2],[r2,'y',1.6]);P.floats.push([o,.42,.05,2.4]);hold(P.armL,og,.2);
   const w=new THREE.Group();add(w,C(.024,.03,.88,6),wood,0,.34,0);add(w,new THREE.TorusGeometry(.09,.016,5,10),trim,0,.82,0);
   add(w,new THREE.OctahedronGeometry(.075),glow(0xe0b8ff,1.9),0,.82,0);hold(P.armR,w,.2);P.extra.w=w;},
  rapier(){P.armR.rotation.x=-.55;P.armL.rotation.x=-.5;const w=new THREE.Group();
   add(w,B(.04,1.42,.015),steel,0,.88,0);add(w,new THREE.TorusGeometry(.14,.02,5,10),trim,0,.16,0);
   add(w,S(.14,8,6),trim,0,.16,0).scale.set(1,.58,1);add(w,C(.032,.032,.3,6),leather,0,-.04,0);add(w,S(.058,6,5),trim,0,-.22,0);
   hold(P.armR,w,.45);P.extra.w=w;
   const lt=new THREE.Group();add(lt,S(.22,10,8),mat(0xb9712e),0,.22,0).scale.set(1,1.18,.52);
   add(lt,new THREE.TorusGeometry(.12,.015,5,10),trim,0,.22,.11);add(lt,S(.06,6,5),mat(0x180e08),0,.22,.11);
   add(lt,B(.075,.58,.045),wood,0,.72,0);add(lt,B(.16,.14,.05),trim,0,1.04,0);
   lt.rotation.z=.4;hold(P.armL,lt,.5);P.extra.lute=lt;}
 };
 W[L.weapon]();
 if(h.id==='kain'){
  const scarlet=mat(0xd12b2b,{emissive:0x5a0a0a,emissiveIntensity:.5});
  add(P.torso,B(.09,.38,.05),scarlet,0,.08,.23);
 }
 [P.armL,P.armR].forEach(a=>{a.userData.bx=a.rotation.x;a.userData.bz=a.rotation.z;});
 root.userData={P,body,idle:h.idle||{}};
 return root;
}
function animateHero(root,t){
 const {P,body,idle:I}=root.userData,s=I.speed||1,b=Math.sin(t*1.6*s);
 P.torso.scale.set(1+b*.012,1+b*.02,1+b*.012);
 body.position.y=(I.hover||0)+Math.sin(t*1.3*s)*(I.bob||.01);
 body.rotation.z=Math.sin(t*.9*s)*(I.sway||0);
 P.head.rotation.y=Math.sin(t*.7*s)*(I.look||.15);P.head.rotation.x=Math.sin(t*1.1*s)*.03;
 const am=I.arm||.04;
 P.armL.rotation.x=P.armL.userData.bx+Math.sin(t*1.6*s+1)*am;P.armR.rotation.x=P.armR.userData.bx+Math.sin(t*1.6*s)*am;
 if(P.cape)P.cape.rotation.x=.06+Math.sin(t*2.2*(I.cape||1))*.05;
 P.spins.forEach(([o,a,sp])=>o.rotation[a]=t*sp);
 P.floats.forEach(([o,y,a,sp])=>o.position.y=y+Math.sin(t*sp)*a);
 I.fn&&I.fn(P,t);
}
function disposeModel(m){m.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose&&o.material.dispose();});}
const holder=new THREE.Group();scene.add(holder);
let model=null,spawnT=0,userRot=0,dragging=false,lastX=0,idleAmp=.4;
function showModel(h){
 if(model){holder.remove(model);disposeModel(model);}
 model=buildHero(h);holder.add(model);spawnT=.0001;holder.scale.setScalar(.01);
 const col=ATTR_COL[h.attr];runeMat.color.setHex(col);rim.color.setHex(col);flash.color.setHex(col);flash.intensity=4;
}
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;renderer.domElement.style.cursor='grabbing';});
addEventListener('pointerup',()=>{dragging=false;renderer.domElement.style.cursor='grab';});
addEventListener('pointermove',e=>{if(!dragging)return;userRot+=(e.clientX-lastX)*.012/Math.max(.5,SCALE);lastX=e.clientX;});
/* ============ 원정대 고용 3D 탁자 ============ */
const recruitView=$('#recruit3d');
const recruitR=new THREE.WebGLRenderer({antialias:false});recruitR.setClearColor(0x100a06);recruitView.appendChild(recruitR.domElement);
const recruitScene=new THREE.Scene(),recruitCam=new THREE.PerspectiveCamera(35,1,.1,40);recruitScene.fog=new THREE.FogExp2(0x110905,.038);
recruitCam.position.set(0,4.8,8.8);recruitCam.lookAt(0,1.45,0);
recruitScene.add(new THREE.AmbientLight(0x6a4a34,1.15));recruitScene.add(new THREE.HemisphereLight(0xc29864,0x160b06,.7));
const recruitKey=new THREE.DirectionalLight(0xffd8a2,1.3);recruitKey.position.set(-3,7.5,5.5);recruitScene.add(recruitKey);
const recruitRim=new THREE.PointLight(0xff923c,2.0,14,2);recruitRim.position.set(0,3.8,2.2);recruitScene.add(recruitRim);
function altarWoodTex(){
 const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');
 x.fillStyle='#4a2713';x.fillRect(0,0,128,128);
 for(let i=0;i<128;i+=2){const v=Math.sin(i*.28)*12+(Math.random()*10-5);x.fillStyle=`rgb(${74+v|0},${39+v*.6|0},${19+v*.4|0})`;x.fillRect(0,i,128,2);}
 x.fillStyle='rgba(20,9,4,.58)';[0,32,64,96].forEach(p=>x.fillRect(p,0,2,128));
 x.strokeStyle='rgba(218,168,82,.2)';x.lineWidth=2;x.strokeRect(4,4,120,120);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,1);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;return t;
}
function parchmentSheetTex(){
 const c=document.createElement('canvas');c.width=192;c.height=240;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,0,240);g.addColorStop(0,'#e8cb8e');g.addColorStop(.5,'#f1dca6');g.addColorStop(1,'#d9b571');x.fillStyle=g;x.fillRect(0,0,192,240);
 const vg=x.createRadialGradient(96,120,38,96,120,145);vg.addColorStop(0,'rgba(255,244,210,0)');vg.addColorStop(1,'rgba(92,52,18,.48)');x.fillStyle=vg;x.fillRect(0,0,192,240);
 for(let k=0;k<480;k++){const a=Math.random()*.11;x.fillStyle=k%2?`rgba(86,48,16,${a})`:`rgba(255,246,220,${a})`;x.fillRect(Math.random()*192|0,Math.random()*240|0,2,2);}
 x.strokeStyle='#7f5122';x.lineWidth=4;x.strokeRect(9,9,174,222);
 x.strokeStyle='#c89342';x.lineWidth=1.5;x.strokeRect(15,15,162,210);
 [[16,16],[176,16],[16,224],[176,224]].forEach(([px,py])=>{x.fillStyle='#9b6528';x.fillRect(px-5,py-5,10,10);x.fillStyle='#f4d58d';x.fillRect(px-2,py-2,4,4);});
 x.strokeStyle='rgba(125,78,32,.42)';x.lineWidth=1.2;for(let yy=32;yy<212;yy+=14){x.beginPath();x.moveTo(24,yy);x.lineTo(168,yy);x.stroke();}
 const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;return t;
}
const PARCHMENT_TEX=parchmentSheetTex();
const recruitFloor=new THREE.Mesh(new THREE.PlaneGeometry(18,18),stoneMat(5,5,34));recruitFloor.rotation.x=-Math.PI/2;recruitFloor.position.y=-.35;recruitScene.add(recruitFloor);
add(recruitScene,B(18,7,.26),stoneMat(5,4,26,'r'),0,2.95,-3.85);
const archStoneM=stoneMat(2,2,42),goldTrimM=mat(0xc8923e,{metalness:.75}),bronzeM=mat(0x6e4722,{metalness:.62}),clothRedM=mat(0x6b1818),clothDarkM=mat(0x471012);
add(recruitScene,B(16.6,.22,.28),archStoneM,0,.55,-3.56);add(recruitScene,B(16.6,.28,.32),archStoneM,0,4.95,-3.52);
add(recruitScene,B(16.2,.09,.18),goldTrimM,0,.72,-3.42);add(recruitScene,B(16.2,.09,.18),goldTrimM,0,4.76,-3.42);
[-6.3,-2.1,2.1,6.3].forEach(px=>{
 add(recruitScene,B(.68,4.6,.54),archStoneM,px,2.75,-3.55);
 add(recruitScene,B(.86,.26,.68),archStoneM,px,.62,-3.5);
 add(recruitScene,B(.86,.28,.68),archStoneM,px,4.82,-3.5);
 add(recruitScene,B(.74,.08,.6),goldTrimM,px,4.62,-3.46);
 add(recruitScene,B(.74,.08,.6),goldTrimM,px,.82,-3.46);
});
[-4.2,0,4.2].forEach(ax=>{
 add(recruitScene,B(3.2,3.4,.12),mat(0x160d09),ax,2.55,-3.64);
 const ar=add(recruitScene,new THREE.TorusGeometry(1.58,.16,6,14,Math.PI),archStoneM,ax,3.15,-3.48);ar.scale.y=.92;
 const arG=add(recruitScene,new THREE.TorusGeometry(1.42,.045,5,14,Math.PI),goldTrimM,ax,3.15,-3.38);arG.scale.y=.92;
 add(recruitScene,B(1.1,2.35,.05),clothDarkM,ax,2.8,-3.56);
 add(recruitScene,B(.92,2.15,.06),clothRedM,ax,2.84,-3.54);
 add(recruitScene,B(.96,.08,.08),goldTrimM,ax,1.76,-3.52);
 add(recruitScene,B(.16,.16,.08),goldTrimM,ax,3.45,-3.51).rotation.z=Math.PI/4;
});
const table=new THREE.Group();recruitScene.add(table);
add(table,B(9.8,.32,4.35),stoneMat(4,2,32,'r'),0,-.24,0);
add(table,B(9.35,.46,3.96),stoneMat(3,2,42,'r'),0,.08,0);
add(table,B(9.65,.18,4.22),mat(0x301b0f),0,.33,0);
const woodTopMat=new THREE.MeshPhongMaterial({map:altarWoodTex(),shininess:14,specular:0x362210});
add(table,B(9.12,.14,3.68),woodTopMat,0,.43,0);
add(table,B(9.72,.13,.2),goldTrimM,0,.42,1.98);add(table,B(9.72,.13,.2),goldTrimM,0,.42,-1.98);
add(table,B(.2,.13,4.16),goldTrimM,-4.76,.42,0);add(table,B(.2,.13,4.16),goldTrimM,4.76,.42,0);
add(table,B(9.35,.06,.07),bronzeM,0,.22,2.0);add(table,B(9.35,.06,.07),bronzeM,0,-.05,2.0);
[-4.55,4.55].forEach(x=>[-1.84,1.84].forEach(z=>{
 add(table,B(.42,.17,.42),goldTrimM,x,.44,z);
 add(table,S(.09,6,5),goldTrimM,x,.55,z);
}));
[-2.4,0,2.4].forEach((rx,idx)=>{
 add(table,B(1.62,.025,3.72),clothRedM,rx,.508,0);
 add(table,B(1.74,.02,3.72),goldTrimM,rx,.503,0);
 add(table,B(1.62,.78,.04),clothRedM,rx,.12,2.02);
 add(table,B(1.74,.74,.035),goldTrimM,rx,.14,2.01);
 add(table,B(1.72,.08,.06),goldTrimM,rx,-.26,2.03);
 const rg=new THREE.Mesh(new THREE.RingGeometry(.46,.55,16),new THREE.MeshBasicMaterial({color:[0xe0493c,0x52c26e,0x4aa8ec][idx],transparent:true,opacity:.55,side:THREE.DoubleSide}));
 rg.rotation.x=-Math.PI/2;rg.position.set(rx,.525,.35);table.add(rg);
 const rg2=new THREE.Mesh(new THREE.RingGeometry(.28,.33,6),new THREE.MeshBasicMaterial({color:0xffdd88,transparent:true,opacity:.6,side:THREE.DoubleSide}));
 rg2.rotation.x=-Math.PI/2;rg2.position.set(rx,.527,.35);table.add(rg2);
});
// 제단 위 서약 소품: 왼쪽 잉크병·깃펜·밀랍 도장, 오른쪽 펼쳐진 서약서·금화
const propL=new THREE.Group();propL.position.set(-3.72,.51,1.15);table.add(propL);
add(propL,C(.12,.15,.22,8),mat(0x1b2029,{metalness:.6}),0,.11,0);add(propL,C(.07,.08,.08,8),goldTrimM,0,.24,0);
const quill=add(propL,B(.03,.48,.07),mat(0xefe5cc),.08,.36,-.02);quill.rotation.z=-.38;quill.rotation.y=.4;
add(propL,C(.1,.1,.04,8),mat(0x9b1818),-.32,.02,.22);add(propL,C(.04,.06,.18,8),mat(0x4b2410),-.32,.11,.22);
const propR=new THREE.Group();propR.position.set(3.68,.51,1.12);propR.rotation.y=-.24;table.add(propR);
add(propR,B(.86,.08,.62),mat(0x3a1c12),0,.04,0);add(propR,B(.38,.06,.54),mat(0xe6d2a2),-.2,.07,0).rotation.z=.05;add(propR,B(.38,.06,.54),mat(0xebd8ab),.2,.07,0).rotation.z=-.05;
add(propR,B(.05,.07,.54),mat(0x8e1e1e),0,.075,0);
[-.55,-.42,-.48].forEach((cx,ci)=>add(propR,C(.07,.07,.03,8),goldTrimM,cx,.015+ci*.01,.28+(ci%2)*.1));
const recruitFlames=[];[-4.28,4.28].forEach(x=>{
 const g=new THREE.Group();g.position.set(x,.5,-.12);table.add(g);
 add(g,C(.22,.32,.14,8),goldTrimM,0,.07,0);add(g,C(.08,.12,.48,8),bronzeM,0,.36,0);add(g,C(.34,.14,.1,8),goldTrimM,0,.6,0);
 [[-.16,.24,.06],[0,.34,0],[.16,.21,-.05]].forEach(([cx,ch,cz],ci)=>{
  add(g,C(.055,.065,ch,7),mat(0xe9dcc0),cx,.65+ch/2,cz);
  const f=add(g,new THREE.ConeGeometry(.075,.24,6),new THREE.MeshBasicMaterial({color:0xff9c38}),cx,.76+ch,cz);
  const fIn=add(g,new THREE.ConeGeometry(.04,.14,5),new THREE.MeshBasicMaterial({color:0xfff1a8}),cx,.74+ch,cz);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xff9e3c,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));
  gl.position.set(cx,.78+ch,cz);gl.scale.set(.75,.75,1);g.add(gl);
  if(ci===1){const l=new THREE.PointLight(0xff8c36,1.35,5.5,2);l.position.set(0,1.15,.22);g.add(l);recruitFlames.push({f,fIn,gl,l,phase:x+ci});}
  else recruitFlames.push({f,fIn,gl,l:null,phase:x+ci*1.9});
 });
});
[-3.85,3.85].forEach(x=>{
 [-1.38,1.38].forEach(z=>{
  add(table,B(.58,2.9,.58),stoneMat(1,2,32,'r'),x,-1.55,z);
  add(table,B(.72,.22,.72),goldTrimM,x,-.45,z);
 });
});
const rEmbN=42,rEmbGeo=new THREE.BufferGeometry(),rEmbPos=new Float32Array(rEmbN*3),rEmbV=[];
for(let i=0;i<rEmbN;i++){rEmbPos[i*3]=(Math.random()-.5)*11;rEmbPos[i*3+1]=.4+Math.random()*4.2;rEmbPos[i*3+2]=(Math.random()-.5)*4.2-.8;rEmbV.push(.12+Math.random()*.24);}
rEmbGeo.setAttribute('position',new THREE.BufferAttribute(rEmbPos,3));
recruitScene.add(new THREE.Points(rEmbGeo,new THREE.PointsMaterial({map:GLOW,size:.2,color:0xffb85c,transparent:true,opacity:.65,blending:THREE.AdditiveBlending,depthWrite:false})));
table.scale.setScalar(1.25);
	const recruitScrolls=[],recruitRay=new THREE.Raycaster(),recruitNdc=new THREE.Vector2();let recruitWobbleUntil=0;
		function drawScrollLabelCanvas(text,color,sub='',accent='#d3a45f'){
		 const t1=localizeText(text),t2=sub?localizeText(sub):'';
		 const c=document.createElement('canvas');c.width=384;c.height=t2?96:64;const x=c.getContext('2d'),h=c.height;
		 const bg=x.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#2c180b');bg.addColorStop(.5,'#170b05');bg.addColorStop(1,'#29150a');
		 x.fillStyle=bg;x.beginPath();x.moveTo(16,4);x.lineTo(368,4);x.lineTo(380,h/2);x.lineTo(368,h-4);x.lineTo(16,h-4);x.lineTo(4,h/2);x.closePath();x.fill();
		 x.strokeStyle='#e4b862';x.lineWidth=3.5;x.stroke();
		 x.strokeStyle='rgba(255,235,175,.35)';x.lineWidth=1.2;x.strokeRect(22,9,340,h-18);
		 x.fillStyle=accent;x.beginPath();x.arc(28,h/2,5.5,0,Math.PI*2);x.arc(356,h/2,5.5,0,Math.PI*2);x.fill();
		 x.textAlign='center';x.textBaseline='middle';
		 x.font='800 34px sans-serif';x.lineWidth=4;x.strokeStyle='#0a0503';x.strokeText(t1,192,t2?34:h/2+1,316);
		 x.fillStyle=color;x.fillText(t1,192,t2?34:h/2+1,316);
		 if(t2){x.font='700 20px sans-serif';x.lineWidth=3;x.strokeStyle='#0a0503';x.strokeText(t2,192,69,324);x.fillStyle='#eed8a8';x.fillText(t2,192,69,324);}
		 const tex=new THREE.CanvasTexture(c);tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;return tex;
		}
		function scrollLabel(text,color,sub='',accent='#d3a45f'){
		 const tex=drawScrollLabelCanvas(text,color,sub,accent);
		 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
		 s.userData.labelSpec={text,color,sub,accent};s.renderOrder=6;s.scale.set(1.88,sub?.48:.32,1);return s;
		}
		function refreshRecruitScrollLabels(){
		 recruitScrolls.forEach(s=>{
		  [s.label,s.heroLabel].forEach(sp=>{
		   const spec=sp?.userData?.labelSpec;if(!spec)return;
		   const oldMap=sp.material.map;
		   sp.material.map=drawScrollLabelCanvas(spec.text,spec.color,spec.sub,spec.accent);
		   sp.material.needsUpdate=true;
		   if(oldMap)oldMap.dispose();
		  });
		 });
		}
	function heroPortrait(h){
	 const c=document.createElement('canvas');c.width=256;c.height=320;const x=c.getContext('2d');
	 const hex=(v,fb=0x2a1a12)=>'#'+(v??fb).toString(16).padStart(6,'0');
	 const col=hex(ATTR_COL[h.attr],0xd3a45f),armor=hex(h.look.armor,0x4a443c),trim=hex(h.look.trim,0xc89b44),cloth=hex(h.look.cloth,0x2a1d15),cape=hex(h.look.cape,h.look.cloth??0x2a1d15),eye=hex(h.look.eye,0xffd878),hair=h.look.hair?hex(h.look.hair):'#2b1a14';
	 const shade=(hx,f)=>{const n=parseInt(hx.slice(1),16),r=Math.min(255,Math.max(0,((n>>16)&255)*f|0)),g=Math.min(255,Math.max(0,((n>>8)&255)*f|0)),b=Math.min(255,Math.max(0,(n&255)*f|0));return `rgb(${r},${g},${b})`;};
	 // 1) 배경 & 속성 오라 + 비네트
	 const bg=x.createLinearGradient(0,12,0,308);bg.addColorStop(0,'#140d0a');bg.addColorStop(.52,shade(col,.34));bg.addColorStop(1,'#0b0705');
	 x.fillStyle=bg;x.fillRect(10,10,236,300);
	 const aura=x.createRadialGradient(128,120,14,128,128,122);aura.addColorStop(0,shade(col,1.15));aura.addColorStop(.45,'rgba(255,220,145,.22)');aura.addColorStop(1,'rgba(0,0,0,0)');
	 x.globalAlpha=.58;x.fillStyle=aura;x.fillRect(10,10,236,300);x.globalAlpha=1;
	 // 캐릭터별 배경 디테일
	 if(h.id==='seraphin'){
	  x.strokeStyle='rgba(255,232,140,.42)';x.lineWidth=3;
	  for(let a=0;a<12;a++){const r=a*Math.PI/6;x.beginPath();x.moveTo(128+Math.cos(r)*48,116+Math.sin(r)*48);x.lineTo(128+Math.cos(r)*112,116+Math.sin(r)*112);x.stroke();}
	  x.strokeStyle='#ffe792';x.lineWidth=6;x.beginPath();x.arc(128,116,58,0,Math.PI*2);x.stroke();
	  x.strokeStyle='#fff8d2';x.lineWidth=2;x.beginPath();x.arc(128,116,58,0,Math.PI*2);x.stroke();
	 }else if(h.id==='elara'){
	  x.fillStyle='rgba(235,205,255,.9)';[[42,46,2.3],[204,54,2.6],[60,84,1.8],[195,96,2.0],[44,142,2.2],[214,136,1.9],[170,38,2.1]].forEach(([sx,sy,sr])=>{x.beginPath();x.arc(sx,sy,sr,0,Math.PI*2);x.fill();});
	  x.strokeStyle='rgba(205,160,255,.35)';x.lineWidth=1.8;x.beginPath();x.ellipse(128,118,88,34,-.3,0,Math.PI*2);x.stroke();
	 }else if(h.id==='morgan'){
	  for(let k=0;k<7;k++){x.fillStyle='rgba(110,235,85,.22)';x.beginPath();x.arc(44+k*28,225-Math.sin(k)*36,16+(k%3)*7,0,Math.PI*2);x.fill();}
	 }else if(h.id==='valen'||h.id==='kain'){
	  for(let k=0;k<16;k++){x.fillStyle=k%2?'rgba(255,130,50,.72)':'rgba(255,215,120,.75)';x.fillRect(26+((k*43)%200),32+((k*61)%220),3,3);}
	 }else if(h.id==='zephyr'){
	  x.strokeStyle='rgba(170,255,220,.38)';x.lineWidth=2.5;for(let k=0;k<4;k++){x.beginPath();x.moveTo(22,74+k*36);x.quadraticCurveTo(128,48+k*34,234,82+k*30);x.stroke();}
	 }else if(h.id==='gaia'){
	  x.strokeStyle='rgba(138,218,98,.42)';x.lineWidth=3.5;x.beginPath();x.moveTo(22,292);x.bezierCurveTo(30,200,56,164,34,64);x.moveTo(234,292);x.bezierCurveTo(226,200,200,164,222,64);x.stroke();
	  [[34,110],[48,176],[220,118],[208,184]].forEach(([lx,ly])=>{x.fillStyle='#6fc95c';x.beginPath();x.ellipse(lx,ly,9,4.5,.5,0,Math.PI*2);x.fill();});
	 }else if(h.id==='lucian'){
	  for(let k=0;k<12;k++){x.fillStyle='rgba(255,226,130,.65)';x.beginPath();x.arc(32+((k*53)%192),44+((k*47)%180),2.4,0,Math.PI*2);x.fill();}
	 }
	 // 2) 뒤쪽 무기 실루엣
	 x.save();
	 if(h.look.weapon==='greatsword'){
	  x.translate(186,120);x.rotate(.4);x.fillStyle='#d2d9e2';x.fillRect(-10,-96,20,148);x.fillStyle='#788290';x.fillRect(0,-96,10,148);x.strokeStyle='#242830';x.lineWidth=2;x.strokeRect(-10,-96,20,148);x.fillStyle=trim;x.fillRect(-26,48,52,12);x.fillStyle='#2a150e';x.fillRect(-6,60,12,34);
	 }else if(h.look.weapon==='axe'){
	  x.translate(190,126);x.rotate(.34);x.fillStyle='#5c381f';x.fillRect(-6,-92,12,184);x.fillStyle='#cfd7df';x.beginPath();x.moveTo(-4,-74);x.quadraticCurveTo(-50,-54,-44,-18);x.lineTo(-4,-32);x.moveTo(4,-74);x.quadraticCurveTo(50,-54,44,-18);x.lineTo(4,-32);x.fill();x.strokeStyle='#383e46';x.lineWidth=2.5;x.stroke();
	 }else if(h.look.weapon==='staff'){
	  x.translate(196,148);x.rotate(.18);x.fillStyle=h.id==='seraphin'?'#ddb658':'#5c3a20';x.fillRect(-5,-110,10,220);x.fillStyle=eye;x.beginPath();x.arc(0,-106,15,0,Math.PI*2);x.fill();x.strokeStyle='#ffe7a0';x.lineWidth=3.5;x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(-4,-111,4.5,0,Math.PI*2);x.fill();
	 }else if(h.look.weapon==='bow'){
	  x.translate(188,150);x.rotate(.22);x.strokeStyle='#a5743e';x.lineWidth=7;x.beginPath();x.arc(-18,0,98,-1.1,1.1);x.stroke();x.strokeStyle='#efe5cf';x.lineWidth=1.8;x.beginPath();x.moveTo(26,-86);x.lineTo(26,86);x.stroke();
	 }else if(h.look.weapon==='orb'){
	  const og=x.createRadialGradient(198,136,4,198,136,28);og.addColorStop(0,'#fff');og.addColorStop(.42,eye);og.addColorStop(1,'rgba(120,60,220,0)');x.fillStyle=og;x.beginPath();x.arc(198,136,28,0,Math.PI*2);x.fill();
	  x.strokeStyle='rgba(255,230,255,.7)';x.lineWidth=2;x.beginPath();x.ellipse(198,136,24,9,-.5,0,Math.PI*2);x.stroke();
	 }else if(h.look.weapon==='rapier'){
	  x.translate(198,156);x.rotate(.25);x.fillStyle='#c48440';x.beginPath();x.ellipse(0,-30,23,31,0,0,Math.PI*2);x.fill();x.strokeStyle='#5a3014';x.lineWidth=2;x.stroke();x.fillStyle='#4a2410';x.beginPath();x.arc(0,-30,7,0,Math.PI*2);x.fill();x.fillStyle='#dfa458';x.fillRect(-5,-92,10,48);
	 }else if(h.look.weapon==='dagger'){
	  x.translate(196,170);x.rotate(.3);x.fillStyle='#96a8a0';x.beginPath();x.moveTo(0,-68);x.lineTo(13,-14);x.lineTo(-13,-14);x.closePath();x.fill();x.fillStyle='#6cff4a';x.fillRect(-3,-54,6,28);x.fillStyle=trim;x.fillRect(-16,-14,32,7);
	 }
	 x.restore();
	 // 3) 망토 · 어깨 · 갑옷 흉상 (진한 외곽선 & 입체 셰이딩)
	 x.fillStyle=shade(cape,.68);x.beginPath();x.moveTo(18,308);x.quadraticCurveTo(26,196,128,176);x.quadraticCurveTo(230,196,238,308);x.closePath();x.fill();
	 x.fillStyle=cape;x.beginPath();x.moveTo(30,308);x.quadraticCurveTo(40,202,128,184);x.quadraticCurveTo(216,202,226,308);x.closePath();x.fill();
	 [66,190].forEach((px,si)=>{
	  const pg=x.createLinearGradient(px-30,180,px+30,248);pg.addColorStop(0,shade(armor,1.4));pg.addColorStop(.55,armor);pg.addColorStop(1,shade(armor,.5));
	  x.fillStyle=pg;x.beginPath();x.ellipse(px,220,39,30,si?.24:-.24,0,Math.PI*2);x.fill();
	  x.strokeStyle='#1c110a';x.lineWidth=2.5;x.stroke();
	  x.strokeStyle=trim;x.lineWidth=3;x.beginPath();x.ellipse(px,220,34,25,si?.24:-.24,0,Math.PI*2);x.stroke();
	  if(h.id==='valen'){x.fillStyle='#ddd0b5';x.beginPath();x.arc(px,204,16,0,Math.PI*2);x.fill();x.strokeStyle='#5a452e';x.lineWidth=2;x.stroke();}
	 });
	 const ag=x.createLinearGradient(68,192,188,308);ag.addColorStop(0,shade(armor,1.32));ag.addColorStop(.5,armor);ag.addColorStop(1,shade(armor,.52));
	 x.fillStyle=ag;x.beginPath();x.moveTo(62,308);x.lineTo(74,198);x.quadraticCurveTo(128,182,182,198);x.lineTo(194,308);x.closePath();x.fill();
	 x.strokeStyle='#1a1009';x.lineWidth=2.5;x.stroke();
	 x.fillStyle=cloth;x.beginPath();x.moveTo(96,204);x.lineTo(128,250);x.lineTo(160,204);x.closePath();x.fill();
	 x.strokeStyle=trim;x.lineWidth=4;x.beginPath();x.moveTo(76,202);x.quadraticCurveTo(128,225,180,202);x.stroke();
	 x.fillStyle=trim;x.beginPath();x.moveTo(128,214);x.lineTo(141,233);x.lineTo(128,252);x.lineTo(115,233);x.closePath();x.fill();
	 x.fillStyle=eye;x.beginPath();x.arc(128,233,6.5,0,Math.PI*2);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(126,231,2,0,Math.PI*2);x.fill();
	 // 리안 앞쪽 대형 방패
	 if(h.look.weapon==='swordshield'){
	  x.fillStyle=shade(armor,1.18);x.beginPath();x.moveTo(22,198);x.lineTo(84,194);x.lineTo(88,266);x.lineTo(54,308);x.lineTo(20,266);x.closePath();x.fill();
	  x.strokeStyle=trim;x.lineWidth=4.5;x.stroke();x.fillStyle=trim;x.fillRect(50,208,8,74);x.fillRect(30,236,48,8);
	 }
	 // 4) 목 & 긴머리 뒷레이어
	 if(h.look.longHair||h.id==='elara'){
	  const lh=x.createLinearGradient(70,112,186,238);lh.addColorStop(0,shade(hair,1.05));lh.addColorStop(1,shade(hair,.68));
	  x.fillStyle=lh;x.beginPath();x.moveTo(74,112);x.quadraticCurveTo(62,196,80,240);x.lineTo(176,240);x.quadraticCurveTo(194,196,182,112);x.closePath();x.fill();
	  x.strokeStyle=shade(hair,.48);x.lineWidth=2;x.stroke();
	 }
	 x.fillStyle='#ae7b58';x.fillRect(110,164,36,36);x.fillStyle='rgba(35,14,8,.42)';x.fillRect(110,164,36,13);
	 // 5) 얼굴 윤곽 (투구·후드 여부에 따라 자연스럽게 표현)
	 const isClosedHelm=h.look.head==='helm',isHood=h.look.head==='hood';
	 if(!isClosedHelm){
	  const fg=x.createRadialGradient(116,110,8,128,128,58);fg.addColorStop(0,'#ecc4a0');fg.addColorStop(.68,'#ce9a74');fg.addColorStop(1,'#8d5d40');
	  x.fillStyle=fg;x.beginPath();x.moveTo(85,102);x.quadraticCurveTo(85,152,106,170);x.quadraticCurveTo(128,183,150,170);x.quadraticCurveTo(171,152,171,102);x.quadraticCurveTo(171,68,128,68);x.quadraticCurveTo(85,68,85,102);x.closePath();x.fill();
	  x.strokeStyle='#3d2316';x.lineWidth=2;x.stroke();
	  if(isHood){
	   const hs=x.createLinearGradient(0,70,0,148);hs.addColorStop(0,'rgba(10,7,6,.82)');hs.addColorStop(.52,'rgba(14,10,8,.45)');hs.addColorStop(1,'rgba(14,10,8,0)');
	   x.fillStyle=hs;x.beginPath();x.moveTo(84,102);x.quadraticCurveTo(84,148,128,150);x.quadraticCurveTo(172,148,172,102);x.quadraticCurveTo(172,68,128,68);x.quadraticCurveTo(84,68,84,102);x.closePath();x.fill();
	  }else{
	   x.fillStyle=hair;x.beginPath();x.moveTo(78,126);x.quadraticCurveTo(78,58,128,56);x.quadraticCurveTo(178,58,178,126);x.lineTo(166,102);x.quadraticCurveTo(154,82,138,94);x.quadraticCurveTo(128,76,118,94);x.quadraticCurveTo(102,82,90,102);x.closePath();x.fill();
	   x.strokeStyle=shade(hair,.5);x.lineWidth=2;x.stroke();
	   x.fillStyle=shade(hair,1.28);x.beginPath();x.moveTo(96,74);x.quadraticCurveTo(128,60,160,76);x.quadraticCurveTo(128,70,96,74);x.fill();
	  }
	  // 눈썹 · 생기 있는 눈(속눈썹/흰자/홍채/동공/하이라이트) · 코 · 입
	  x.strokeStyle='#24130c';x.lineWidth=3.2;x.beginPath();
	  if(h.id==='seraphin'||h.id==='gaia'){x.moveTo(95,112);x.quadraticCurveTo(107,108,118,112);x.moveTo(138,112);x.quadraticCurveTo(149,108,161,112);}
	  else{x.moveTo(96,110);x.lineTo(118,115);x.moveTo(160,110);x.lineTo(138,115);}
	  x.stroke();
	  [107,149].forEach(ex=>{
	   if(h.id==='morgan'){
	    const eg=x.createRadialGradient(ex,124,1,ex,124,12);eg.addColorStop(0,'#e8ffd8');eg.addColorStop(.45,eye);eg.addColorStop(1,'rgba(0,0,0,0)');
	    x.fillStyle=eg;x.beginPath();x.arc(ex,124,12,0,Math.PI*2);x.fill();
	   }else{
	    x.fillStyle='#f4eee4';x.beginPath();x.ellipse(ex,124,11,6.2,0,0,Math.PI*2);x.fill();
	    x.fillStyle=eye;x.beginPath();x.arc(ex,124,5.4,0,Math.PI*2);x.fill();
	    x.fillStyle='#160d09';x.beginPath();x.arc(ex,124,2.6,0,Math.PI*2);x.fill();
	    x.fillStyle='#fff';x.beginPath();x.arc(ex-2.2,122,1.9,0,Math.PI*2);x.fill();
	    x.strokeStyle='#1c0f0a';x.lineWidth=2.6;x.beginPath();x.ellipse(ex,124,11.2,6.4,0,Math.PI*1.05,Math.PI*1.95);x.stroke();
	   }
	  });
	  x.strokeStyle='rgba(82,44,24,.6)';x.lineWidth=2;x.beginPath();x.moveTo(128,125);x.lineTo(125,142);x.lineTo(132,144);x.stroke();
	  if(h.id==='valen'){
	   x.fillStyle='#4a2c1c';x.beginPath();x.moveTo(90,142);x.quadraticCurveTo(128,198,166,142);x.lineTo(158,158);x.quadraticCurveTo(128,172,98,158);x.closePath();x.fill();x.strokeStyle='#24140b';x.lineWidth=2;x.stroke();
	  }
	  if(h.id==='morgan'){
	   x.fillStyle='#1c281d';x.beginPath();x.moveTo(88,142);x.quadraticCurveTo(128,134,168,142);x.lineTo(160,174);x.quadraticCurveTo(128,186,96,174);x.closePath();x.fill();
	   x.strokeStyle=trim;x.lineWidth=2.2;x.stroke();
	  }else{
	   x.strokeStyle='#6c3628';x.lineWidth=2.6;x.beginPath();
	   if(h.id==='seraphin'||h.id==='lucian'){x.moveTo(116,156);x.quadraticCurveTo(128,164,140,156);}
	   else{x.moveTo(116,158);x.lineTo(140,158);}
	   x.stroke();
	  }
	 }
	 // 6) 머리 장비 (투구 · 뿔투구 · 후드 · 마법사 모자 · 왕관)
	 if(isClosedHelm){
	  const hg=x.createLinearGradient(80,62,176,178);hg.addColorStop(0,shade(armor,1.42));hg.addColorStop(.5,armor);hg.addColorStop(1,shade(armor,.48));
	  x.fillStyle=hg;x.beginPath();x.moveTo(82,118);x.quadraticCurveTo(80,62,128,56);x.quadraticCurveTo(176,62,174,118);x.lineTo(164,168);x.lineTo(128,182);x.lineTo(92,168);x.closePath();x.fill();
	  x.strokeStyle='#180f0a';x.lineWidth=2.5;x.stroke();x.strokeStyle=trim;x.lineWidth=3;x.stroke();
	  x.fillStyle=h.id==='kain'?'#a81d1d':trim;x.beginPath();x.moveTo(128,32);x.quadraticCurveTo(156,36,144,62);x.lineTo(112,62);x.quadraticCurveTo(100,36,128,32);x.fill();
	  x.fillStyle='#0c0909';x.beginPath();x.moveTo(92,116);x.lineTo(164,116);x.lineTo(156,134);x.lineTo(132,132);x.lineTo(128,166);x.lineTo(124,132);x.lineTo(100,134);x.closePath();x.fill();
	  [109,147].forEach(ex=>{
	   const eg=x.createRadialGradient(ex,124,1,ex,124,13);eg.addColorStop(0,'#fff');eg.addColorStop(.35,eye);eg.addColorStop(1,'rgba(0,0,0,0)');
	   x.fillStyle=eg;x.beginPath();x.arc(ex,124,13,0,Math.PI*2);x.fill();
	  });
	  x.strokeStyle=trim;x.lineWidth=3;x.beginPath();x.moveTo(128,60);x.lineTo(128,116);x.stroke();
	 }else if(h.look.head==='horns'){
	  x.fillStyle=shade(armor,1.15);x.beginPath();x.arc(128,96,48,Math.PI,0);x.closePath();x.fill();x.strokeStyle=trim;x.lineWidth=3.5;x.stroke();
	  x.fillStyle='#e5d7b8';
	  x.beginPath();x.moveTo(84,84);x.quadraticCurveTo(44,66,50,28);x.quadraticCurveTo(68,54,96,68);x.closePath();x.fill();
	  x.beginPath();x.moveTo(172,84);x.quadraticCurveTo(212,66,206,28);x.quadraticCurveTo(188,54,160,68);x.closePath();x.fill();
	  x.strokeStyle='#5a442a';x.lineWidth=2.5;x.stroke();
	 }else if(isHood){
	  const hd=x.createLinearGradient(64,46,192,194);hd.addColorStop(0,shade(cloth,1.28));hd.addColorStop(1,shade(cloth,.65));
	  x.fillStyle=hd;x.beginPath();x.moveTo(64,194);x.quadraticCurveTo(62,76,128,46);x.quadraticCurveTo(194,76,192,194);x.lineTo(174,174);x.quadraticCurveTo(178,94,128,74);x.quadraticCurveTo(78,94,82,174);x.closePath();x.fill();
	  x.strokeStyle='#18100a';x.lineWidth=2.2;x.stroke();x.strokeStyle=trim;x.lineWidth=2.8;x.stroke();
	 }else if(h.look.head==='wizhat'){
	  x.fillStyle=shade(armor,1.18);x.beginPath();x.ellipse(128,84,78,18,0,0,Math.PI*2);x.fill();x.strokeStyle=trim;x.lineWidth=3;x.stroke();
	  x.beginPath();x.moveTo(80,82);x.quadraticCurveTo(106,24,148,18);x.quadraticCurveTo(144,50,174,82);x.closePath();x.fill();x.stroke();
	  x.fillStyle=trim;x.fillRect(88,72,80,9);
	 }else if(h.look.head==='crown'){
	  x.fillStyle='#f6d66e';x.beginPath();x.moveTo(86,86);x.lineTo(94,54);x.lineTo(112,72);x.lineTo(128,44);x.lineTo(144,72);x.lineTo(162,54);x.lineTo(170,86);x.closePath();x.fill();
	  x.strokeStyle='#7a4d12';x.lineWidth=2.8;x.stroke();x.fillStyle='#d93448';x.beginPath();x.arc(128,72,5.5,0,Math.PI*2);x.fill();
	 }
	 // 7) 고급 고딕 금장 액자 프레임 & 상단 속성 보석
	 x.strokeStyle='#24140a';x.lineWidth=14;x.strokeRect(7,7,242,306);
	 const fg2=x.createLinearGradient(0,0,256,320);fg2.addColorStop(0,'#f4d88c');fg2.addColorStop(.5,'#b88235');fg2.addColorStop(1,'#f2d07e');
	 x.strokeStyle=fg2;x.lineWidth=6;x.strokeRect(10,10,236,300);
	 x.strokeStyle='#4e2e12';x.lineWidth=2;x.strokeRect(16,16,224,288);
	 [[16,16],[240,16],[16,304],[240,304]].forEach(([cx,cy])=>{x.fillStyle='#f3d485';x.fillRect(cx-7,cy-7,14,14);x.fillStyle='#5c3614';x.fillRect(cx-3,cy-3,6,6);});
	 x.fillStyle='#24130a';x.beginPath();x.moveTo(128,2);x.lineTo(146,20);x.lineTo(128,38);x.lineTo(110,20);x.closePath();x.fill();
	 x.strokeStyle='#f3d485';x.lineWidth=2.5;x.stroke();
	 x.fillStyle=col;x.beginPath();x.moveTo(128,7);x.lineTo(140,20);x.lineTo(128,33);x.lineTo(116,20);x.closePath();x.fill();
	 x.fillStyle='rgba(255,255,255,.72)';x.beginPath();x.moveTo(128,10);x.lineTo(134,18);x.lineTo(128,21);x.lineTo(122,18);x.closePath();x.fill();
	 const tex=new THREE.CanvasTexture(c);tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;
	 const portrait=new THREE.Mesh(new THREE.PlaneGeometry(1.48,1.85),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false}));portrait.renderOrder=5;portrait.userData.portraitTexture=tex;return portrait;
	}
	function makeScrollRod(rodM,capM,darkM){
	 const r=new THREE.Group();
	 const bar=add(r,C(.125,.125,1.94,10),rodM,0,0,0);bar.rotation.z=Math.PI/2;
	 [-1,1].forEach(s=>{
	  add(r,C(.155,.155,.08,10),capM,s*.95,0,0).rotation.z=Math.PI/2;
	  add(r,C(.19,.155,.1,10),darkM,s*1.03,0,0).rotation.z=Math.PI/2;
	  add(r,S(.14,8,6),capM,s*1.12,0,0);
	  add(r,C(.045,.11,.13,8),capM,s*1.23,0,0).rotation.z=-s*Math.PI/2;
	 });
	 return r;
	}
	function makeRecruitScroll(i){
	 const g=new THREE.Group();g.position.x=-3.05+i*3.05;g.scale.setScalar(1.12);recruitScene.add(g);
	 const paperGeo=new THREE.PlaneGeometry(1.88,2.36,6,8);
	 const paperMat=new THREE.MeshPhongMaterial({map:PARCHMENT_TEX,emissive:0xffb84d,emissiveIntensity:0,shininess:6,side:THREE.DoubleSide});
	 const paper=new THREE.Mesh(paperGeo,paperMat);paper.position.set(0,2.95,.12);paper.scale.y=.04;g.add(paper);
	 const ink=add(g,B(1.62,1.96,.015),mat(0x9b6d34,{emissive:0xffbe52,emissiveIntensity:0,transparent:true,opacity:.2}),0,2.95,.13);ink.scale.y=.04;
	 const rodM=mat(0x5c3318,{metalness:.42}),capM=mat(0xdba94c,{metalness:.78}),darkM=mat(0x3a1d0d,{metalness:.55});
	 const top=makeScrollRod(rodM,capM,darkM);top.position.set(0,3.05,.16);g.add(top);
	 const bottom=makeScrollRod(rodM,capM,darkM);bottom.position.set(0,3.05,.16);g.add(bottom);
	 // 닫힌 두루마리: 감긴 양피지 종이 롤 + 붉은 비단끈 + 입체 밀랍 인장
	 const seal=new THREE.Group();seal.position.set(0,3.05,.16);g.add(seal);
	 add(seal,C(.178,.178,1.8,10),mat(0xe6cb90),0,0,0).rotation.z=Math.PI/2;
	 add(seal,C(.188,.188,.22,10),mat(0x8e1919),0,0,0).rotation.z=Math.PI/2;
	 const wax=add(seal,C(.22,.24,.07,10),mat(0xb81d22,{emissive:0x600c0c,emissiveIntensity:.35}),0,0,.18);wax.rotation.x=Math.PI/2;
	 const emblem=add(seal,C(.115,.115,.03,6),capM,0,0,.215);emblem.rotation.x=Math.PI/2;
	 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xffd878,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
	 glow.position.set(0,2.6,.48);glow.scale.set(2.4,2.4,1);g.add(glow);
	 const burst=new THREE.PointLight(0xffd27a,0,5.2,2);burst.position.set(0,2.45,.55);g.add(burst);
	 const proxy=add(g,B(2.2,2.85,.6),new THREE.MeshBasicMaterial({transparent:true,opacity:0}),0,1.8,.35);proxy.userData.slot=i;
	 const label=scrollLabel('미공개','#f0d394');label.position.set(0,2.22,.26);g.add(label);
	 recruitScrolls.push({g,paper,paperGeo,ink,top,bottom,seal,glow,proxy,label,burst,homeX:g.position.x,open:0,target:0,portrait:null,heroLabel:null});
	}
	for(let i=0;i<3;i++)makeRecruitScroll(i);
	function syncRecruitScrolls(){recruitScrolls.forEach((s,i)=>{s.target=i<Game.party.length?1:0;const h=heroOf(Game.party[i]);
		  if(s.target&&!s.portrait&&h){s.portrait=heroPortrait(h);s.portrait.position.set(0,1.92,.44);s.g.add(s.portrait);s.portrait.visible=false;s.heroLabel=scrollLabel(h.name,'#ffe6a3',`${ATTR[h.attr]} · ${h.title}`,'#'+ATTR_COL[h.attr].toString(16).padStart(6,'0'));s.heroLabel.scale.set(2.12,.52,1);s.heroLabel.position.set(0,.72,.66);s.g.add(s.heroLabel);s.heroLabel.visible=false;}
	  if(!s.target&&s.portrait){s.g.remove(s.portrait);s.portrait.userData.portraitTexture.dispose();s.portrait.material.dispose();s.portrait.geometry.dispose();s.portrait=null;if(s.heroLabel){s.g.remove(s.heroLabel);s.heroLabel.material.map.dispose();s.heroLabel.material.dispose();s.heroLabel=null;}}
	 });}
function resizeRecruit(){const w=recruitView.clientWidth,h=recruitView.clientHeight;if(!w||!h)return;recruitR.setPixelRatio(pr());recruitR.setSize(w,h,false);recruitCam.aspect=w/h;recruitCam.updateProjectionMatrix();}
	function drawRecruit(dt,t){
			 recruitScrolls.forEach((s,i)=>{s.open+=(s.target-s.open)*(1-Math.exp(-dt*4.5));const q=Math.max(0,Math.min(1,s.open)),turn=Math.min(1,q/.56),unroll=Math.max(0,Math.min(1,(q-.56)/.44)),e=unroll*unroll*(3-2*unroll),snap=Math.sin(unroll*Math.PI),focus=turn*(1-Math.min(1,unroll/.22)),shake=Math.max(0,Math.min(1,(turn-.72)/.28))*(1-Math.min(1,unroll/.22)),soundWobble=performance.now()<recruitWobbleUntil;
		  const flutter=Math.sin(t*8+i*1.7)*.018*e+Math.sin(t*14+i)*.008*e;
				  s.g.rotation.y=(1-turn)*Math.PI*2+Math.sin(turn*Math.PI)*.18;s.g.position.x=s.homeX+Math.sin(t*52+i*2.1)*.055*shake;s.g.rotation.z=Math.sin(t*46+i)*.035*shake+Math.sin(t*38+i*1.4)*.1*(soundWobble?1:0);s.burst.intensity=focus*4.2;s.paper.material.emissiveIntensity=focus*1.35;s.ink.material.emissiveIntensity=focus*.7;
		  s.glow.material.opacity=focus*.85;const gs=1.4+focus*2.4;s.glow.scale.set(gs,gs,1);
		  s.seal.visible=unroll<.12;s.seal.scale.setScalar(1+focus*.14);
		  s.paper.scale.x=.08+.92*e;s.paper.scale.y=.04+.96*e;s.paper.position.y=3.05-1.18*e;s.ink.scale.x=.08+.92*e;s.ink.scale.y=.04+.96*e;s.ink.position.y=3.05-1.18*e;s.bottom.position.y=3.05-2.36*e;
		  if(e>.02){const pos=s.paperGeo.attributes.position;for(let k=0;k<pos.count;k++){const py=pos.getY(k),px=pos.getX(k),pin=Math.max(0,(1.18-py)/2.36);pos.setZ(k,(Math.sin(t*6.2-pin*4.2+i*1.7)*.048+Math.cos(t*9.5+px*2.2+i)*.016)*pin*e);}pos.needsUpdate=true;}
		  s.paper.rotation.y=flutter*.4;s.ink.rotation.y=flutter*.35;s.label.visible=e<.8;if(s.portrait){s.portrait.visible=e>.72;s.heroLabel.visible=e>.9;s.portrait.scale.setScalar(Math.min(1,(e-.68)/.32));s.portrait.rotation.y=flutter*.45;}
	 });
 recruitFlames.forEach(o=>{const f=.9+Math.sin(t*13+o.phase)*.12+Math.sin(t*21+o.phase*2)*.07;o.f.scale.set(1,f,1);o.fIn.scale.set(1,f*.95,1);o.gl.material.opacity=.42+.2*f;if(o.l)o.l.intensity=1.35*f;});
 const rp=rEmbGeo.attributes.position.array;for(let i=0;i<rEmbN;i++){rp[i*3+1]+=rEmbV[i]*dt;rp[i*3]+=Math.sin(t*1.4+i)*.0025;if(rp[i*3+1]>4.7)rp[i*3+1]=.45;}rEmbGeo.attributes.position.needsUpdate=true;
 table.rotation.y=Math.sin(t*.22)*.02;recruitRim.intensity=1.85+Math.sin(t*2.1)*.22;recruitR.render(recruitScene,recruitCam);
}
recruitR.domElement.addEventListener('pointerdown',e=>{if(Game.drawing)return;const r=recruitR.domElement.getBoundingClientRect();recruitNdc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);recruitRay.setFromCamera(recruitNdc,recruitCam);const hit=recruitRay.intersectObjects(recruitScrolls.map(s=>s.proxy));if(!hit.length)return;const i=hit[0].object.userData.slot,h=heroOf(Game.party[i]);if(!h)return;SFX.click();preview(HEROES.indexOf(h),true);});
const clock=new THREE.Clock();
function drawDraft(dt,t){
 torches.forEach(o=>{const f=.85+Math.sin(t*14+o.ph)*.12+Math.sin(t*23+o.ph*2)*.08;o.L.intensity=1.3*f;o.fl.scale.set(1,f*1.2,1);});
 if(spawnT>0){spawnT+=dt;const k=Math.min(1,spawnT/.4),e=1-Math.pow(1-k,3);holder.scale.setScalar(.01+.99*e);if(k>=1)spawnT=0;}
 flash.intensity=Math.max(0,flash.intensity-dt*8);
 idleAmp+=((dragging?0:.4)-idleAmp)*.05;
 holder.rotation.y=userRot+Math.sin(t*.5)*idleAmp;
 rune1.rotation.z=t*.4;rune2.rotation.z=-t*.7;rune3.rotation.z=t*.15;runeMat.opacity=.65+Math.sin(t*2)*.2;
 const p=embGeo.attributes.position.array;for(let i=0;i<EMB;i++){p[i*3+1]+=embV[i]*dt;p[i*3]+=Math.sin(t+i)*.002;if(p[i*3+1]>4.2)p[i*3+1]=0;}
 embGeo.attributes.position.needsUpdate=true;
 if(model)animateHero(model,t);
 renderer.render(scene,camera);
}

/* ============ TITLE / MAP 배경: 그릿티 석조 회랑 (공용 렌더러) ============ */
const bgR=new THREE.WebGLRenderer({antialias:true});bgR.setClearColor(0x140c08);$('#title3d').appendChild(bgR.domElement);
const bScene=new THREE.Scene();bScene.background=new THREE.Color(0x2b1708);bScene.fog=new THREE.FogExp2(0x2b1708,.052);
const bCam=new THREE.PerspectiveCamera(58,16/9,.1,120);
const bAmb=new THREE.AmbientLight(0x5c3b24,1.0);bScene.add(bAmb);
bScene.add(new THREE.HemisphereLight(0x8a7a5a,0x1a100a,.5));
const hallLights=[],flameMat=new THREE.MeshBasicMaterial({color:0xff7a2a}),flameMat2=new THREE.MeshBasicMaterial({color:0xffd070});
let hGate,hGateL,hHalo;
(function buildHall(){
 const mFloor=stoneMat(5,30,62),mWall=stoneMat(2,12,52,'g'),mCol=stoneMat(1,3,72),mArch=stoneMat(8,1,66);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(15,92),mFloor);fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-40);bScene.add(fl);
 [-1,1].forEach(s=>add(bScene,B(2,13,92),mWall,s*8,6,-40));
 add(bScene,B(16,14,2),mWall,0,6,-50);
 const ceil=new THREE.Mesh(new THREE.PlaneGeometry(15,92),stoneMat(4,20,34));ceil.rotation.x=Math.PI/2;ceil.position.set(0,11.3,-40);bScene.add(ceil);
 for(let i=0;i<8;i++){const z=4-i*7;
  [-1,1].forEach(s=>{add(bScene,C(.7,.8,5.6,7),mCol,s*5.6,2.8,z);add(bScene,B(1.8,.4,1.8),mCol,s*5.6,.2,z);add(bScene,B(1.6,.4,1.6),mCol,s*5.6,5.7,z);});
  const a=add(bScene,new THREE.TorusGeometry(5.6,.45,4,12,Math.PI),mArch,0,5.6,z);a.scale.z=1.4;}
 [-2,-16,-30].forEach((z,zi)=>[-1,1].forEach((s,si)=>{const x=s*3.5,g=new THREE.Group();g.position.set(x,0,z);bScene.add(g);
  add(g,C(.12,.2,1.4,6),mat(0x2a2522,{metalness:.6}),0,.7,0);add(g,C(.55,.3,.4,8),mat(0x1d1a18,{metalness:.7}),0,1.55,0);
  const f1=add(g,new THREE.ConeGeometry(.3,.9,7),flameMat,0,2.1,0),f2=add(g,new THREE.ConeGeometry(.16,.6,6),flameMat2,0,2.0,0);
  let L=null;if(zi<2){L=new THREE.PointLight(0xff8a3a,1.5,16,2);L.position.set(0,2.6,0);g.add(L);}
  hallLights.push({L,f1,f2,ph:Math.random()*9});}));
 const bone=mat(0xcfc3a4),dark=mat(0x0a0805);
 [-8,-22,-36].forEach((z,zi)=>[-1,1].forEach(s=>{const x=s*(zi%2?4.4:4.8),g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.random()*3;bScene.add(g);
  add(g,C(.18,.24,4.2,6),mat(0x3a2a1c),0,2.1,0).rotation.z=s*.05;
  for(let k=0;k<3;k++){const sk=new THREE.Group();sk.position.set(0,2.0+k*.78,.18);sk.rotation.set(0,(k-1)*.5+s*.3,(k-1)*.15);g.add(sk);
   add(sk,S(.32,7,5),bone).scale.set(1,1.05,1.1);add(sk,B(.36,.17,.32),bone,0,-.3,.06);[-1,1].forEach(e=>add(sk,B(.11,.11,.05),dark,e*.12,.04,.29));}}));
 [-6,-20].forEach(z=>[-1,1].forEach(s=>{const g=new THREE.Group();g.position.set(s*6.9,5,z);g.rotation.y=-s*Math.PI/2;bScene.add(g);
  add(g,new THREE.PlaneGeometry(1.8,3.8),mat(0x5a1a14,{side:THREE.DoubleSide}),0,0,0);
  add(g,new THREE.TorusGeometry(.4,.07,4,8),mat(0xc9a24a,{metalness:.7}),0,.5,.02);add(g,new THREE.OctahedronGeometry(.28),mat(0xc9a24a,{metalness:.7}),0,.5,.04);
  add(g,B(2.1,.1,.1),mat(0x2a2420),0,1.95,0);}));
 for(let i=0;i<30;i++){const s=.3+Math.random()*.7;add(bScene,B(s,s*.7,s*1.2),stoneMat(1,1,50),(Math.random()<.5?-1:1)*(3+Math.random()*3.8),s*.3,4-Math.random()*44).rotation.set(Math.random(),Math.random()*3,Math.random()*.5);}
 const st=new THREE.Group();st.position.set(0,0,-34);bScene.add(st);
 const sm=mat(0x4a4a46);add(st,C(1.8,2.2,1.4,8),sm,0,.7,0);add(st,C(1.2,1.6,.5,8),sm,0,1.65,0);
 add(st,new THREE.ConeGeometry(1.1,3,7),sm,0,3.2,0);add(st,S(.42,8,6),sm,0,4.95,0);
 [-1,1].forEach(s=>{const a=add(st,C(.16,.2,2.1,5),sm,s*.9,3.4,.35);a.rotation.z=s*.5;a.rotation.x=-.4;});
 hHalo=new THREE.Group();hHalo.position.set(0,4.2,-.5);st.add(hHalo);
 add(hHalo,new THREE.TorusGeometry(1.9,.07,4,20),mat(0x8a7a50,{metalness:.7}));
 for(let k=0;k<14;k++){const a=k/14*Math.PI*2,c=add(hHalo,new THREE.ConeGeometry(.16,.9,4),mat(0x8a7a50,{metalness:.7}),Math.cos(a)*2.3,Math.sin(a)*2.3,0);c.rotation.z=a-Math.PI/2;}
 hGate=new THREE.Mesh(new THREE.PlaneGeometry(13,13),new THREE.MeshBasicMaterial({map:GLOW,color:0xffb45a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
 hGate.position.set(0,5,-48.8);bScene.add(hGate);
 hGateL=new THREE.PointLight(0xffb45a,2.4,34,2);hGateL.position.set(0,4,-42);bScene.add(hGateL);
 const sh=new THREE.Mesh(new THREE.CylinderGeometry(1.3,3.8,11,10,1,true),new THREE.MeshBasicMaterial({color:0xcfe8a0,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
 sh.position.set(-1.5,5.6,-14);sh.rotation.z=.12;bScene.add(sh);
})();
(function(){const n=70,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*12;p[i*3+1]=.6+Math.random()*3;p[i*3+2]=4-Math.random()*40;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 bScene.add(new THREE.Points(g,new THREE.PointsMaterial({map:GLOW,color:0xb89a70,size:7,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending})));})();
const bEmbGeo=new THREE.BufferGeometry(),bEmbPos=new Float32Array(90*3),bEmbV=[];
for(let i=0;i<90;i++){bEmbPos[i*3]=(Math.random()-.5)*11;bEmbPos[i*3+1]=Math.random()*9;bEmbPos[i*3+2]=4-Math.random()*40;bEmbV.push(.15+Math.random()*.3);}
bEmbGeo.setAttribute('position',new THREE.BufferAttribute(bEmbPos,3));
bScene.add(new THREE.Points(bEmbGeo,new THREE.PointsMaterial({color:0xffa060,size:.08,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false})));
const BGP={title:{fog:0x2b1708,amb:0x5c3b24,br:0xff8c3c,gate:0xffb45a},1:{fog:0x36200d,amb:0x5e3d22,br:0xff9440,gate:0xffa84a},
 2:{fog:0x0c2a22,amb:0x1e4c40,br:0x5be0a4,gate:0x4effb4},3:{fog:0x2e0b12,amb:0x501a28,br:0xff4848,gate:0xff3a5c}};
let bgKey='title';
const bC={fog:new THREE.Color(BGP.title.fog),amb:new THREE.Color(BGP.title.amb),br:new THREE.Color(BGP.title.br),gate:new THREE.Color(BGP.title.gate)},tmpC=new THREE.Color();
function bgFrame(dt,t){
 const P=BGP[bgKey],k=Math.min(1,dt*2.5);for(const n in bC)bC[n].lerp(tmpC.setHex(P[n]),k);
 bScene.fog.color.copy(bC.fog);bScene.background.copy(bC.fog);bAmb.color.copy(bC.amb);hGate.material.color.copy(bC.gate);hGateL.color.copy(bC.gate);flameMat.color.copy(bC.br);
 hGate.material.opacity=.8+Math.sin(t*1.7)*.12;hGateL.intensity=2.4+Math.sin(t*2.3)*.5;hHalo.rotation.z=t*.18;
 hallLights.forEach(o=>{const f=.85+Math.sin(t*13+o.ph)*.12+Math.sin(t*21+o.ph*2)*.08;if(o.L){o.L.color.copy(bC.br);o.L.intensity=1.5*f;}o.f1.scale.set(1,f*1.25,1);o.f2.scale.set(1,f*1.15,1);});
 const ep=bEmbGeo.attributes.position.array;for(let i=0;i<90;i++){ep[i*3+1]+=bEmbV[i]*dt;ep[i*3]+=Math.sin(t+i)*.003;if(ep[i*3+1]>9)ep[i*3+1]=0;}bEmbGeo.attributes.position.needsUpdate=true;
 if(Game.state==='TITLE'){bCam.position.set(Math.sin(t*.1)*.8,2.3+Math.sin(t*.23)*.12,6.5-(Math.sin(t*.08)+1)*1.6);bCam.lookAt(0,3.2,-34);}
 else{bCam.position.set(-2.8+Math.sin(t*.12)*.6,2.0,-1+Math.sin(t*.09)*1.2);bCam.lookAt(2.5,3.6,-30);}
 bgR.render(bScene,bCam);
}
function resizeBg(){bgR.setPixelRatio(pr());bgR.setSize(1280,720,false);}
/* ============ SHOP 3D 장면 (미로의 탑 외곽 · 황혼) ============ */
const shopR=new THREE.WebGLRenderer({antialias:true});shopR.setClearColor(0x2a1a10);$('#shop3d').appendChild(shopR.domElement);
function resizeShop(){shopR.setPixelRatio(pr());shopR.setSize(1280,720,false);}
const sScene=new THREE.Scene();sScene.background=new THREE.Color(0x2e1d11);sScene.fog=new THREE.FogExp2(0x3a2414,.03);
const sCam=new THREE.PerspectiveCamera(38,16/9,.1,160);
const gnd=new THREE.Mesh(new THREE.PlaneGeometry(140,140),stoneMat(34,34,34));gnd.rotation.x=-Math.PI/2;sScene.add(gnd);
const plaza=new THREE.Mesh(new THREE.CircleGeometry(9,24),stoneMat(6,6,66));plaza.rotation.x=-Math.PI/2;plaza.position.y=.01;sScene.add(plaza);
const pRing=new THREE.Mesh(new THREE.RingGeometry(9,9.6,24),mat(0x1c1815));pRing.rotation.x=-Math.PI/2;pRing.position.y=.02;sScene.add(pRing);
const path=new THREE.Mesh(new THREE.PlaneGeometry(4,18),stoneMat(1.3,6,58));path.rotation.x=-Math.PI/2;path.position.set(0,.012,-12);sScene.add(path);
function wallBox(w,h,d,x,y,z,tone=48){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),stoneMat(Math.max(1,Math.max(w,d)/3),Math.max(1,h/3),tone,'g'));m.position.set(x,y,z);sScene.add(m);return m;}
wallBox(1.6,5.5,17,-6.8,2.75,-12.5);wallBox(1.6,5.5,17,6.8,2.75,-12.5);
wallBox(4.2,3.8,1,-4.1,1.9,-9.2);wallBox(4.2,3.8,1,4.1,1.9,-12.6);wallBox(3,3.8,1,-4.9,1.9,-16);wallBox(3,3.8,1,4.9,1.9,-7);
wallBox(10,6.5,2,-14,3.2,-9);wallBox(10,6.5,2,14,3.2,-9);wallBox(2,6.5,14,-19,3.2,-2);wallBox(2,6.5,14,19,3.2,-2);
const tower=new THREE.Mesh(new THREE.CylinderGeometry(4.2,5.2,34,10),stoneMat(8,8,46));tower.position.set(0,17,-26);sScene.add(tower);
[[-9,-24,2.6,22],[9,-25,2.8,26]].forEach(([x,z,r,h])=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,h,8),stoneMat(5,6,40));t.position.set(x,h/2,z);sScene.add(t);
 add(sScene,new THREE.ConeGeometry(r*.95,5,8),mat(0x1c1410),x,h+2.5,z);});
for(let k=0;k<34;k++){const th=(Math.random()-.5)*1.9,y=3+Math.random()*21,r=5.2-(1.0*y/34)+.05;
 const wd=new THREE.Mesh(new THREE.BoxGeometry(.34,.75,.2),new THREE.MeshBasicMaterial({color:Math.random()<.6?0xff9a3a:0x58e0a0}));
 wd.position.set(Math.sin(th)*r,y,-26+Math.cos(th)*r);wd.rotation.y=th;sScene.add(wd);}
const gateMat=new THREE.MeshBasicMaterial({color:0x1f8a5a});
const gDoor=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.6),gateMat);gDoor.position.set(0,1.8,-20.7);sScene.add(gDoor);
const gTop=new THREE.Mesh(new THREE.CircleGeometry(1.7,12,0,Math.PI),gateMat);gTop.position.set(0,3.6,-20.7);sScene.add(gTop);
[-1,1].forEach(s=>wallBox(.8,6,1.2,s*2.2,3,-20.4,70));
const gArch=new THREE.Mesh(new THREE.TorusGeometry(2.0,.4,5,12,Math.PI),stoneMat(5,1,72));gArch.position.set(0,3.6,-20.4);sScene.add(gArch);
const gateLight=new THREE.PointLight(0x40ffb0,2.2,18,2);gateLight.position.set(0,3,-18.5);sScene.add(gateLight);
[[-5.2,-1.8],[5.2,-1.8],[-7.2,4.5],[7.2,4.5]].forEach(([x,z])=>{const g=new THREE.Group();g.position.set(x,0,z);sScene.add(g);
 add(g,C(.14,.2,3.2,6),mat(0x3a2a1c),0,1.6,0);
 for(let k=0;k<3;k++){const sk=new THREE.Group();sk.position.set(0,1.5+k*.62,.14);sk.rotation.y=(k-1)*.6;g.add(sk);
  add(sk,S(.26,7,5),mat(0xcfc3a4)).scale.set(1,1.05,1.1);add(sk,B(.28,.14,.26),mat(0xcfc3a4),0,-.24,.05);[-1,1].forEach(e=>add(sk,B(.09,.09,.04),mat(0x0a0805),e*.09,.03,.23));}});
for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,r=5.5+Math.random()*3.2,s=.25+Math.random()*.5;
 const rb=new THREE.Mesh(new THREE.BoxGeometry(s,s*.7,s*1.2),stoneMat(1,1,44));rb.position.set(Math.cos(a)*r,s*.3,Math.sin(a)*r-1);rb.rotation.set(Math.random(),Math.random()*3,Math.random()*.6);sScene.add(rb);}
const braz=[];
[[-6.2,3.5],[6.2,3.5],[-5.4,-3.2],[5.4,-3.2]].forEach(([x,z])=>{
 const g=new THREE.Group();g.position.set(x,0,z);
 add(g,C(.12,.2,1.3,6),mat(0x2a2522,{metalness:.6}),0,.65,0);add(g,C(.5,.28,.38,8),mat(0x1d1a18,{metalness:.7}),0,1.45,0);
 const f1=add(g,new THREE.ConeGeometry(.28,.8,7),new THREE.MeshBasicMaterial({color:0xff7a2a}),0,1.95,0);
 const f2=add(g,new THREE.ConeGeometry(.15,.55,6),new THREE.MeshBasicMaterial({color:0xffd070}),0,1.85,0);
 const L=new THREE.PointLight(0xff8a3a,1.4,10,2);L.position.set(0,2.3,0);g.add(L);
 sScene.add(g);braz.push({L,f1,f2,ph:Math.random()*9});});
const moon=new THREE.Mesh(new THREE.SphereGeometry(2.4,14,10),new THREE.MeshBasicMaterial({color:0xffd9a8,fog:false}));moon.position.set(-15,10,-60);sScene.add(moon);
const moonGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xffa060,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
moonGlow.position.copy(moon.position);moonGlow.scale.set(22,22,1);sScene.add(moonGlow);
(function(){const n=200,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,e=Math.random()*1.1+.05,r=100;p[i*3]=Math.cos(a)*Math.cos(e)*r;p[i*3+1]=Math.sin(e)*r*.7+4;p[i*3+2]=-Math.abs(Math.sin(a)*Math.cos(e)*r)-10;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 sScene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffe0b0,size:2,sizeAttenuation:false,fog:false,transparent:true,opacity:.45})));})();
sScene.add(new THREE.AmbientLight(0x4a3a30,1.0));
sScene.add(new THREE.HemisphereLight(0x8a6a4a,0x1a120c,.5));
const moonL=new THREE.DirectionalLight(0xe0a870,.65);moonL.position.set(-10,14,-20);sScene.add(moonL);
const frontL=new THREE.DirectionalLight(0xc0a080,.45);frontL.position.set(3,6,12);sScene.add(frontL);
const WISP=46,wGeo=new THREE.BufferGeometry(),wPos=new Float32Array(WISP*3);
for(let i=0;i<WISP;i++){wPos[i*3]=(Math.random()-.5)*22;wPos[i*3+1]=.3+Math.random()*1.6;wPos[i*3+2]=-8+Math.random()*18;}
wGeo.setAttribute('position',new THREE.BufferAttribute(wPos,3));
sScene.add(new THREE.Points(wGeo,new THREE.PointsMaterial({map:GLOW,color:0xb08a60,size:3.4,transparent:true,opacity:.15,depthWrite:false,blending:THREE.AdditiveBlending})));
const sEmbGeo=new THREE.BufferGeometry(),sEmbPos=new Float32Array(70*3),sEmbV=[];
for(let i=0;i<70;i++){sEmbPos[i*3]=(Math.random()-.5)*13;sEmbPos[i*3+1]=Math.random()*5;sEmbPos[i*3+2]=(Math.random()-.5)*10;sEmbV.push(.15+Math.random()*.3);}
sEmbGeo.setAttribute('position',new THREE.BufferAttribute(sEmbPos,3));
sScene.add(new THREE.Points(sEmbGeo,new THREE.PointsMaterial({color:0xffa060,size:.07,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false})));

function buildShard(np,i){
 const col=np.color,cc=new THREE.Color(col),dark=cc.clone().multiplyScalar(.16).getHex();
 const root=new THREE.Group(),fl=new THREE.Group();root.add(fl);
 const stone=mat(0x23201e),darkStone=mat(0x161413),robe=mat(dark,{side:THREE.DoubleSide}),
  gem=mat(col,{emissive:col,emissiveIntensity:1.7,transparent:true,opacity:.94}),
  gold=mat(0xb89246,{metalness:.85}),steel=mat(0x7c828d,{metalness:.9});
 const spins=[],frags=[],shards=[],eyes=[];

 // 1. 거대 고대 계단식 성단 & 룬 마법진
 add(root,C(1.45,1.72,.26,8),darkStone,0,.13,0);
 add(root,C(1.12,1.35,.22,8),stone,0,.36,0);
 add(root,C(.82,.96,.18,8),gold,0,.54,0);
 for(let k=0;k<8;k++){
  const a=k/8*Math.PI*2;
  const ob=add(root,new THREE.ConeGeometry(.11,.55,4),stone,Math.sin(a)*1.48,.52,Math.cos(a)*1.48);
  ob.rotation.y=a;
 }
 const rm=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,side:THREE.DoubleSide});
 const r1=add(root,new THREE.RingGeometry(1.78,1.94,8),rm,0,.03,0);r1.rotation.x=-Math.PI/2;
 const r2=add(root,new THREE.RingGeometry(2.22,2.28,32),rm,0,.03,0);r2.rotation.x=-Math.PI/2;

 // 2. 심연의 로브 & 고대 금빛 갑주 코어
 add(fl,new THREE.CylinderGeometry(.26,.78,1.75,9,1,true),robe,0,1.15,0);
 for(let k=0;k<8;k++){
  const a=k/8*Math.PI*2,c=add(fl,new THREE.ConeGeometry(.11,.52,4),robe,Math.sin(a)*.72,.22,Math.cos(a)*.72);
  c.rotation.x=Math.PI;
 }
 add(fl,B(.62,.95,.46),darkStone,0,1.45,0);
 add(fl,B(.68,.14,.52),gold,0,1.02,0);
 add(fl,B(.68,.14,.52),gold,0,1.88,0);
 const heart=add(fl,new THREE.OctahedronGeometry(.26),gem,0,1.46,.32);heart.scale.set(.85,1.5,.85);
 const heartRing=add(fl,new THREE.TorusGeometry(.36,.03,5,14),gold,0,1.46,.28);
 spins.push([heart,'y',1.6],[heartRing,'z',-1.2]);

 // 3. 신격의 두상 & 면류관 왕관
 const hood=add(fl,S(.3,10,8),robe,0,2.25,0);hood.scale.set(1,1.15,1);
 const hc=add(fl,new THREE.ConeGeometry(.28,.68,8),robe,0,2.68,-.1);hc.rotation.x=-.35;
 add(fl,S(.22,8,6),new THREE.MeshBasicMaterial({color:0x000000}),0,2.22,.12);
 const crown=add(fl,new THREE.TorusGeometry(.34,.035,6,12),gold,0,2.52,0);crown.rotation.x=Math.PI/2.1;
 for(let k=0;k<6;k++){
  const a=k/6*Math.PI*2;
  const sp=add(fl,new THREE.ConeGeometry(.045,.34,4),gold,Math.sin(a)*.34,2.68,Math.cos(a)*.34);
  sp.rotation.set(Math.cos(a)*.25,0,-Math.sin(a)*.25);
 }
 [-1,1].forEach(s=>{
  const e=add(fl,B(.085,.03,.02),new THREE.MeshBasicMaterial({color:col}),s*.085,2.25,.33);
  eyes.push(e);
 });

 // 4. 부유하는 6개의 고대 룬 석주(모노리스)
 [-1,1].forEach(s=>{
  for(let j=0;j<3;j++){
   const px=s*(.85+j*.32),py=1.55+j*.38,pz=-.22-j*.16;
   const mono=new THREE.Group();mono.position.set(px,py,pz);mono.rotation.z=-s*(.18+j*.1);fl.add(mono);
   add(mono,B(.2,.95-j*.12,.2),darkStone,0,0,0);
   add(mono,B(.23,.1,.23),gold,0,.38-j*.05,0);
   add(mono,B(.06,.45,.22),gem,0,0,0);
   frags.push({m:mono,y:py,ph:s*1.5+j*.9});
  }
 });

 // 5. 삼중 역회전 천체 아스트롤라베 고리
 const astro1=add(fl,new THREE.TorusGeometry(1.38,.032,6,28),gold,0,1.65,-.15);
 const astro2=add(fl,new THREE.TorusGeometry(1.66,.024,6,32),gem,0,1.65,-.15);
 const astro3=add(fl,new THREE.TorusGeometry(1.94,.02,6,36),gold,0,1.65,-.15);
 astro1.rotation.x=.45;astro2.rotation.y=.55;astro3.rotation.x=-.4;
 spins.push([astro1,'z',.55],[astro2,'x',-.7],[astro3,'y',.45]);

 // 6. 궤도 부유 수정
 const orb=new THREE.Group();orb.position.y=1.55;fl.add(orb);
 for(let k=0;k<8;k++){
  const a=k/8*Math.PI*2,r=1.22+(k%2)*.24,y=((k%3)-1)*.52;
  const sh=add(orb,new THREE.OctahedronGeometry(.15),gem,Math.sin(a)*r,y,Math.cos(a)*r);
  sh.scale.set(.5,1.7,.5);sh.rotation.set(Math.random(),Math.random()*3,Math.random());
  shards.push({m:sh,y});
 }

 // 7. 각 파편 고유의 절대 성물
 if(np.id==='crimson'){
  [-1,1].forEach(s=>{
   const h=add(fl,new THREE.ConeGeometry(.09,.62,6),mat(0xe0d6c0),s*.28,2.55,0);h.rotation.z=-s*.72;
  });
  const sw=new THREE.Group();sw.position.set(0,1.95,-.65);fl.add(sw);
  add(sw,B(.24,1.65,.045),steel,0,.25,0);
  add(sw,B(.07,1.4,.055),gem,0,.25,0);
  add(sw,new THREE.ConeGeometry(.17,.32,4),steel,0,1.22,0).rotation.y=Math.PI/4;
  add(sw,B(.68,.11,.11),gold,0,-.62,0);
  add(sw,S(.09,6,5),gem,0,-.62,.07);
  sw.rotation.z=.18;frags.push({m:sw,y:1.95,ph:2});
 }else if(np.id==='jade'){
  for(let k=0;k<7;k++){
   const a=k/7*Math.PI*2,c=add(fl,new THREE.ConeGeometry(.055,.42,5),gem,Math.sin(a)*.26,2.66,Math.cos(a)*.26);
   c.rotation.set(Math.cos(a)*.45,0,-Math.sin(a)*.45);
  }
  const sanctum=add(fl,new THREE.TorusGeometry(1.12,.03,6,24),gem,0,1.65,0);sanctum.rotation.x=Math.PI/2.2;
  spins.push([sanctum,'z',.9]);
 }else{
  const eyeCore=add(fl,new THREE.OctahedronGeometry(.22),gem,0,2.88,0);
  const eyeRing=add(fl,new THREE.TorusGeometry(.36,.025,6,18),gold,0,2.88,0);
  spins.push([eyeCore,'y',2.0],[eyeRing,'x',1.5]);
 }

 root.scale.setScalar(1.06);
 const light=new THREE.PointLight(col,1.8,9,2);light.position.set(0,2.1,1.6);root.add(light);
 const hit=add(root,C(1.35,1.35,3.4,8),new THREE.MeshBasicMaterial({visible:false}),0,1.7,0);hit.userData.i=i;
 return {root,fl,orb,spins,frags,shards,eyes,light,hit,r1,r2,rm,glow:0,face:0};
}
function buildMerchantOrdirs(np,i){
 const col=np.color,root=new THREE.Group(),fl=new THREE.Group();root.add(fl);
 const shell=mat(0x111517,{metalness:.72}),shell2=mat(0x252b2d,{metalness:.78}),membrane=mat(0x090b0d,{side:THREE.DoubleSide}),
  horn=mat(0x4e5552,{metalness:.62}),claw=mat(0x9aa09a,{metalness:.8}),trim=mat(0xa8843d,{metalness:.82}),gem=mat(col,{emissive:col,emissiveIntensity:2.2});
 const spins=[],frags=[],shards=[],eyes=[];
 // 괴물 상인의 검은 제단과 갈라진 룬
 add(root,C(1.35,1.42,.14,8),mat(0x210f18),0,.07,0);
 add(root,C(1.08,1.1,.17,8),trim,0,.09,0);
 const rm=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.78,side:THREE.DoubleSide});
 const r1=add(root,new THREE.RingGeometry(1.42,1.52,8),rm,0,.02,0);r1.rotation.x=-Math.PI/2;
 const r2=add(root,new THREE.RingGeometry(1.86,1.91,24),rm,0,.02,0);r2.rotation.x=-Math.PI/2;
 // 비틀린 다리와 갑각 몸통
 [-1,1].forEach(s=>{
  const leg=add(fl,C(.22,.34,1.45,7),shell,s*.28,.72,0);leg.rotation.z=s*.16;
  add(fl,new THREE.ConeGeometry(.28,.72,6),shell2,s*.38,.2,.02).rotation.z=s*.1;
  add(fl,new THREE.ConeGeometry(.18,.48,6),claw,s*.42,.02,.2).rotation.z=s*.08;
 });
 add(fl,C(.62,.78,1.45,8),shell,0,1.45,0);
 add(fl,C(.42,.58,1.1,8),shell2,0,1.75,.03);
 add(fl,B(.9,.16,.58),trim,0,1.1,.12);
 // 어깨 갑주와 길게 찢어진 팔
 [-1,1].forEach(s=>{
  add(fl,new THREE.ConeGeometry(.3,.5,6),shell2,s*.7,2.05,0).rotation.z=s*.5;
  const arm=add(fl,C(.16,.25,1.35,7),shell,s*.92,1.35,.02);arm.rotation.z=-s*.45;
  const hand=add(fl,S(.2,7,6),shell2,s*1.35,.8,.04);
  for(let k=0;k<3;k++){const c=add(fl,new THREE.ConeGeometry(.045,.42,5),claw,s*(1.27+k*.1),.48,.18-k*.08);c.rotation.z=s*.45;}
  add(fl,new THREE.ConeGeometry(.12,.65,6),horn,s*.62,2.32,.02).rotation.z=-s*.7;
 });
 // 뿔이 솟은 괴물 두상과 청록색 눈
 add(fl,S(.42,9,7),shell,0,2.55,.02);
 add(fl,new THREE.ConeGeometry(.48,.65,7),shell2,0,2.9,-.02).rotation.x=-.18;
 [-1,1].forEach(s=>{
  const h=add(fl,new THREE.ConeGeometry(.13,.72,6),horn,s*.28,3.05,.02);h.rotation.z=-s*.35;
  const e=add(fl,B(.095,.035,.035),new THREE.MeshBasicMaterial({color:col}),s*.14,2.6,.39);eyes.push(e);
 });
 // 박쥐처럼 찢어진 날개
 [-1,1].forEach(s=>{
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(s*1.35,.35);sh.lineTo(s*2.2,1.15);sh.lineTo(s*1.75,1.05);sh.lineTo(s*2.45,2.25);sh.lineTo(s*1.35,1.72);sh.lineTo(s*.78,2.75);sh.lineTo(s*.48,1.55);sh.lineTo(0,.8);sh.closePath();
  const wing=add(fl,new THREE.ShapeGeometry(sh),membrane,s*.35,1.25,-.28);wing.rotation.y=s*.12;
  const rib=add(fl,C(.035,.055,2.2,5),horn,s*1.15,2.05,-.22);rib.rotation.z=-s*.45;
 });
 // 상인의 보물 핵과 부유하는 거래 룬
 const core=add(fl,new THREE.OctahedronGeometry(.2),gem,0,1.62,.52);core.scale.set(.8,1.5,.8);spins.push([core,'y',1.5]);
 const orb=add(fl,new THREE.TorusGeometry(.42,.035,5,14),gem,0,1.65,.48);spins.push([orb,'z',-1.1]);
 const relic=add(fl,new THREE.OctahedronGeometry(.16),gem,.72,1.18,.15);frags.push({m:relic,y:1.18,ph:.8});
 const light=new THREE.PointLight(col,1.8,10,2);light.position.set(0,2.0,1.4);root.add(light);
 const hit=add(root,C(1.75,1.55,4.2,8),new THREE.MeshBasicMaterial({visible:false}),0,2.0,0);hit.userData.i=i;
 return {root,fl,orb:fl,spins,frags,shards,eyes,light,hit,r1,r2,rm,glow:0,face:0};
}
const NPC3D=NPCS.map((np,i)=>{const n=buildShard(np,i);n.root.position.set(np.x,0,1);n.face=Math.atan2(-np.x,7.6);sScene.add(n.root);return n;});
const ORDIRS3D=(()=>{const n=buildMerchantOrdirs(ORDIRS_NPC,3);n.root.position.set(0,0,1);n.root.visible=false;sScene.add(n.root);return n;})();
const getShopNpc=i=>i===3?ORDIRS_NPC:NPCS[i];
const OV={pos:new THREE.Vector3(0,2.35,8.6),look:new THREE.Vector3(0,1.45,1)};
const camPos=OV.pos.clone(),camLook=OV.look.clone(),camTP=OV.pos.clone(),camTL=OV.look.clone();
const Shop={sel:-1,hover:-1,tab:'전체',quiet:0};
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
function pickNpc(e){const r=shopR.domElement.getBoundingClientRect();
 mouse.x=((e.clientX-r.left)/r.width)*2-1;mouse.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(mouse,sCam);
 const hits=Game.mode==='run'?[ORDIRS3D.hit]:[NPC3D[Game.prepNpc].hit];
 const h=ray.intersectObjects(hits);return h.length?h[0].object.userData.i:-1;}
shopR.domElement.addEventListener('pointermove',e=>{
 if(Game.introMode){shopR.domElement.style.cursor='default';return;}
 const h=pickNpc(e);if(h!==Shop.hover){Shop.hover=h;if(h>=0)SFX.hover();}shopR.domElement.style.cursor=h>=0?'pointer':'default';});
shopR.domElement.addEventListener('pointerleave',()=>{Shop.hover=-1;});
shopR.domElement.addEventListener('click',e=>{
 if(Game.introMode)return;
 const h=pickNpc(e);SFX.click();if(h>=0){if(h!==Shop.sel)selectNpc(h);}else if(Shop.sel>=0)selectNpc(-1);});
function renderShopLabels(){
 const list=(Game.mode==='run'&&!Game.introMode)?[{np:ORDIRS_NPC,idx:3}]:[{np:NPCS[Game.prepNpc],idx:Game.prepNpc}];
 $('#labels').innerHTML=list.map(({np,idx})=>`<div class="nlabel" data-i="${idx}" style="--nc:${np.css}"><div class="ln">${np.name} · ${np.who}</div><div class="ls">${Game.introMode?np.sub+' · 3가지 축복 중 1택':np.sub+' · 클릭하여 거래'}</div></div>`).join('');
 $$('.nlabel').forEach(el=>{const i=+el.dataset.i;el.onmouseenter=()=>{Shop.hover=i;SFX.hover();};el.onmouseleave=()=>{if(Shop.hover===i)Shop.hover=-1;};el.onclick=()=>{if(Game.introMode)return;SFX.click();selectNpc(i);};});
}
function renderSanctumChoices(){
 const box=$('#sanctumChoices');
 const enterBtn=$('#btnEnter');
 if(enterBtn)enterBtn.disabled=!!Game.introMode&&Game.sanctumPicked==null;
 if(!Game.introMode){box.style.display='none';box.innerHTML='';return;}
 const np=NPCS[Game.prepNpc];
 const slots=[
  {left:56,top:118,w:260},
  {left:475,top:426,w:330},
  {left:964,top:118,w:260}
 ];
 box.style.display='block';
 box.innerHTML=(Game.sanctumPool||[]).map((it,i)=>{
  const pos=slots[i];
  const picked=Game.sanctumPicked===i;
  const dim=Game.sanctumPicked!=null&&!picked;
  return `<div class="sanctum-choice cham ${picked?'picked':''} ${dim?'dim':''}" data-idx="${i}" style="left:${pos.left}px;top:${pos.top}px;width:${pos.w}px;--nc:${np.css}">
   <div style="display:flex;align-items:center;gap:8px">
    <div class="ico" style="width:40px;height:40px;font-size:22px;--cc:${np.css}">${it.icon}</div>
    <div style="flex:1;min-width:0">
     <div style="font-weight:800;font-size:13.5px;color:#ffe49c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${it.name}</div>
     <span class="tag t-${it.cat}" style="margin:2px 0 0">${it.cat}</span>
    </div>
    ${picked?'<span style="font:800 12px \'Cinzel\';color:#ffe08a">✔ 선택됨</span>':''}
   </div>
   <div style="font-size:11.5px;line-height:1.4;color:#d9cdb4;margin-top:6px">${it.desc}</div>
  </div>`;
 }).join('');
 $$('.sanctum-choice',box).forEach(el=>{
  el.onmouseenter=()=>SFX.hover();
  el.onclick=()=>{
   if(Game.sanctumPicked!=null)return;
   const idx=+el.dataset.idx;
   const it=Game.sanctumPool[idx];
   if(!it)return;
   if(!canHold(it)){SFX.err();toast('소지품이 가득 찼습니다');return;}
   Game.sanctumPicked=idx;
   const e=invOf(it.id);if(e)e.n++;else Game.inv.push({id:it.id,n:1});
   SFX.pick();
   toast(`${it.icon} ${it.name} 축복을 받았습니다!`);
   $('#hint').textContent=`✔ [${it.name}] 선택 완료 · 우측 하단 '미로 탐색 시작'을 누르십시오`;
   renderInv();
   renderSanctumChoices();
  };
 });
}
renderShopLabels();
const _v=new THREE.Vector3();
function shopFrame(dt,t){
 braz.forEach(o=>{const f=.85+Math.sin(t*13+o.ph)*.12+Math.sin(t*21+o.ph*2)*.08;o.L.intensity=1.4*f;o.f1.scale.set(1,f*1.25,1);o.f2.scale.set(1,f*1.15,1);});
 gateMat.color.setHSL(.42+Math.sin(t*.6)*.02,.6,.27+Math.sin(t*2.1)*.04);gateLight.intensity=2.2+Math.sin(t*2.3)*.5;
 const isMerchant=Game.mode==='run'&&!Game.introMode;
 const activeList=isMerchant?[{n:ORDIRS3D,i:3,bob:false}]:[{n:NPC3D[Game.prepNpc],i:Game.prepNpc,bob:true}];
 activeList.forEach(({n,i,bob})=>{
  const act=Shop.sel===i?1:(Shop.hover===i?.7:0);n.glow+=(act-n.glow)*Math.min(1,dt*6);
  n.fl.position.y=bob?(.55+Math.sin(t*1.3+i*2)*.12+n.glow*.08):(Math.abs(Math.sin(t*2.2))*.03);
  n.root.rotation.y=n.face+Math.sin(t*.5+i)*.1;n.root.scale.setScalar(1+n.glow*.06);
  if(bob)n.orb.rotation.y=t*(.5+.15*i)*(i%2?-1:1);
  n.shards.forEach((s,k)=>s.m.position.y=s.y+Math.sin(t*1.7+k)*.08);
  n.frags.forEach(f=>f.m.position.y=f.y+Math.sin(t*1.1+f.ph)*.06);
  n.spins.forEach(([o,a,sp])=>o.rotation[a]=t*sp);
  n.r1.rotation.z=t*.4*(i%2?-1:1);n.r2.rotation.z=-t*.15;
  n.rm.opacity=.5+n.glow*.4+Math.sin(t*2+i)*.1;
  n.light.intensity=1.2+n.glow*1.8+Math.sin(t*3+i)*.15;
  const bl=Math.sin(t*.9+i*3)>.985?.1:1;n.eyes.forEach(e=>e.scale.y=bl);
 });
 const k=1-Math.exp(-dt*3.5);camPos.lerp(camTP,k);camLook.lerp(camTL,k);
 sCam.position.set(camPos.x+Math.sin(t*.25)*.12,camPos.y+Math.sin(t*.31)*.05,camPos.z);sCam.lookAt(camLook);
 const wp=wGeo.attributes.position.array;for(let i=0;i<WISP;i++){wp[i*3]+=dt*.12;if(wp[i*3]>11)wp[i*3]=-11;}wGeo.attributes.position.needsUpdate=true;
 const ep=sEmbGeo.attributes.position.array;for(let i=0;i<70;i++){ep[i*3+1]+=sEmbV[i]*dt;ep[i*3]+=Math.sin(t+i)*.003;if(ep[i*3+1]>5)ep[i*3+1]=0;}sEmbGeo.attributes.position.needsUpdate=true;
 $$('.nlabel').forEach(el=>{const idx=+el.dataset.i,np=getShopNpc(idx);
  _v.set(np.x,3.55+Math.sin(t*1.3+idx*2)*.1,1).project(sCam);
  el.style.transform=`translate(${(_v.x*.5+.5)*1280}px,${(-_v.y*.5+.5)*720}px) translate(-50%,-100%)`;el.style.filter=Shop.hover===idx?'brightness(1.5)':'';});
 shopR.render(sScene,sCam);
}

/* ============ CAMP 3D 장면 (어두운 화톳불 하나) ============ */
const campScene=new THREE.Scene();campScene.background=new THREE.Color(0x030201);campScene.fog=new THREE.FogExp2(0x030201,.055);
const campCam=new THREE.PerspectiveCamera(42,16/9,.1,80);campCam.position.set(0,3.7,10);campCam.lookAt(0,1.4,0);
campScene.add(new THREE.AmbientLight(0x120d09,.42));
const campKey=new THREE.PointLight(0xff6b26,2.2,13,2);campKey.position.set(0,2.3,1);campScene.add(campKey);
const campGround=new THREE.Mesh(new THREE.CircleGeometry(7,32),stoneMat(3.5,3.5,25));campGround.rotation.x=-Math.PI/2;campGround.position.y=-.02;campScene.add(campGround);
const campGlow=new THREE.Mesh(new THREE.CircleGeometry(4.5,32),new THREE.MeshBasicMaterial({color:0x42160a,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));campGlow.rotation.x=-Math.PI/2;campGlow.position.y=.01;campScene.add(campGlow);
const campFire=new THREE.Group();campScene.add(campFire);
for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const log=add(campFire,C(.16,.2,2.05,6),mat(0x28150d),Math.cos(a)*.34,.18,Math.sin(a)*.34);log.rotation.z=Math.PI/2;log.rotation.y=a;}
for(let i=0;i<9;i++){const a=i/9*Math.PI*2;add(campFire,C(.34,.48,.34,7),mat(0x201b18),Math.cos(a)*.82,.17,Math.sin(a)*.82);}
const campFlame1=add(campFire,new THREE.ConeGeometry(.68,1.65,8),new THREE.MeshBasicMaterial({color:0xff5a1f,transparent:true,opacity:.9}),0,1.05,0);
const campFlame2=add(campFire,new THREE.ConeGeometry(.38,1.15,7),new THREE.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.95}),0,1.35,.08);
const campFlame3=add(campFire,new THREE.ConeGeometry(.18,.72,6),new THREE.MeshBasicMaterial({color:0xffffd0,transparent:true,opacity:.9}),-.08,1.72,.1);
const campParticles=[];
for(let i=0;i<22;i++){const p=add(campFire,new THREE.SphereGeometry(.035,4,4),new THREE.MeshBasicMaterial({color:0xffb45a}),0,1.4,0);p.userData={a:Math.random()*Math.PI*2,r:.12+Math.random()*.34,y:.5+Math.random()*1.5,s:.15+Math.random()*.45};campParticles.push(p);}
function campFrame(dt,t){
 const f=.9+Math.sin(t*13)*.1+Math.sin(t*23)*.06;campFlame1.scale.set(1+Math.sin(t*5)*.08,f,1+Math.cos(t*4)*.08);campFlame2.scale.set(1.02,f*1.08,1);campFlame3.scale.set(1,f*1.12,1);campKey.intensity=1.9+f*.45;campGlow.material.opacity=.18+f*.06;
 campParticles.forEach((p,i)=>{const q=p.userData;q.a+=dt*(.4+i*.02);q.y+=dt*q.s;if(q.y>2.9)q.y=.45;p.position.set(Math.cos(q.a)*q.r,q.y,Math.sin(q.a)*q.r);p.scale.setScalar(.7+Math.sin(t*5+i)*.3);});
 campCam.position.x=Math.sin(t*.18)*.35;campCam.position.y=3.7+Math.sin(t*.27)*.08;campCam.lookAt(0,1.2,0);campR.render(campScene,campCam);
}

/* ============ COMBAT 3D 장면 (어둠의 심연 아레나) ============ */
const combatR=new THREE.WebGLRenderer({antialias:true});combatR.setClearColor(0x0f0a07);$('#combat3d').appendChild(combatR.domElement);
function resizeCombat(){combatR.setPixelRatio(pr());combatR.setSize(1280,720,false);}
const campR=new THREE.WebGLRenderer({antialias:true});campR.setClearColor(0x030201);$('#camp3d').appendChild(campR.domElement);
function resizeCamp(){campR.setPixelRatio(pr());campR.setSize(1280,720,false);campCam.aspect=1280/720;campCam.updateProjectionMatrix();}
function resizeAll(){resize3D();resizeRecruit();resizeShop();resizeBg();resizeCombat();resizeCamp();}
const cScene=new THREE.Scene();cScene.background=new THREE.Color(0x160e0a);cScene.fog=new THREE.FogExp2(0x160e0a,.042);
const cCam=new THREE.PerspectiveCamera(44,16/9,.1,60);
cCam.position.set(0,6.6,11.6);cCam.lookAt(0,1.25,-0.8);
cScene.add(new THREE.AmbientLight(0x5c4636,1.0));
cScene.add(new THREE.HemisphereLight(0x8a7a5a,0x1a100a,.55));
const cKey=new THREE.DirectionalLight(0xffdcb0,1.1);cKey.position.set(4,8,6);cScene.add(cKey);
const cRim=new THREE.PointLight(0xff7a3a,1.8,18,2);cRim.position.set(0,3,-5);cScene.add(cRim);
const cFloor=new THREE.Mesh(new THREE.PlaneGeometry(18,24),stoneMat(6,8,56));cFloor.rotation.x=-Math.PI/2;cScene.add(cFloor);
const cWall=new THREE.Mesh(new THREE.PlaneGeometry(18,8),stoneMat(6,3,44,'g'));cWall.position.set(0,3.5,-8.5);cScene.add(cWall);
const cTorches=[];
[[-4.2,-5.5],[4.2,-5.5],[-4.8,2.2],[4.8,2.2]].forEach(([x,z])=>{
 add(cScene,C(.36,.42,5.5,7),stoneMat(1,3,62),x,2.75,z);
 const tx=x>0?x-.45:x+.45;
 add(cScene,B(.12,.45,.12),mat(0x2a2420),tx,1.9,z+.1);
 const fl=add(cScene,new THREE.ConeGeometry(.12,.38,6),new THREE.MeshBasicMaterial({color:0xff943a}),tx,2.28,z+.1);
 const L=new THREE.PointLight(0xff8a3a,1.3,10,2);L.position.set(tx,2.4,z+.4);cScene.add(L);
 cTorches.push({L,fl,ph:Math.random()*9});
});
const ALLY_POS=[[-2.35,0,3.4],[0,0,3.85],[2.35,0,3.4]];
const ENEMY_POS=[[-2.35,0,-3.6],[0,0,-4.05],[2.35,0,-3.6]];
const cUnitGroup=new THREE.Group(),cFxGroup=new THREE.Group(),cArrowGroup=new THREE.Group(),cDeathLiquids=[];
cScene.add(cUnitGroup,cFxGroup,cArrowGroup);
const cSkillFlash=new THREE.PointLight(0xffffff,0,15,2);cSkillFlash.position.set(0,2,0);cScene.add(cSkillFlash);
const cSkillFxList=[];
const cCamBase={x:0,y:6.6,z:11.6,lx:0,ly:1.25,lz:-0.8};
const cShake={amp:0,t:0,dur:0};
const cFlashState={inten:0,t:0,dur:0};

function buildEnemyModel(en){
 const root=new THREE.Group(),body=new THREE.Group(),parts={body};
 root.add(body);
 const eShd=add(root,new THREE.CircleGeometry(en.id==='malakar'?.95:.62,16),new THREE.MeshBasicMaterial({color:0x050302,transparent:true,opacity:.48,depthWrite:false}),0,.015,0);
 eShd.rotation.x=-Math.PI/2;
 if(en.id==='malakar'){
  // 심연의 군주 말라카르: 고딕 흑요석 판금 · 갈비뼈 심장 코어 · 3갈래 군주 망토 · 2단 악마 뿔 왕관 · 부유 검날 후광
  const obs=mat(0x1b1228,{metalness:.68}),arm=mat(0x36204c,{metalness:.65}),trim=mat(0xd4a04a,{metalness:.84}),
   crim=mat(0xff3b2f,{emissive:0xff261b,emissiveIntensity:1.75}),viol=mat(0xb264ff,{emissive:0x9344ff,emissiveIntensity:1.45}),
   bone=mat(0xe2d6c2),capeM=mat(0x380c1e,{side:THREE.DoubleSide});
  add(body,C(.7,1.12,1.22,10),obs,0,.61,0);
  add(body,B(1.06,.18,.88),trim,0,1.16,0);
  add(body,B(.48,.96,.09),mat(0x5a142e),0,.68,.56);
  add(body,B(.14,.92,.1),trim,0,.68,.58);
  // 흉갑 & 갈비뼈 심연 갑주
  add(body,B(1.34,1.34,.84),arm,0,1.68,0);
  add(body,B(.98,1.02,.88),obs,0,1.7,.02);
  [-.24,0,.24].forEach(ry=>{
   [-1,1].forEach(s=>add(body,B(.42,.07,.12),trim,s*.36,1.72+ry,.43).rotation.z=-s*.24);
  });
  // 심연 심장 코어 + 회전 링 + 붉은 글로우
  const core=add(body,new THREE.OctahedronGeometry(.31),crim,0,1.74,.5);parts.core=core;
  const cRing=add(body,new THREE.TorusGeometry(.4,.035,5,14),trim,0,1.74,.47);parts.cRing=cRing;
  const cGl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xff3b2f,transparent:true,opacity:.68,blending:THREE.AdditiveBlending,depthWrite:false}));
  cGl.position.set(0,1.74,.55);cGl.scale.set(1.25,1.25,1);body.add(cGl);
  // 3갈래 군주의 망토
  const cape=new THREE.Group();cape.position.set(0,2.24,-.46);body.add(cape);parts.cape=cape;
  add(cape,B(1.56,.2,.2),trim,0,0,0);
  add(cape,B(.76,1.98,.06),capeM,0,-.98,-.04);
  add(cape,B(.8,.08,.07),trim,0,-1.94,-.04);
  [-1,1].forEach(s=>{
   const wf=add(cape,B(.42,1.82,.05),capeM,s*.56,-.9,-.01);wf.rotation.y=-s*.26;wf.rotation.z=s*.09;
  });
  // 거대 악마 견갑 + 3중 뿔 가시
  [-1,1].forEach(s=>{
   add(body,B(.6,.52,.78),arm,s*.88,2.2,0);
   add(body,B(.64,.12,.82),trim,s*.88,2.44,0);
   add(body,new THREE.OctahedronGeometry(.11),crim,s*.96,2.22,.36);
   add(body,new THREE.ConeGeometry(.16,.72,5),bone,s*1.04,2.66,0).rotation.z=-s*.42;
   add(body,new THREE.ConeGeometry(.1,.48,5),bone,s*.76,2.58,.2).rotation.z=-s*.24;
   add(body,new THREE.ConeGeometry(.09,.44,5),bone,s*.82,2.54,-.22).rotation.z=-s*.3;
  });
  // 군주 투구 · 5창 왕관 · 2단 휘어진 대악마 뿔
  const head=new THREE.Group();head.position.set(0,2.62,0);body.add(head);parts.head=head;
  add(head,B(.7,.74,.68),obs,0,0,0);
  add(head,B(.76,.14,.74),trim,0,.3,0);
  add(head,B(.46,.22,.1),arm,0,-.22,.34);
  [-1,1].forEach(s=>{
   add(head,B(.2,.095,.09),crim,s*.17,.07,.36);
   add(head,C(.1,.15,.46,6),bone,s*.4,.42,-.04).rotation.z=-s*.78;
   add(head,new THREE.ConeGeometry(.11,.54,6),bone,s*.64,.72,-.02).rotation.z=-s*.22;
   add(head,new THREE.ConeGeometry(.085,.42,4),trim,s*.26,.52,.22);
  });
  add(head,new THREE.ConeGeometry(.11,.54,4),trim,0,.56,.26);
  // 배후 이중 마법진 후광 + 부유 흑요석 검날 6개
  const halo=new THREE.Group();halo.position.set(0,2.56,-.52);body.add(halo);parts.halo=halo;
  add(halo,new THREE.TorusGeometry(.96,.05,6,22),viol,0,0,0);
  add(halo,new THREE.TorusGeometry(1.28,.03,5,24),crim,0,0,0);
  for(let k=0;k<6;k++){
   const a=k/6*Math.PI*2,sp=new THREE.Group();sp.position.set(Math.cos(a)*1.12,Math.sin(a)*1.12,0);sp.rotation.z=a-Math.PI/2;
   add(sp,new THREE.ConeGeometry(.1,.44,4),obs,0,.18,0);add(sp,new THREE.OctahedronGeometry(.11),viol,0,0,.02);halo.add(sp);
  }
  // 왼팔(심연 특이점 보주) & 오른팔(화염 심연 대검)
  const lArm=new THREE.Group();lArm.position.set(-.96,2.04,0);body.add(lArm);parts.armL=lArm;
  add(lArm,B(.36,.9,.36),obs,0,-.38,0);add(lArm,B(.4,.1,.4),trim,0,-.58,0);
  const lOrb=add(lArm,new THREE.OctahedronGeometry(.25),viol,0,-.95,.16);parts.orb=lOrb;
  add(lArm,new THREE.TorusGeometry(.34,.025,5,14),crim,0,-.95,.16).rotation.x=Math.PI/2.4;
  const rArm=new THREE.Group();rArm.position.set(.96,2.04,0);body.add(rArm);parts.armR=rArm;
  add(rArm,B(.38,.92,.38),obs,0,-.38,0);add(rArm,B(.42,.1,.42),trim,0,-.58,0);
  add(rArm,B(.76,.14,.16),trim,0,-.15,.38);
  add(rArm,B(.16,1.88,.09),obs,0,.62,.44);
  add(rArm,B(.32,1.76,.06),crim,0,.62,.44);
  add(rArm,new THREE.ConeGeometry(.22,.4,4),crim,0,1.7,.44).rotation.y=Math.PI/4;
  root.scale.setScalar(1.12);
 }else if(en.id==='cultist'){
  // 흑요석 광신도: 화려한 주교 예복 · 금실 스톨 · 주교관 뿔 두건 · 심연 마도서 · 이중 룬 주술 지팡이
  const robe=mat(0x521b34,{side:THREE.DoubleSide}),darkRobe=mat(0x2c0e1d,{side:THREE.DoubleSide}),
   gold=mat(0xe0b052,{metalness:.82}),obs=mat(0x25202e,{metalness:.58}),
   glow=mat(0xff5292,{emissive:0xff2e74,emissiveIntensity:1.75});
  add(body,C(.42,.74,1.18,10),robe,0,.59,0);
  add(body,C(.75,.75,.07,10),gold,0,.04,0);
  // 전면 3단 주교 스톨 & 금실 자수
  add(body,B(.38,1.02,.07),darkRobe,0,.6,.48);
  add(body,B(.15,.98,.08),gold,0,.6,.49);
  [-.14,.14].forEach(sx=>add(body,B(.04,.94,.08),gold,sx,.6,.49));
  // 상체 예복 & 금속 의식 흉갑
  add(body,B(.76,.76,.52),robe,0,1.28,0);
  add(body,B(.54,.54,.56),obs,0,1.3,0);
  add(body,B(.8,.13,.56),gold,0,.92,0);
  add(body,new THREE.OctahedronGeometry(.11),glow,0,1.34,.31);
  // 등 뒤 붉은 망토 & 은은한 의식 룬 후광 (어두운 배경과 분리)
  add(body,B(.88,1.38,.05),darkRobe,0,1.02,-.32).rotation.x=.12;
  add(body,B(.92,.06,.06),gold,0,.35,-.4).rotation.x=.12;
  const backRune=new THREE.Group();backRune.position.set(0,1.92,-.26);body.add(backRune);parts.halo=backRune;
  add(backRune,new THREE.TorusGeometry(.44,.024,5,16),glow,0,0,0);
  for(let k=0;k<4;k++){const a=k*Math.PI/2;add(backRune,new THREE.OctahedronGeometry(.065),gold,Math.cos(a)*.44,Math.sin(a)*.44,0);}
  // 뾰족 주교 견갑
  [-1,1].forEach(s=>{
   add(body,S(.25,8,6),obs,s*.48,1.56,0).scale.set(1.15,.85,1.1);
   add(body,B(.32,.07,.32),gold,s*.5,1.67,0).rotation.z=-s*.25;
   add(body,new THREE.ConeGeometry(.07,.28,5),gold,s*.58,1.82,0).rotation.z=-s*.45;
  });
  // 왼팔(펼쳐진 심연 마도서) & 오른팔
  const armL=new THREE.Group();armL.position.set(-.5,1.52,0);body.add(armL);parts.armL=armL;
  add(armL,B(.2,.6,.22),robe,0,-.26,.12);add(armL,B(.23,.08,.24),gold,0,-.46,.14);
  add(armL,B(.34,.06,.26),obs,0,-.54,.32).rotation.x=.35;
  add(armL,B(.28,.04,.2),glow,0,-.51,.33).rotation.x=.35;
  const armR=new THREE.Group();armR.position.set(.5,1.52,0);body.add(armR);parts.armR=armR;
  add(armR,B(.2,.6,.22),robe,0,-.26,.08);add(armR,B(.23,.08,.24),gold,0,-.46,.1);
  // 주교관 뿔 두건 & 흑요석 의식 가면 + 마젠타 안광
  const head=new THREE.Group();head.position.set(0,1.86,0);body.add(head);parts.head=head;
  add(head,S(.24,8,6),mat(0x140a10),0,0,.04);
  add(head,new THREE.ConeGeometry(.44,.86,8),robe,0,.28,-.02);
  add(head,new THREE.TorusGeometry(.3,.036,5,14),gold,0,.08,.04).rotation.x=Math.PI/2.2;
  add(head,B(.07,.54,.08),gold,0,.38,.2);
  [-1,1].forEach(s=>{
   add(head,new THREE.ConeGeometry(.065,.32,5),gold,s*.24,.34,.02).rotation.z=-s*.4;
   add(head,B(.12,.065,.06),glow,s*.1,.03,.27);
  });
  add(head,B(.34,.2,.07),obs,0,-.06,.25);
  // 주술 지팡이 · 이중 회전 링 · 심연 보주 + 글로우
  const staff=new THREE.Group();staff.position.set(.6,1.14,.24);body.add(staff);parts.staff=staff;
  add(staff,C(.045,.058,1.98,7),gold,0,0,0);
  add(staff,new THREE.TorusGeometry(.24,.035,6,14),gold,0,1.02,0);
  const orb=add(staff,new THREE.OctahedronGeometry(.18),glow,0,1.02,0);parts.orb=orb;
  const orbRing=add(staff,new THREE.TorusGeometry(.31,.026,5,14),gold,0,1.02,0);orbRing.rotation.x=Math.PI/2;
  parts.orbRing=orbRing;
  const sGl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xff4f8b,transparent:true,opacity:.72,blending:THREE.AdditiveBlending,depthWrite:false}));
  sGl.position.set(0,1.02,0);sGl.scale.set(.95,.95,1);staff.add(sGl);
 }else if(en.id==='stalker'){
  // 심연 추적자: 위압적인 심연 늑대/포식자 체형 · 벌어진 송곳니 턱 · 등줄기 발광 수정 가시 · 다관절 꼬리 · 이중 낫 클로
  const chit=mat(0x1f2b40,{metalness:.64}),plate=mat(0x3a5278,{metalness:.74}),trim=mat(0x6d8ec0,{metalness:.82}),
   fang=mat(0xe6eef5),eye=mat(0x56ecff,{emissive:0x1ed4ff,emissiveIntensity:1.9});
  // 역관절 뒷다리 + 3갈래 발톱
  [-1,1].forEach(s=>{
   add(body,B(.26,.44,.34),plate,s*.3,.54,-.06).rotation.x=-.42;
   add(body,B(.2,.46,.24),chit,s*.3,.24,.12).rotation.x=.32;
   add(body,B(.28,.12,.42),plate,s*.3,.06,.2);
   [-.08,0,.08].forEach(cx=>add(body,new THREE.ConeGeometry(.035,.18,4),fang,s*.3+cx,.06,.45).rotation.x=Math.PI/2);
  });
  // 근육질 웅크린 흉곽 · 가슴 심연 코어 · 5개 등줄기 수정 가시
  const torso=new THREE.Group();torso.position.set(0,.9,.14);torso.rotation.x=.48;body.add(torso);parts.torso=torso;
  add(torso,B(.76,.88,.56),chit,0,0,0);
  add(torso,B(.64,.66,.46),plate,0,.1,.12);
  add(torso,new THREE.OctahedronGeometry(.14),eye,0,.12,.36);
  for(let k=0;k<5;k++){
   const sp=add(torso,new THREE.ConeGeometry(.095-k*.01,.44-k*.05,4),k%2?eye:trim,0,.34-k*.18,-.32);
   sp.rotation.x=-1.15;
  }
  // 다관절 채찍 꼬리 + 에너지 낫 끝날
  const tail=new THREE.Group();tail.position.set(0,.66,-.24);body.add(tail);parts.tail=tail;
  add(tail,B(.15,.15,.45),chit,0,-.02,-.2).rotation.x=-.25;
  add(tail,B(.12,.12,.45),plate,0,.04,-.56).rotation.x=.22;
  add(tail,new THREE.ConeGeometry(.11,.54,4),eye,0,.16,-.92).rotation.x=-1.25;
  // 양팔 · 갑각 견갑 · 대형 이중 청록 낫 발톱
  [-1,1].forEach(s=>{
   const arm=new THREE.Group();arm.position.set(s*.48,1.12,.26);body.add(arm);
   if(s<0)parts.armL=arm;else parts.armR=arm;
   add(arm,S(.22,7,5),plate,0,.06,0);
   add(arm,B(.2,.52,.22),chit,0,-.22,.14).rotation.x=-.52;
   add(arm,B(.07,.72,.2),eye,0,-.5,.44).rotation.x=-.88;
   add(arm,B(.06,.6,.15),trim,s*.08,-.44,.36).rotation.x=-.88;
   add(arm,B(.05,.52,.12),eye,-s*.07,-.48,.42).rotation.x=-.82;
  });
  // 포식자 늑대 두개골 · 송곳니 턱 · 4안광 · 2쌍 칼날 뿔
  const head=new THREE.Group();head.position.set(0,1.34,.52);body.add(head);parts.head=head;
  add(head,new THREE.ConeGeometry(.38,.74,6),plate,0,.06,.18).rotation.x=1.44;
  add(head,B(.4,.16,.44),chit,0,-.1,.16).rotation.x=.16;
  [-1,1].forEach(s=>{
   add(head,B(.12,.07,.09),eye,s*.15,.06,.38);
   add(head,B(.07,.045,.06),eye,s*.18,.13,.24);
   add(head,new THREE.ConeGeometry(.035,.14,4),fang,s*.11,-.04,.46).rotation.x=Math.PI;
   add(head,new THREE.ConeGeometry(.075,.38,4),trim,s*.22,.22,-.08).rotation.x=-.65;
   add(head,new THREE.ConeGeometry(.055,.28,4),eye,s*.28,.12,-.16).rotation.x=-.85;
  });
  root.scale.setScalar(1.12);
 }else{
  // 가시 석상병: 다면체 거석 골렘 · 에메랄드 마력 균열 · 가시 수정 군집 · 등 뒤 석조 아치 · 해머 주먹
  const stone=mat(0x5a6556),darkStone=mat(0x384136),moss=mat(0x3e6b3a),gold=mat(0xa88f4c,{metalness:.65}),
   rune=mat(0x7aff90,{emissive:0x3be65c,emissiveIntensity:1.75});
  // 육중한 석주 다리 + 무릎 석판 + 발판
  [-1,1].forEach(s=>{
   add(body,B(.4,.6,.42),darkStone,s*.34,.3,0);
   add(body,B(.46,.22,.46),stone,s*.34,.44,.04);
   add(body,B(.48,.18,.54),stone,s*.34,.09,.05);
   add(body,B(.1,.22,.06),rune,s*.34,.34,.24);
  });
  // 거석 몸통 · 고대 룬 심장 · 마력 균열 · 등 뒤 모노리스 아치
  add(body,B(1.16,1.16,.72),stone,0,1.14,0);
  add(body,B(.96,.94,.76),darkStone,0,1.14,0);
  add(body,B(.98,.26,.76),moss,0,1.62,0);
  add(body,B(1.2,.12,.76),gold,0,.64,0);
  add(body,new THREE.TorusGeometry(.78,.11,5,12,Math.PI),stone,0,1.55,-.36);
  add(body,new THREE.TorusGeometry(.64,.035,4,12,Math.PI),rune,0,1.55,-.34);
  const core=add(body,new THREE.OctahedronGeometry(.28),rune,0,1.18,.41);parts.core=core;
  const coreFrame=add(body,new THREE.TorusGeometry(.36,.04,4,8),gold,0,1.18,.38);parts.cRing=coreFrame;
  const gGl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0x66ff80,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));
  gGl.position.set(0,1.18,.46);gGl.scale.set(1.0,1.0,1);body.add(gGl);
  // 비대칭 암반 견갑 + 에메랄드 가시 수정 군집
  [-1,1].forEach(s=>{
   add(body,B(.52,.48,.62),stone,s*.74,1.54,0);
   add(body,B(.54,.16,.64),moss,s*.74,1.76,0);
   add(body,new THREE.ConeGeometry(.12,.48,5),rune,s*.76,2.04,0).rotation.z=-s*.18;
   add(body,new THREE.ConeGeometry(.085,.34,5),stone,s*.94,1.88,.12).rotation.z=-s*.52;
   add(body,new THREE.ConeGeometry(.075,.32,5),rune,s*.64,1.94,-.16).rotation.z=s*.2;
  });
  // 거석 해머 팔 + 가시 주먹
  [-1,1].forEach(s=>{
   const arm=new THREE.Group();arm.position.set(s*.8,1.3,0);body.add(arm);
   if(s<0)parts.armL=arm;else parts.armR=arm;
   add(arm,B(.36,.44,.38),darkStone,0,-.22,.02);
   add(arm,new THREE.OctahedronGeometry(.14),rune,0,-.46,.04);
   add(arm,B(.48,.42,.5),stone,0,-.74,.1);
   add(arm,B(.5,.09,.52),gold,0,-.56,.1);
   add(arm,new THREE.ConeGeometry(.09,.28,4),stone,s*.24,-.78,.14).rotation.z=-s*Math.PI/2;
   add(arm,B(.14,.28,.08),rune,0,-.74,.36);
  });
  // 고대 석상 가면 머리 · 이끼 왕관 · T자 룬 바이저 · 석조 뿔
  const head=new THREE.Group();head.position.set(0,1.94,0);body.add(head);parts.head=head;
  add(head,B(.68,.58,.6),stone,0,0,0);
  add(head,B(.74,.14,.64),moss,0,.28,0);
  add(head,B(.5,.12,.09),rune,0,.06,.31);
  add(head,B(.12,.3,.09),rune,0,-.06,.31);
  [-1,1].forEach(s=>add(head,new THREE.ConeGeometry(.09,.3,5),stone,s*.36,.24,0).rotation.z=-s*.55);
  add(body,B(.12,.76,.06),rune,0,1.14,.38);
  add(body,B(.68,.07,.06),rune,0,1.14,.4);
 }
 root.userData.parts=parts;
 return root;
}

/* ============ UI 공통 ============ */
function toast(msg){const e=$('#toast');e.textContent=msg;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,1700);}
const badge=a=>`<span class="badge b-${a}">${a==='BOSS'?'군주':ATTR[a]}</span>`;
const STEPS=['TITLE','DRAFT','SHOP','MAP','COMBAT'];
$$('.steps').forEach(el=>{el.innerHTML=STEPS.map(s=>`<span class="step ${s===el.dataset.on?'on':''}">${s}</span>`).join('');});
function syncBtns(){
 const pct=SFX.on?Math.round(SFX.vol*100):0;
 $('#volRange').value=pct;
 $('#volVal').textContent=pct+'%';
 $('#cfgMuteBtn').textContent=SFX.on?'🔊 음소거 하기':'🔇 음소거 해제';
 const musicPct=Math.round(MUSIC_VOL*100);
 $('#musicVolRange').value=musicPct;
 $('#musicVolVal').textContent=musicPct+'%';
 $('#musicMuteBtn').textContent=MUSIC_ON?'🎵 음악 음소거 하기':'🎵 음악 음소거 해제';
 $$('.langBtn').forEach(b=>{b.style.boxShadow=b.dataset.lang===LANGUAGE.value?'inset 0 0 0 3px #ffe08a,0 0 10px rgba(255,224,138,.35)':'inset 0 0 0 2px #000';});
}
function applyGfx(){stage.classList.toggle('sharp',!GFX.retro);resizeAll();syncBtns();}
let adminECount=0;
function adminVolumeReady(){
 const soundValue=Number($('#volRange')?.value??Math.round(SFX.vol*100));
 const musicValue=Number($('#musicVolRange')?.value??Math.round(MUSIC_VOL*100));
 return soundValue===69&&musicValue===69;
}
function openAdminKeyPrompt(){
 if(!adminVolumeReady()){toast('사운드와 음악 음량을 모두 69%로 맞추십시오');return;}
 adminECount=0;
 $('#adminKeyInput').value='';$('#adminKeyError').textContent='';
 $('#adminKeyModal').style.display='flex';
 setTimeout(()=>$('#adminKeyInput')?.focus(),30);
}
function closeAdminKeyPrompt(){$('#adminKeyModal').style.display='none';}
function openAdminPanel(){
 closeAdminKeyPrompt();$('#cfgModal').style.display='none';
 $('#adminStateText').textContent=`${Game.state} · ${LANGUAGE.value==='ko'?'한국어':'English'}`;
 $('#adminPanelModal').style.display='flex';
}
function submitAdminKey(){
 const input=$('#adminKeyInput');
 if(input.value==='rladbsdn69'){SFX.click();openAdminPanel();}
 else{SFX.err();$('#adminKeyError').textContent='마스터키가 올바르지 않습니다.';input.select();}
}
$$('.cfgBtn').forEach(b=>b.onclick=()=>{SFX.click();adminECount=0;syncBtns();$('#cfgModal').style.display='flex';});
$('#cfgClose').onclick=()=>{SFX.click();adminECount=0;$('#cfgModal').style.display='none';};
$('#adminKeyCancel').onclick=()=>{SFX.click();closeAdminKeyPrompt();};
$('#adminKeySubmit').onclick=submitAdminKey;
$('#adminKeyInput').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitAdminKey();}if(e.key==='Escape'){e.preventDefault();closeAdminKeyPrompt();}};
$('#adminPanelClose').onclick=()=>{SFX.click();$('#adminPanelModal').style.display='none';};
function showBetaEndNotice(){
 const m=$('#betaEndModal');
 if(!m||Game.state!=='TITLE')return;
 m.style.display='flex';
 translatePage();
}
if($('#betaEndClose'))$('#betaEndClose').onclick=()=>{SFX.click();$('#betaEndModal').style.display='none';};
$$('.langBtn').forEach(b=>b.onclick=()=>{SFX.click();LANGUAGE.set(b.dataset.lang);syncBtns();translatePage();});
$('#cfgMuteBtn').onclick=()=>{SFX.toggle();syncBtns();if(SFX.on)SFX.click();};
$('#volRange').oninput=e=>{SFX.setVol(+e.target.value/100);syncBtns();};
$('#musicMuteBtn').onclick=()=>{MUSIC_ON=!MUSIC_ON;if(MUSIC_ON&&MUSIC_VOL<=0)MUSIC_VOL=.35;applyMusicVol();syncBtns();};
$('#musicVolRange').oninput=e=>{MUSIC_VOL=Math.max(0,Math.min(1,+e.target.value/100));MUSIC_ON=MUSIC_VOL>0;applyMusicVol();syncBtns();};
$('#btnApplicants').onclick=()=>{SFX.click();$('#applicantModal').style.display='flex';};
$('#applicantClose').onclick=()=>{SFX.click();$('#applicantModal').style.display='none';};
$('#heroInfoClose').onclick=()=>{SFX.click();$('#heroInfoModal').style.display='none';};
function revealHeroDetails(){
 $('#heroPreviewPanel').style.display='block';
 $('#detail').style.display='block';
 requestAnimationFrame(()=>{resize3D();});
}
function hideHeroDetails(){
 $('#heroPreviewPanel').style.display='none';
 $('#detail').style.display='none';
}

function renderGrid(){
 $('#grid').innerHTML=HEROES.map((h,i)=>{const pi=Game.party.indexOf(h.id);
  return `<div class="card ${i===Game.preview?'active':''} ${pi>=0?'sel':''} ${Game.hired&&pi<0?'out':''}" data-i="${i}">
   <div class="glyph g-${h.attr}">${h.glyph}</div>
   <div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px;color:#f4e6c0">${h.name}</div>
    <div style="font-size:10.5px;color:#a89a80;line-height:1.3;margin:1px 0 3px">${h.title}</div>${badge(h.attr)}<span class="applicant-odds">신청 확률 33.3%</span></div>
   ${pi>=0?`<div class="mark">✔ 합류</div>`:''}</div>`;}).join('');
 $$('.card').forEach(c=>{c.onmouseenter=()=>SFX.hover();c.onclick=()=>{if(Game.drawing)return;SFX.click();const i=+c.dataset.i;preview(i,true);$('#applicantModal').style.display='none';};});
}
function renderSlots(){
 $('#slots').innerHTML=[0,1,2].map(i=>{const h=heroOf(Game.party[i]);
  return h?`<div class="draft-scroll ${Game.drawing&&i===Game.party.length-1?'reveal':''}" style="cursor:pointer"><div style="font-size:10px;font-weight:800;letter-spacing:.12em">📜 합류</div><div style="font-size:22px">${h.glyph}</div><div style="font-weight:800">${h.name}</div><div style="font-size:10px">${ATTR[h.attr]}</div></div>`
   :`<div class="scroll-closed" style="cursor:default"><strong>📜</strong><div>미공개</div></div>`;}).join('');
 syncRecruitScrolls();
 $$('#slots .draft-scroll').forEach((el,i)=>{el.onclick=()=>{if(Game.drawing)return;const h=heroOf(Game.party[i]);if(!h)return;SFX.click();preview(HEROES.indexOf(h),true);};});
 $('#cnt').textContent=`${Game.party.length}/3`;
 const m={STR:0,VIT:0,AGI:0};Game.party.forEach(id=>m[heroOf(id).attr]++);
 $('#mix').textContent=Game.party.length?`힘 ${m.STR} · 체력 ${m.VIT} · 속도 ${m.AGI}`:'';
 $('#btnGo').disabled=!Game.hired;
 $('#btnGo').className='btn'+(Game.hired?'':' alt');
 $('#btnHire').disabled=Game.hired||Game.drawing;
 $('#btnHire').textContent=Game.drawing?'🎲 모집 중…':Game.hired?'✔ 고용 완료':'🎲 원정대 고용';
}
function renderDetail(h){
 const bar=(l,v,max,c)=>`<div style="display:flex;align-items:center;gap:8px;font-size:12px;margin:3px 0"><span style="width:34px;color:#b8a98c;font-weight:700">${l}</span>
  <div class="bar"><i style="width:${v/max*100}%;background:${c}"></i></div><span style="width:28px;text-align:right;font-weight:800">${v}</span></div>`;
 const sk=s=>`<div class="sec"><h4>${s.n}<span class="tag t-${s.t}">${s.t}</span><span style="float:right;font-size:11px;color:#a89a80">코스트 ${s.c}</span></h4><p>${s.d}</p></div>`;
 const infoHtml=`
  <button id="draftDetailsClose" class="btn alt hbtn" style="position:sticky;top:0;float:right;z-index:4;padding:3px 8px;font-size:10px">닫기</button>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
   <div><div class="hd" style="font-size:20px;font-weight:800">${h.name}</div><div style="font-size:11.5px;color:#a89a80">${h.role}</div></div>${badge(h.attr)}</div>
  <div style="background:rgba(0,0,0,.35);padding:6px 10px;margin-bottom:8px;border:1px solid #000">
   ${bar('HP',h.st.hp,150,'linear-gradient(90deg,#8a1f1f,#d84a3a)')}${bar('힘',h.st.str,10,'var(--str)')}${bar('체력',h.st.vit,10,'var(--vit)')}${bar('속도',h.st.agi,10,'var(--agi)')}${bar('행동 속도',h.st.spd,10,'#e2b857')}</div>
  <div class="sec" style="border-left-color:#c9a8ff"><h4>패시브 · ${h.passive.n}<span class="tag t-패시브">PASSIVE</span></h4><p>${h.passive.d}</p></div>
  ${h.skills.map(sk).join('')}
  <div class="sec" style="border-left-color:#ff7a5a;background:rgba(80,20,10,.35)"><h4>필살기 · ${h.ult.n}<span class="tag t-필살">ULT</span></h4><p>${h.ult.d}</p>
   <div style="margin-top:6px;font-size:11px;color:#a89a80">충전 게이지 &nbsp;${'<span class="pip"></span>'.repeat(5)}</div></div>`;
 $('#detail').innerHTML=infoHtml;$('#heroInfo').innerHTML=infoHtml.replace('id="draftDetailsClose"','');
 $('#draftDetailsClose').onclick=()=>{SFX.click();hideHeroDetails();};
 $('#vName').textContent=h.name;$('#vTitle').textContent=h.title+' · '+ATTR[h.attr]+' 속성';
}
function preview(i,reveal=false){Game.preview=(i+HEROES.length)%HEROES.length;const h=HEROES[Game.preview];renderGrid();renderSlots();renderDetail(h);showModel(h);if(reveal)revealHeroDetails();}
function stopRecruitWobble(){clearTimeout(hire.wobbleT);recruitWobbleUntil=0;}

/* 원정대 고용: 룰렛처럼 돌다가 한 명씩 확정 */
async function hire(){
 if(Game.hired||Game.drawing)return;
 Game.drawing=true;Game.party=[];renderSlots();SFX.go();recruitWobbleUntil=performance.now()+800;hire.wobbleT=setTimeout(stopRecruitWobble,800);
 const ids=['STR','VIT','AGI'].map(attr=>rnd(HEROES.filter(h=>h.attr===attr)).id);
 for(let s=0;s<3;s++){
  const id=ids[s],idx=HEROES.findIndex(h=>h.id===id);
  const pool=HEROES.map((h,i)=>i).filter(i=>!Game.party.includes(HEROES[i].id));
  for(let k=0;k<9;k++){
   if(Game.state!=='DRAFT'){Game.drawing=false;stopRecruitWobble();return;}
   Game.preview=rnd(pool);renderGrid();SFX.tick();await sleep(55+k*16);
  }
  if(Game.state!=='DRAFT'){Game.drawing=false;stopRecruitWobble();return;}
  Game.party.push(id);SFX.pick();preview(idx);await sleep(600);
 }
 stopRecruitWobble();Game.hired=true;Game.drawing=false;
 renderGrid();renderSlots();toast('원정대가 결성되었습니다!');
}

/* ============ 화면 전환 ============ */
function goto(s){
 const bm=$('#betaEndModal');if(bm&&s!=='TITLE')bm.style.display='none';
 syncTitleBgm(s==='TITLE');
 const f=$('#fade');f.style.opacity=1;
 setTimeout(()=>{
  $$('.screen').forEach(e=>e.classList.remove('on'));hideTip();
  if(s==='TITLE'){const title=$('#scTitle');title.classList.add('on');title.classList.remove('title-enter');void title.offsetWidth;title.classList.add('title-enter');$('#title3d').appendChild(bgR.domElement);bgKey='title';setState('TITLE');}
  else if(s==='DRAFT'){$('#scDraft').classList.add('on');setState('DRAFT');$('#heroPreviewPanel').style.display='none';$('#detail').style.display='none';resizeAll();preview(Game.preview);}
  else if(s==='MAP'){$('#scMap').classList.add('on');$('#map3d').appendChild(bgR.domElement);setState('MAP');enterMap();}
  else if(s==='COMBAT'){$('#scCombat').classList.add('on');setState('COMBAT');resizeAll();cCam.updateMatrixWorld(true);renderUnitBadges();}
  else{$('#scShop').classList.add('on');setState('TOWER_EXTERIOR');enterShop();}
  resizeAll();f.style.opacity=0;
 },380);
}

/* ============ SHOP UI ============ */
const invOf=id=>Game.inv.find(e=>e.id===id);
const ownedFull=it=>(e=>!!e&&(it.cat!=='1회용'||e.n>=MAX_STACK))(invOf(it.id));
const invSlotCount=()=>Game.inv.filter(e=>{const it=itemById(e.id);return it&&!isRelic(it);}).length;
const canHold=it=>{const e=invOf(it.id);return (e&&it.cat==='1회용')?e.n<MAX_STACK:isRelic(it)||invSlotCount()<MAX_SLOTS;};
const Say={t:null,cur:'',raw:''};
function say(text,speed=20){
 if(Say.cur===text)return;Say.cur=text;Say.raw=text;clearInterval(Say.t);const el=$('#say');el.textContent='';let i=0;
 const out=localizeText(text);
 Say.t=setInterval(()=>{i++;el.textContent=out.slice(0,i);if(i%3===0)SFX.tick();if(i>=out.length)clearInterval(Say.t);},speed);
}
function renderGold(fx){$$('.goldTxt').forEach(e=>e.textContent=Game.gold);if(fx)$$('.goldBox').forEach(g=>{g.classList.remove('spend','gain');void g.offsetWidth;g.classList.add(fx);});}
function renderParty(){
 const html=Game.party.map(id=>{const h=heroOf(id),cur=Game.hp[id]??h.st.hp;
  return `<div class="pchip"><div class="glyph g-${h.attr}" style="width:32px;height:38px;font-size:19px">${h.glyph}</div>
   <div style="flex:1;min-width:0"><div style="font-weight:800;font-size:12.5px;color:#f4e6c0;white-space:nowrap">${h.name} <span class="badge b-${h.attr}" style="font-size:9px;padding:0 4px">${h.attr}</span></div>
   <div class="hpb"><i style="width:${cur/h.st.hp*100}%"></i></div><div style="font-size:10px;color:#a89a80">HP ${cur}/${h.st.hp}</div></div></div>`;}).join('')||'<div style="font-size:12px;color:#8d7f68">편성된 영웅이 없습니다</div>';
 $('#shopParty').innerHTML=html;const mapParty=$('#mapParty');if(mapParty)mapParty.innerHTML=html;
}
function renderInv(){
	 const slotItems=Game.inv.filter(e=>{const it=itemById(e.id);return it&&!isRelic(it);});
	 const html=Array.from({length:MAX_SLOTS},(_,i)=>{const e=slotItems[i];if(!e)return '<div class="islot"></div>';
	  const it=itemById(e.id);
	  return `<div class="islot full c-${CAT_EN[it.cat]}" data-id="${it.id}"><span class="ii">${it.icon}</span>${e.n>1?`<span class="cn">×${e.n}</span>`:''}<span class="ck">${it.cat}</span></div>`;}).join('');
	 $$('.invSlots').forEach(c=>c.innerHTML=html);$$('.invCnt').forEach(c=>c.textContent=`${slotItems.length}/${MAX_SLOTS}`);
 $$('.islot.full').forEach(el=>{el.onmouseenter=ev=>showTip(el.dataset.id,ev);el.onmousemove=ev=>moveTip(ev);el.onmouseleave=hideTip;
  el.ondblclick=()=>{if(Game.state==='TOWER_EXTERIOR')sell(el.dataset.id);};});
}
function showTip(id,ev){const it=itemById(id),tip=$('#tip');
 tip.style.width='230px';tip.style.padding='8px 10px';tip.style.fontSize='12px';
 tip.innerHTML=`<div style="font-weight:800;color:#f4e6c0;font-size:13px">${it.icon} ${it.name}<span class="tag t-${it.cat}">${it.cat}</span></div>
  <div style="color:#cfc3aa;margin:3px 0">${it.desc}</div>${Game.state==='TOWER_EXTERIOR'?`<div style="font-size:11px;color:#8d7f68">더블클릭: 판매 (+${Math.floor(it.price/2)}G)</div>`:''}`;
 tip.style.display='block';moveTip(ev);}
let statusTipTimer=null;
function showStatusTip(text,ev){
 clearTimeout(statusTipTimer);
 const tip=$('#tip');
 statusTipTimer=setTimeout(()=>{tip.style.width='250px';tip.style.padding='8px 10px';tip.style.fontSize='12px';tip.innerHTML=`<div style="font-weight:800;color:#f4e6c0;font-size:13px">상태 효과</div><div style="color:#cfc3aa;margin-top:3px">${text}</div>`;tip.style.display='block';moveTip(ev);},1000);
}
function moveTip(ev){const r=stage.getBoundingClientRect(),tip=$('#tip'),hw=(tip.offsetWidth||230)/2;tip.style.left=Math.max(hw+10,Math.min(1270-hw,(ev.clientX-r.left)/SCALE))+'px';tip.style.top=((ev.clientY-r.top)/SCALE-14)+'px';}
function hideTip(){clearTimeout(statusTipTimer);statusTipTimer=null;$('#tip').style.display='none';}

function showCardTip(card,ev,slotIdx){
 if(!card)return;
 const tip=$('#tip');
 const tgLabel=card.tg==='enemy'?'적 1명':card.tg==='all'?'적 전체':card.tg==='ally'?'아군 1명':card.tg==='allies'?'아군 전체':'';
 const kindLabel=card.kind==='ult'?'필살기':'스킬';
 const statLabel=card.pow?` (${(card.stat||'str').toUpperCase()} ×${card.pow})`:card.flat?` (기본 ${card.flat})`:'';
 const starLabel=cardStarSummary(card);
 tip.style.width='320px';
 tip.style.padding='12px 15px';
 tip.style.fontSize='13.5px';
 tip.innerHTML=`<div style="font-weight:800;color:#ffe08a;font-size:15.5px">${card.glyph} ${card.n}<span class="tag t-${card.t}">${card.t}</span></div>
  <div style="font-size:12px;color:#b8a98c;margin-top:4px">${card.heroName} · ${kindLabel}${slotIdx!=null?` · 예약 ${slotIdx+1}번`:''}${tgLabel?` · 대상: ${tgLabel}`:''}</div>
  <div style="color:#e6dcc3;margin:6px 0 4px;line-height:1.5">${card.d}${statLabel}</div>${starLabel?`<div style="color:#ffe08a;margin:5px 0 4px;line-height:1.45">${starLabel}</div>`:''}
  <div style="font-size:11.5px;color:#8d7f68">${slotIdx!=null?'길게 눌러 정보 확인 · 짧게 클릭: 예약 취소':'길게 눌러 정보 확인 · 짧게 클릭: 대상/예약'}</div>`;
 tip.style.left='640px';
 tip.style.top='545px';
 tip.style.display='block';
}

function starMultiplier(card){return 1+Math.max(0,(card?.star||1)-1)*.35;}
function fmtStarValue(value,mult,kind='number'){
 const scaled=kind==='percent'?Math.round(value*mult*100):Math.round(value*mult*10)/10;
 return kind==='percent'?`${scaled}%`:String(scaled);
}
function cardStarSummary(card){
 const star=Math.min(3,card?.star||1);
 if(star<=1)return '';
 const m=starMultiplier(card), parts=[];
 if(card.pow)parts.push(`${(card.stat||'str').toUpperCase()} ×${card.pow} → ×${fmtStarValue(card.pow,m)}`);
 if(card.flat)parts.push(`피해 ${card.flat} → ${fmtStarValue(card.flat,m)}`);
 for(const [key,label] of [['heal','회복'],['shd','보호막'],['shdAll','전체 보호막'],['spdUp','속도'],['cnt','반격'],['defDown','방어 감소'],['wk','약화'],['psn','중독'],['bld','출혈'],['venom','맹독'],['allyUlt','필살기 충전'],['aliveBonus','생존 적 추가 피해']]){
  if(card[key])parts.push(`${label} ${card[key]} → ${fmtStarValue(card[key],m)}`);
 }
 if(card.reflect)parts.push(`반사 ${Math.round(card.reflect*100)}% → ${fmtStarValue(card.reflect,m,'percent')}`);
 if(card.taunt)parts.push(`도발 ${card.taunt}턴 → ${fmtStarValue(card.taunt,m)}턴`);
 return `★${star} 강화: ${parts.length?parts.join(' · '):'효과 강화'}`;
}

let lpTimer=null,lpTriggered=false;
function bindLongPressCard(el,getCard,onShortClick,slotIdx){
 const clearLp=()=>{if(lpTimer){clearTimeout(lpTimer);lpTimer=null;}};
 el.addEventListener('pointerdown',ev=>{
  if(ev.button!==undefined&&ev.button!==0&&ev.pointerType==='mouse')return;
  lpTriggered=false;
  clearLp();
  const pt={clientX:ev.clientX,clientY:ev.clientY};
  lpTimer=setTimeout(()=>{
   lpTriggered=true;
   SFX.hover();
   showCardTip(getCard(),pt,slotIdx);
  },420);
 });
 el.addEventListener('pointerup',ev=>{
  const wasLong=lpTriggered;
  clearLp();
  if(wasLong){
   lpTriggered=false;
   setTimeout(hideTip,1400);
   return;
  }
  hideTip();
  if(onShortClick)onShortClick(ev);
 });
 el.addEventListener('pointercancel',()=>{clearLp();lpTriggered=false;hideTip();});
 el.addEventListener('pointerleave',()=>{clearLp();if(lpTriggered){lpTriggered=false;hideTip();}});
 el.addEventListener('contextmenu',ev=>{ev.preventDefault();});
}
function cardCanMerge(a,b){return a&&b&&a.kind==='skill'&&b.kind==='skill'&&a.heroId===b.heroId&&a.n===b.n&&(a.star||1)===(b.star||1);}
function mergeHandCards(sourceUid,targetUid){
 const si=Combat.hand.findIndex(c=>c.uid===sourceUid),ti=Combat.hand.findIndex(c=>c.uid===targetUid);
 if(si<0||ti<0||si===ti)return false;
 const source=Combat.hand[si],target=Combat.hand[ti];
 if(!cardCanMerge(source,target))return false;
 const star=Math.min(3,(source.star||1)+1);
 const merged={...target,star,uid:cardUid++,_fusion:true};
 Combat.hand.splice(Math.max(si,ti),1);Combat.hand.splice(Math.min(si,ti),1,merged);
 SFX.ult();toast(`${merged.n} ★${star} 합성!`);
 return true;
}
function autoMergeHand(){
 let merged=false;
 while(true){
  let pair=null;
  for(let i=0;i<Combat.hand.length&&!pair;i++)for(let j=i+1;j<Combat.hand.length;j++){
   if(cardCanMerge(Combat.hand[i],Combat.hand[j])){pair=[Combat.hand[i].uid,Combat.hand[j].uid];break;}
  }
  if(!pair||!mergeHandCards(pair[0],pair[1]))break;
  merged=true;
 }
 return merged;
}
function bindHandCard(el,uid,onShortClick){
 bindLongPressCard(el,()=>Combat.hand.find(c=>c.uid===uid),onShortClick);
}
function renderTabs(){
 const np=getShopNpc(Shop.sel);if(!np)return;
 const pool=np.id==='ordirs'?ITEMS:ITEMS.filter(i=>i.npc===np.id);
 const cnt=c=>pool.filter(i=>c==='전체'||i.cat===c).length;
 $('#tabs').innerHTML=['전체',...CATS].map(c=>`<button class="tab ${Shop.tab===c?'on':''}" data-c="${c}">${c} <span>${cnt(c)}</span></button>`).join('');
}
let lastRow=null;
function renderItems(){
 const np=getShopNpc(Shop.sel);if(!np)return;
 const pool=np.id==='ordirs'?ITEMS:ITEMS.filter(i=>i.npc===np.id);
 const list=pool.filter(i=>Shop.tab==='전체'||i.cat===Shop.tab);lastRow=null;
 $('#items').innerHTML=list.length?list.map(it=>{
  const full=ownedFull(it),poor=!full&&Game.gold<it.price,e=invOf(it.id);
  const lab=full?(it.cat==='1회용'?'최대':'보유'):it.price+'G';
  return `<div class="item c-${CAT_EN[it.cat]} ${full?'own':''}" data-id="${it.id}">
   <div class="ico">${it.icon}</div>
   <div style="flex:1;min-width:0"><div class="inm">${it.name}<span class="tag t-${it.cat}">${it.cat}</span>${e&&it.cat==='1회용'?`<span class="have">보유 ${e.n}/${MAX_STACK}</span>`:''}</div><div class="idesc">${it.desc}</div></div>
   <button class="btn buy ${poor?'poor':''}" ${full?'disabled':''} data-id="${it.id}">${lab}</button></div>`;}).join('')
  :'<div style="padding:30px;text-align:center;color:#8d7f68;font-size:13px">이 분류의 물건은 취급하지 않습니다.</div>';
}
function selectNpc(i,snap){
 Shop.sel=i;Shop.tab='전체';const open=i>=0;
 $('#shopPanel').classList.toggle('show',open);$('#hint').style.display=open?'none':'block';$('#labels').classList.toggle('hide',open);
 if(open){const np=getShopNpc(i);$('#shopPanel').style.setProperty('--nc',np.css);
  $('#npcName').textContent=np.name+' · '+np.who;$('#npcSub').textContent=np.sub;
  renderTabs();renderItems();Say.cur='';say(np.greet);
  camTP.set(np.x+1.3,1.7,6.4);camTL.set(np.x+1.3,1.35,1);
 }else{camTP.copy(OV.pos);camTL.copy(OV.look);}
 if(snap){camPos.copy(camTP);camLook.copy(camTL);}
}
function buy(id){
 const it=itemById(id),np=getShopNpc(Shop.sel);if(!it||!np)return;
 if(ownedFull(it)){SFX.err();return;}
 if(Game.gold<it.price){SFX.err();say(np.poor);renderGold('spend');Shop.quiet=performance.now()+2800;return;}
 if(!canHold(it)){SFX.err();say(np.full);Shop.quiet=performance.now()+2800;return;}
 Game.gold-=it.price;
 const e=invOf(id);if(e)e.n++;else Game.inv.push({id,n:1});
 SFX.coin();Say.cur='';say(rnd(np.buy));Shop.quiet=performance.now()+2800;
 renderGold('spend');renderInv();renderItems();toast(`${it.icon} ${it.name} 구매 (−${it.price}G)`);
}
function sell(id){
 const it=itemById(id),e=invOf(id);if(!e)return;const v=Math.floor(it.price/2);
 e.n--;if(e.n<=0)Game.inv.splice(Game.inv.indexOf(e),1);Game.gold+=v;
 SFX.drop();hideTip();toast(`${it.name} 판매 (+${v}G)`);renderGold('gain');renderInv();if(Shop.sel>=0)renderItems();
}
function enterShop(){
 hideTip();$('#ovMaze').style.display='none';
 const run=Game.mode==='run',intro=!!Game.introMode;
 const isMerchant=run&&!intro;
 $('#btnBackDraft').style.display=run?'none':'';
 $('#btnEnter').textContent=intro?'🚪 미로 탐색 시작 ▶':run?'◀ 지도로 돌아가기':'미로로 진입 ▶';
 $('#shopTitle').textContent=intro?'LABYRINTH SANCTUM · 미로 심층 성소':isMerchant?'WANDERING MERCHANT · 떠돌이 상인':'TOWER ENTRANCE · 미로 입구';
 $('#shopSubTitle').textContent=intro?'미로 안에서 고대의 수호자 파편을 조우했습니다':isMerchant?'떠돌이 상인 오르디르스와 거래하십시오':'수호자의 파편과 거래하십시오';
 $('#hint').textContent=intro?'▼ 세 가지 성소의 축복 중 하나를 선택하십시오 ▼':isMerchant?'▼ 떠돌이 상인 오르디르스를 클릭하여 대화하십시오 ▼':'▼ 수호자의 파편을 클릭하여 대화하십시오 ▼';
 if(intro){
  if(!Game.sanctumPool){
   const np=NPCS[Game.prepNpc];
   const npcItems=ITEMS.filter(i=>i.npc===np.id&&isRelic(i));
   const others=ITEMS.filter(i=>i.npc!==np.id&&isRelic(i)).sort(()=>Math.random()-.5);
   Game.sanctumPool=[...npcItems,...others].slice(0,3).sort(()=>Math.random()-.5);
   Game.sanctumPicked=null;
  }
 }else{
  Game.sanctumPool=null;
  Game.sanctumPicked=null;
 }
 NPC3D.forEach((n,i)=>{
  const show=!isMerchant&&i===Game.prepNpc;
  n.root.visible=show;
  if(show){n.root.position.set(0,0,1);n.face=0;NPCS[i].x=0;}
 });
 ORDIRS3D.root.visible=isMerchant;
 renderShopLabels();
 selectNpc(-1,true);renderParty();renderInv();renderGold();
 renderSanctumChoices();
}
function openOverlay(){
 SFX.go();
 $('#ovParty').innerHTML=Game.party.map(id=>{const h=heroOf(id);
  return `<div class="slot full cham" style="height:96px;cursor:default"><div style="font-size:30px">${h.glyph}</div><div style="font-weight:800;font-size:15px">${h.name}</div><div>${badge(h.attr)}</div></div>`;}).join('');
 $('#ovInv').innerHTML=Game.inv.length?Game.inv.map(e=>{const it=itemById(e.id);return `${it.icon} ${it.name}${e.n>1?' ×'+e.n:''} <span class="tag t-${it.cat}">${it.cat}</span>`;}).join(' &nbsp;·&nbsp; '):'<span style="color:#8d7f68">구매한 아이템이 없습니다.</span>';
 $('#ovGold').textContent=`남은 골드 ${Game.gold}G (미로로 이월됩니다)`;
 $('#ovMaze').style.display='flex';
}

/* ============ MAP: 생성 / 렌더 ============ */
function genEnemies(n){const sc=[1,1.35,1.8][n.act??actOf(n.f)],el=n.type==='ELITE';
 const mk=e=>({...e,hp:Math.round(e.hp*sc*(el?1.5:1)),atk:Math.round((e.atk||8)*sc*(el?1.25:1)),elite:el});
 if(n.type==='BOSS')return [mk(ENEMIES[0]),{...BOSS},mk(ENEMIES[1])];
 return [0,1,2].map(()=>mk(rnd(ENEMIES)));}
const MAP_WEIGHTS=[['BATTLE',42],['EVENT',17],['TREASURE',8],['SHOP',9],['REST',11],['ELITE',13]];
function rollMapType(f){
 const ws=MAP_WEIGHTS.filter(w=>w[0]!=='ELITE'||f>=2);
 let x=Math.random()*ws.reduce((a,w)=>a+w[1],0);
 for(const w of ws){x-=w[1];if(x<=0)return w[0];}
 return 'BATTLE';
}
function createMapNode(map,act,f,type,x,y){
 const idx=map.seq++;
 const n={id:`a${act}f${f}n${idx}`,act,f,r:idx,type,next:[],x,y};
 if(['BATTLE','ELITE','BOSS'].includes(type))n.en=genEnemies(n);
 if(type==='EVENT')n.ev=rnd(EVENTS);
 map.all.push(n);
 map.by[n.id]=n;
 return n;
}
function expandMapFrom(map,fromNode){
 if(!map||!fromNode||fromNode.next.length)return;
 const act=fromNode.act;
 if(fromNode.type==='START'){
  const count=ri(3,4),gap=count===3?255:235;
  for(let i=0;i<count;i++){
   const x=Math.round(622+(i-(count-1)/2)*gap+ri(-12,12));
   const y=FLOORY[0]+ri(-8,8);
   const n=createMapNode(map,act,0,'BATTLE',x,y);
   fromNode.next.push(n.id);
  }
  return;
 }
 if(fromNode.f>=0&&fromNode.f<5){
  const nextF=fromNode.f+1,count=ri(2,3),gap=225,halfSpan=(count-1)*gap/2;
  const cx=Math.max(140+halfSpan,Math.min(1104-halfSpan,fromNode.x));
  for(let i=0;i<count;i++){
   const x=Math.round(cx+(i-(count-1)/2)*gap+ri(-14,14));
   const y=FLOORY[nextF]+ri(-8,8);
   const n=createMapNode(map,act,nextF,rollMapType(nextF),x,y);
   fromNode.next.push(n.id);
  }
  return;
 }
 if(fromNode.f===5){
  const boss=createMapNode(map,act,6,'BOSS',622,FLOORY[6]);
  fromNode.next.push(boss.id);
 }
}
function expandCurrentMapNode(){
 const R=Game.run;if(!R||!R.map)return;
 const cur=R.map.by[R.cur];if(!cur)return;
 if(cur.type==='BOSS'&&R.act>cur.act){
  const nextStart=R.map.by[`a${R.act}start`];
  if(nextStart){
   R.cur=nextStart.id;R.cleared.add(nextStart.id);R.path.push(nextStart.id);R.floor=0;
   mapPan={x:0,y:-770};
   expandMapFrom(R.map,nextStart);
  }
  return;
 }
 expandMapFrom(R.map,cur);
}
function genMap(){
 const map={all:[],by:{},seq:0};
 for(let act=0;act<3;act++){
  const entry={id:`a${act}start`,act,f:-1,r:2,type:'START',next:[],x:622,y:FLOORY[0]};
  map.all.push(entry);
  map.by[entry.id]=entry;
 }
 expandMapFrom(map,map.by.a0start);
 return map;
}
function startRun(){
 Game.mode='run';Game.introMode=true;Game.hp={};Game.party.forEach(id=>Game.hp[id]=heroOf(id).st.hp);
 const map=genMap();
 Game.run={map,cur:'a0start',cleared:new Set(['a0start']),path:['a0start'],floor:0,act:0,bn:0,campBuffs:{},stats:{battles:0,rooms:0,damage:0,kills:0}};
 mapPan={x:0,y:-770};
 $('#ovMaze').style.display='none';SFX.go();goto('TOWER_EXTERIOR');
}
function mapAct(){return Game.run.act??0;}
function enterMap(){
 const R=Game.run;bgKey=mapAct()+1;hideTip();closeModal();
 renderMap();renderParty();renderInv();renderGold();defaultInfo();
 if(R.bn!=null){banner(R.bn);R.bn=null;}
}
function banner(a){const b=$('#actBanner');b.innerHTML=`<div class="b1">${ACTS[a].n}</div><div class="b2">${ACTS[a].t}</div>`;b.classList.remove('go');void b.offsetWidth;b.classList.add('go');SFX.go();}
let mapPan={x:0,y:-250},mapDrag=null,mapMoved=false;
let mapPawnMoving=false;
function applyMapPan(){const t=`translate(${mapPan.x}px,${mapPan.y}px)`;$('#lines').style.transform=t;$('#nodes').style.transform=t;$('#mapFigures3d').style.transform=t;}
function positionMapFigures(){
 const R=Game.run;if(!R||!R.map)return;const n=R.map.by[R.cur];if(!n)return;
 const x=n.type==='BOSS'?622:n.x,y=n.type==='START'?n.y+170:n.y;
 $('#mapFigures3d').innerHTML=`<div class="map-pawn red" style="left:${x-32}px;top:${y}px"><i></i></div><div class="map-pawn green" style="left:${x}px;top:${y}px"><i></i></div><div class="map-pawn blue" style="left:${x+32}px;top:${y}px"><i></i></div>`;
}
const mapBoard=$('#mapBoard');
mapBoard.addEventListener('pointerdown',e=>{mapDrag={x:e.clientX,y:e.clientY,px:mapPan.x,py:mapPan.y};mapMoved=false;});
mapBoard.addEventListener('pointermove',e=>{if(!mapDrag)return;const dy=(e.clientY-mapDrag.y)/SCALE;if(Math.abs(dy)>4){if(!mapMoved)mapBoard.setPointerCapture(e.pointerId);mapMoved=true;mapBoard.classList.add('dragging');}mapPan.x=0;mapPan.y=mapDrag.py+dy;applyMapPan();});
mapBoard.addEventListener('pointerup',e=>{if(!mapDrag)return;mapDrag=null;mapBoard.classList.remove('dragging');if(mapBoard.hasPointerCapture(e.pointerId))mapBoard.releasePointerCapture(e.pointerId);});
mapBoard.addEventListener('pointercancel',()=>{mapDrag=null;mapBoard.classList.remove('dragging');});
function renderMap(){
 const R=Game.run,M=R.map,cur=M.by[R.cur];
 const a=mapAct();
 const mapX=n=>n.type==='BOSS'?622:n.x;
 $('#zones').innerHTML=`<div class="zone z${a}" style="left:0;width:${MW}px"><div class="zt">${ACTS[a].n} · ${ACTS[a].t}</div><div class="zs">${ACTS[a].s}</div></div>`;
 const visible=M.all.filter(n=>n.act===a);
 const av=new Set(cur.next.filter(id=>!R.cleared.has(id)));
 const start=M.by[`a${a}start`]||M.by.a0start;
 const marker=start?`<div class="node guardian-cur guardian-marker" style="left:${mapX(start)}px;top:${start.y+170}px"><span>✦</span><span class="guardian-marker-label">현재 위치</span></div>`:'';
 const trail=(a,b)=>{const i=R.path.indexOf(a);return i>=0&&R.path[i+1]===b;};
 const lines=[];
 const ord={dim:1,trail:2,open:3};
 visible.forEach(from=>from.next.forEach(bid=>{const to=M.by[bid];if(!to||to.act!==a)return;
  const cls=trail(from.id,bid)?'trail':(from.id===R.cur&&av.has(bid))?'open':'dim';
  const x1=mapX(from),y1=from.type==='START'?from.y+170:from.y,x2=mapX(to),y2=to.y,cy=(y1+y2)/2;
  const d=`M ${x1} ${y1} C ${x1} ${cy} ${x2} ${cy} ${x2} ${y2}`;
  const mx=(x1+x2)/2,my=(y1+y2)/2,ang=Math.atan2(.75*(y2-y1),1.5*(x2-x1))*180/Math.PI;
  lines.push({cls,s:`<g class="mpath ${cls}" data-from="${from.id}" data-to="${bid}" data-ord="${ord[cls]}"><path class="mline-bg ${cls}" d="${d}"/><path class="mline ${cls}" d="${d}"/><path class="marrow ${cls}" d="M -8 -6.5 L 8 0 L -8 6.5 L -3.5 0 Z" transform="translate(${mx.toFixed(1)},${my.toFixed(1)}) rotate(${ang.toFixed(1)})"/></g>`});}));
 $('#lines').innerHTML=lines.sort((p,q)=>ord[p.cls]-ord[q.cls]).map(l=>l.s).join('');
 applyMapPan();
 $('#nodes').innerHTML=visible.map(n=>{const T=NT[n.type];
  const st=n.id===R.cur?'cur':R.cleared.has(n.id)?'done':av.has(n.id)?'avail':'lock';
  if(n.type==='START')return '';
  return `<button class="node ${st} t-${n.type}" data-id="${n.id}" style="left:${mapX(n)}px;top:${n.y}px"><span>${T.ic}</span>${st==='done'?'<span class="ck">✔</span>':''}</button>
   <div class="nl ${st}" style="left:${mapX(n)}px;top:${n.y+(n.type==='BOSS'?56:36)}px">${T.n}</div>`;}).join('')+marker;
 positionMapFigures();
 $('#mapSub').textContent=`${ACTS[a].n} · ${ACTS[a].t} — 현재 ${R.floor}/6층 · 경로를 선택하십시오`;
}
function animateMapFiguresTo(n,done){
 const pawns=$$('#mapFigures3d .map-pawn');if(!pawns.length){done();return;}
 const x=n.type==='BOSS'?622:n.x,y=n.y,dx=[-32,0,32];mapPawnMoving=true;
 pawns.forEach((p,i)=>{p.style.transition='left .58s cubic-bezier(.22,1,.36,1),top .58s cubic-bezier(.22,1,.36,1)';p.style.left=`${x+dx[i]}px`;p.style.top=`${y}px`;});
 setTimeout(()=>{pawns.forEach(p=>p.style.transition='');mapPawnMoving=false;done();},620);
}
function defaultInfo(){const el=$('#nodeInfo');if(!el)return;el.innerHTML=`<div class="hd" style="font-size:13px;margin-bottom:3px">◆ 미로 안내</div><div style="font-size:11.5px;line-height:1.5;color:#b9ad94">밝게 빛나는 방만 선택할 수 있습니다. 노드에 마우스를 올리면 정보를 볼 수 있습니다.</div>`;}
function nodeInfo(n){const T=NT[n.type];
 const el=$('#nodeInfo');if(!el)return;
 el.innerHTML=`<div style="display:flex;gap:8px;align-items:flex-start"><div class="ico" style="--cc:#aaa">${T.ic}</div>
  <div style="min-width:0"><div class="inm">${T.n}<span class="tag" style="background:#9a9ea5">${n.f}층</span></div>
  <div class="idesc" style="-webkit-line-clamp:3;margin-top:2px">${T.d}</div>
  ${n.en?`<div style="margin-top:2px;font-size:15px">${n.en.map(e=>e.glyph).join(' ')}</div>`:''}</div></div>`;}
function highlightMapPaths(id){
 const svg=$('#lines');if(!svg)return;
 const ps=$$('.mpath',svg);
 if(!id){
  ps.forEach(p=>p.classList.remove('hi','mute'));
  ps.sort((a,b)=>(+a.dataset.ord||0)-(+b.dataset.ord||0)).forEach(p=>svg.appendChild(p));
  return;
 }
 ps.forEach(p=>{const hit=p.dataset.from===id||p.dataset.to===id;p.classList.toggle('hi',hit);p.classList.toggle('mute',!hit);if(hit)svg.appendChild(p);});
}
$('#nodes').onmouseover=e=>{const b=e.target.closest('button.node');const n=b?Game.run?.map?.by?.[b.dataset.id]:null;if(n){nodeInfo(n);highlightMapPaths(n.id);}};
$('#nodes').onmouseout=e=>{const r=e.relatedTarget;if(!r||!r.closest||!r.closest('.node')){defaultInfo();highlightMapPaths(null);}};
$('#nodes').onclick=e=>{if(mapMoved){mapMoved=false;return;}if(mapPawnMoving)return;const b=e.target.closest('.node');if(!b||!b.classList.contains('avail'))return;SFX.click();const n=Game.run.map.by[b.dataset.id];b.style.borderColor='#ff2a4a';b.style.boxShadow='0 0 14px rgba(255,42,74,.9)';animateMapFiguresTo(n,()=>{if(['BATTLE','ELITE','BOSS'].includes(n.type)){advance(n);startCombat(n);}else nodeModal(n);});};

/* ============ MAP: 모달 / 노드 처리 ============ */
let MA={};
function modal(html,acts){$('#mapModalBody').innerHTML=html;MA=acts||{};$('#mapModal').style.display='flex';}
function closeModal(){$('#mapModal').style.display='none';$('#mapModal').classList.remove('run-abandon-overlay','camp-mode');}
$('#mapModal').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;SFX.click();const f=MA[b.dataset.act];f&&f(b);});
const mHead=(ic,t,sub)=>`<div class="hd" style="font-size:23px;display:flex;align-items:center;gap:10px"><span style="font-size:30px">${ic}</span>${t}</div><div style="font-size:12px;color:#a89a80;margin:4px 0 12px">${sub}</div>`;
const btnRow=(...b)=>`<div style="display:flex;gap:10px;margin-top:16px">${b.join('')}</div>`;
const mBtn=(act,txt,flex=1,alt=true,extra='')=>`<button class="btn ${alt?'alt':''}" data-act="${act}" style="flex:${flex};${extra}">${txt}</button>`;
const enemyChip=e=>`<div class="slot full cham" style="height:104px;cursor:default;gap:2px"><div style="font-size:30px">${e.glyph}</div><div style="font-weight:800;font-size:13px;text-align:center">${e.elite?'💀 ':''}${e.n}</div><div>${badge(e.attr)}</div><div style="font-size:11px;color:#c9bb98">HP ${e.hp}</div></div>`;
const hpRows=()=>Game.party.map(id=>{const h=heroOf(id),cur=Game.hp[id],st=campStats(h);return `<div class="pchip" style="flex:none"><div class="glyph g-${h.attr}" style="width:32px;height:38px;font-size:19px">${h.glyph}</div><div style="flex:1"><div style="font-weight:800;font-size:12.5px">${h.name}</div><div class="hpb"><i style="width:${cur/st.maxHp*100}%"></i></div><div style="font-size:10px;color:#a89a80">HP ${cur}/${st.maxHp}</div></div></div>`;}).join('');

function advance(n){
 const R=Game.run,before=mapAct();
 if(R.cur===n.id&&R.cleared.has(n.id))return;
 R.cur=n.id;R.cleared.add(n.id);R.path.push(n.id);R.floor=n.f;
 R.act=n.act??R.act;
 R.stats.rooms=R.path.length-1;
     if(n.f===6&&n.type==='BOSS'&&n.act<2)R.act=n.act+1;
 const after=mapAct();if(after!==before)R.bn=after;
}
function finish(){closeModal();expandCurrentMapNode();enterMap();}

function nodeModal(n){
 const T=NT[n.type],sub=`${ACTS[n.act??actOf(n.f)].n} · ${n.f}층 — ${T.d}`;
 if(['BATTLE','ELITE','BOSS'].includes(n.type)){
  modal(mHead(T.ic,n.type==='BOSS'?'심연의 군주 말라카르':n.type==='ELITE'?'정예 전투':'전투',sub)+
   `<div style="display:flex;gap:10px">${n.en.map(enemyChip).join('')}</div>`+
   btnRow(mBtn('back','◀ 돌아가기'),mBtn('fight','⚔ 전투 시작',2,false)),{back:closeModal,fight:b=>{b.style.borderColor='#ff2a4a';b.style.boxShadow='0 0 14px rgba(255,42,74,.9)';setTimeout(()=>{advance(n);closeModal();startCombat(n);},180);}});
 }else if(n.type==='REST'){
  $('#mapModal').classList.add('camp-mode');
  const campIntro=`<div class="camp-head">${mHead('🔥','야영지',`${sub} · 화톳불 앞에서 다음 행동을 선택하십시오.`)}<div style="font-size:13px;line-height:1.7;color:#d9cdb4">어두운 미로 한가운데 작은 화톳불이 타오르고 있습니다.</div></div>`;
  modal(campIntro+`<div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px">${hpRows()}</div>`+
   `<div class="camp-actions">${mBtn('back','◀ 돌아가기',1,true)}${mBtn('rest','🔥 휴식 · 전원 HP +35%',2,false)}${mBtn('train','✦ 한 명 강화 · 공/체/방 +소폭',2,false)}</div>`,
   {back:closeModal,rest:()=>{advance(n);healAll(.35);SFX.pick();toast('🔥 모든 아군이 체력을 회복했습니다');finish();},train:()=>{
    const heroes=Game.party.map(id=>{const h=heroOf(id),st=campStats(h);return `<button class="camp-hero" data-act="campHero" data-id="${id}"><div style="font-size:22px">${h.glyph}</div><b>${h.name}</b><div style="font-size:11px;color:#bcae95;margin-top:3px">HP ${Game.hp[id]}/${st.maxHp} · 공격 ${st.str} · 방어 ${st.def}</div></button>`;}).join('');
    modal(campIntro+`<div style="font-size:13px;color:#ffe08a;margin-bottom:8px;text-align:center">강화할 아군 한 명을 선택하십시오. 힘·최대 체력·방어력이 모두 증가합니다.</div><div class="camp-heroes">${heroes}</div>`+`<div class="camp-actions">${mBtn('campBack','◀ 선택지로 돌아가기',1,true)}</div>`,
     {campBack:()=>nodeModal(n),campHero:b=>{const id=b.dataset.id;Game.run.campBuffs=Game.run.campBuffs||{};const old=Game.run.campBuffs[id]||{str:0,hp:0,def:0};Game.run.campBuffs[id]={str:old.str+1,hp:old.hp+10,def:old.def+1};const st=campStats(heroOf(id));Game.hp[id]=Math.min(st.maxHp,(Game.hp[id]??st.maxHp)+10);advance(n);SFX.pick();toast(`${heroOf(id).name}의 힘·체력·방어력이 강화되었습니다`);finish();}});
   }});
 }else if(n.type==='SHOP'){
  modal(mHead(T.ic,'떠돌이 상점',sub)+`<div style="font-size:13px;line-height:1.7">길목에 떠돌이 상인 <b style="color:#ffe08a">오르디르스</b>가 봇짐을 풀고 기다리고 있습니다.<br>현재 골드 <b style="color:#ffe08a">${Game.gold}G</b></div>`+
   btnRow(mBtn('back','◀ 돌아가기'),mBtn('go','💰 거래하러 간다',2,false)),
   {back:closeModal,go:()=>{advance(n);closeModal();goto('TOWER_EXTERIOR');}});
 }else if(n.type==='TREASURE'){
  modal(mHead(T.ic,'봉인된 보물 상자',sub)+`<div style="font-size:13px;line-height:1.7">먼지 쌓인 철제 상자가 놓여 있습니다. 자물쇠는 이미 삭아 있습니다.</div>`+
   btnRow(mBtn('back','◀ 돌아가기'),mBtn('open','📦 상자를 연다',2,false)),
   {back:closeModal,open:()=>{advance(n);const g=ri(20,35);Game.gold+=g;SFX.coin();renderGold('gain');relicModal(n,'📦 상자가 열렸다',`골드 +${g}G 획득! 상자 바닥에서 유물도 발견했습니다.`);}});
 }else if(n.type==='EVENT'){
  const E=n.ev;
  modal(mHead(T.ic,E.t,sub)+`<div style="font-size:13px;line-height:1.7;color:#d9cdb4">${E.d}</div>
   <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">${E.o.map((o,i)=>`<button class="btn alt" data-act="opt" data-i="${i}" ${o.need&&Game.gold<o.need?'disabled':''} style="text-align:left">${o.l}</button>`).join('')}</div>`+
   btnRow(mBtn('back','◀ 돌아가기')),
   {back:closeModal,opt:b=>{advance(n);const r=E.o[+b.dataset.i].f();renderGold();
    modal(mHead(T.ic,E.t,'결과')+`<div style="font-size:13px;line-height:1.7">${r.msg}</div><div style="display:flex;gap:8px;margin-top:10px">${hpRows()}</div>`+
     btnRow(r.relic?mBtn('relic','🎁 유물 선택',1,false):mBtn('next','계속 ▶',1,false)),
     {relic:()=>relicModal(n,'🎁 제단의 선물','유물 하나를 고르십시오.'),next:finish});}});
 }
}

function relicModal(n,title,sub,exactCount=null){
 let freeSlots=MAX_SLOTS-invSlotCount();
 const pool=[];
 for(const it of ITEMS.filter(i=>!ownedFull(i)&&canHold(i)).sort(()=>Math.random()-.5)){
  const takesSlot=!isRelic(it)&&!invOf(it.id);
  if(takesSlot&&freeSlots<=0)continue;
  pool.push(it);
  if(takesSlot)freeSlots--;
  if(pool.length>=(exactCount||3))break;
 }
 if(!pool.length){const g=15;Game.gold+=g;renderGold('gain');toast(`소지품이 가득 차 대신 골드 +${g}G`);finish();return;}
 const selected=[];
 const fixed=!!exactCount,need=fixed?pool.length:1,maxPick=fixed?pool.length:2;
 const cardStyle=fixed?' style="flex:0 1 250px"':'';
 const cards=pool.map(it=>`<div class="rcard c-${CAT_EN[it.cat]}" data-act="pick" data-id="${it.id}"${cardStyle}>
   <div class="ico" style="width:54px;height:54px;font-size:30px">${it.icon}</div>
   <div class="inm" style="justify-content:center">${it.name}</div><span class="tag" style="background:var(--cc);margin:0">${it.cat}</span>
   <div style="font-size:11.5px;line-height:1.45;color:#cfc3aa">${it.desc}</div></div>`).join('');
 const idleText=fixed?`유물 선택 (0/${need})`:'유물 선택 (1~2개)';
 const guide=fixed?`표시된 유물 ${need}개를 ${need>1?'모두 ':''}선택하여 획득하십시오.`:'유물은 1개 이상, 최대 2개까지 선택하십시오.';
 const take=`<button class="btn" data-act="take" disabled style="flex:1">${idleText}</button>`;
 modal(mHead('🎁',title,`${sub||''} · ${guide}`)+`<div style="display:flex;gap:12px${fixed?';justify-content:center':''}">${cards}</div>`+btnRow(take),
  {pick:b=>{const id=b.dataset.id,it=itemById(id);
    if(!it)return;
    const at=selected.indexOf(id);
    if(at>=0){selected.splice(at,1);b.classList.remove('selected');}
    else{
     if(selected.length>=maxPick){SFX.err();toast(`유물은 최대 ${maxPick}개까지 선택할 수 있습니다`);return;}
     if(!canHold(it)){SFX.err();toast('소지품이 가득 찼습니다');return;}
     selected.push(id);b.classList.add('selected');
    }
    const takeBtn=$('#mapModalBody').querySelector('[data-act="take"]');
    if(takeBtn){takeBtn.disabled=selected.length<need;takeBtn.textContent=selected.length>=need?`유물 ${selected.length}개 획득`:(fixed?`유물 선택 (${selected.length}/${need})`:'유물 선택 (1~2개)');}
   },
   take:()=>{if(selected.length<need){SFX.err();return;}
    let gained=0;selected.forEach(id=>{const it=itemById(id);if(!it||!canHold(it))return;const e=invOf(it.id);if(e)e.n++;else Game.inv.push({id:it.id,n:1});gained++;});
    if(!gained){SFX.err();toast('소지품이 가득 찼습니다');return;}
    SFX.pick();toast(`유물 ${gained}개 획득!`);finish();}});
}

function victory(){
 const R=Game.run;
 modal(`<div style="text-align:center"><div style="font-size:54px">👑</div>
  <div class="hd" style="font-size:30px;margin:6px 0">심연의 군주를 쓰러뜨렸다</div>
  <div style="font-size:13px;line-height:1.8;color:#d9cdb4;margin:10px 0">원정대는 미로의 끝에 도달했습니다.<br>치른 전투 <b style="color:#ffe08a">${R.stats.battles}회</b> · 남은 골드 <b style="color:#ffe08a">${Game.gold}G</b> · 소지품 ${Game.inv.length}개</div>
  <div style="display:flex;gap:8px;justify-content:center">${hpRows()}</div></div>`+
  btnRow(mBtn('title','◀ 타이틀로',1,false)),{title:()=>{closeModal();newGame();goto('TITLE');}});
 SFX.go();
}

function runResult(kind){
 const R=Game.run||{floor:0,path:[],stats:{battles:0,rooms:0,damage:0,kills:0}},s=R.stats||{};
 // 패배도 포기와 동일한 원정 종료 화면을 사용한다.
 const abandoned=kind==='abandon'||kind==='defeat';
 if(abandoned)newGame();
 const nextState=abandoned?'DRAFT':'TITLE';
 const resultAction=abandoned?'<button class="btn run-rehire" data-act="title">원정대 재고용</button>':btnRow(mBtn('title','◀ 타이틀로',1,false));
 if(abandoned)$('#mapModal').classList.add('run-abandon-overlay');
 modal(`<div class="run-result ${abandoned?'abandon-result':''}"><div class="run-skull">💀</div>
  <div class="hd" style="font-size:30px;margin:4px 0;color:#ff6b5b">${abandoned?'원정을 포기했습니다':'원정대가 쓰러졌습니다…'}</div>
  <div style="font-size:13px;line-height:1.8;color:#d9cdb4;margin:8px 0">${abandoned?'어둠 속에 원정 기록이 남았습니다.':'어둠의 심연 속에서 파티가 전멸했습니다.'}</div>
  <div class="run-record"><div>지난 방<b>${Math.max(s.rooms??0,(R.path?.length||1)-1)}</b></div><div>입힌 피해<b>${s.damage??0}</b></div><div>처치한 몹<b>${s.kills??0}</b></div></div>
  <div style="font-size:12px;color:#b9a894">완료한 전투 ${s.battles??0}회 · 도달 층수 ${R.floor}층</div>${abandoned?resultAction:''}</div>${abandoned?'':resultAction}`,
  {title:()=>{closeModal();newGame();goto(nextState);}});
 SFX.err();
}
function defeat(){runResult('defeat');}

/* ============ COMBAT (3D 전투 로직 & UI) ============ */
const Combat={node:null,turn:1,phase:'PLAYER',allies:[],enemies:[],hand:[],plans:[],sel:null,items:[],buffs:{dmgMult:1,bonusAtk:0},turnDone:{},busy:false,activeTarget:null,activeAction:null,dealAnim:false};
 let cardUid=1,cArrowMeshes=[],lastPlanLockedSlots=0;
const hasPassive=id=>Game.inv.some(e=>e.id===id);
const effSpd=u=>Math.max(1,(u.spd||5)+(u.st.spd||0));
const attrMult=(a,d)=>{
 if(!a||!d||d==='BOSS')return 1;
 if((a==='STR'&&d==='VIT')||(a==='VIT'&&d==='AGI')||(a==='AGI'&&d==='STR'))return 1.35;
 if((d==='STR'&&a==='VIT')||(d==='VIT'&&a==='AGI')||(d==='AGI'&&a==='STR'))return .8;
 return 1;
};

function makeHeroCards(h,includeUlt=false){
 const list=h.skills.map(sk=>({...sk,kind:'skill',heroId:h.id,heroName:h.name,glyph:h.glyph,attr:h.attr}));
 if(includeUlt)list.push({...h.ult,kind:'ult',t:'필살',heroId:h.id,heroName:h.name,glyph:h.glyph,attr:h.attr});
 return list;
}

function buildStartingHand(){
 const hand=[];
 Combat.allies.forEach(a=>{
  if(a.hp<=0)return;
  makeHeroCards(a.hero,false).forEach(c=>hand.push({...c,uid:cardUid++}));
 });
 return hand.slice(0,6);
}

function drawCards(cnt=99){
 const pool=[];
 const guaranteedUlts=[];
 Combat.allies.forEach(a=>{
  if(a.hp<=0)return;
  makeHeroCards(a.hero,a.ult>=5).forEach(c=>pool.push(c));
  if(a.ult>=5){
   const alreadyInHand=Combat.hand.some(h=>h.heroId===a.id&&h.kind==='ult');
   const alreadyQueued=Combat.plans.some(p=>p.card.heroId===a.id&&p.card.kind==='ult');
   if(!alreadyInHand&&!alreadyQueued){
    guaranteedUlts.push({...a.hero.ult,kind:'ult',t:'필살',heroId:a.id,heroName:a.name,glyph:a.glyph,attr:a.attr});
   }
  }
 });
 if(!pool.length&&!guaranteedUlts.length)return [];
 const added=[];
 for(const gUlt of guaranteedUlts){
  if(Combat.hand.length+added.length>=6)break;
  if(!added.some(x=>x.heroId===gUlt.heroId&&x.kind==='ult')){
   added.push({...gUlt,uid:cardUid++});
  }
 }
 let drawn=0;
 while(Combat.hand.length+added.length<6&&drawn<cnt){
  const cur=[...Combat.hand,...added];
  const ults=cur.filter(c=>c.kind==='ult');
  const cands=pool.filter(c=>c.kind!=='ult'||!ults.some(u=>u.heroId===c.heroId));
  const pick=rnd(cands.length?cands:pool);
  added.push({...pick,uid:cardUid++});drawn++;
 }
 return added;
}

async function dealCardsAnim(cards,clearFirst=false){
 if(clearFirst)Combat.hand=[];
 if(!cards||!cards.length){
  renderCombatUI();
  return;
 }
 Combat.dealAnim=true;
 Combat.busy=true;
 renderCombatUI();
 await sleep(100);
 for(let i=0;i<cards.length;i++){
  if(Game.state!=='COMBAT')break;
  const c={...cards[i],_deal:true};
  Combat.hand.push(c);
  autoMergeHand();
  SFX.tick();
  renderHand();
  setTimeout(()=>{delete c._deal;},460);
  await sleep(95);
 }
 await sleep(240);
 Combat.hand.forEach(c=>{delete c._deal;});
 Combat.dealAnim=false;
 Combat.busy=false;
 renderCombatUI();
}

function logC(msg){
 const el=$('#combatLog');
 if(!el)return;
 el.insertAdjacentHTML('beforeend',`<div>${msg}</div>`);
 el.scrollTop=el.scrollHeight;
}

function showCBanner(txt){
 const b=$('#cBanner');
 if(!b)return;
 b.querySelector('span').textContent=txt;
 b.classList.remove('go');
 void b.offsetWidth;
 b.classList.add('go');
}

function popText(u,txt,col='#fff'){
 if(!u||!u.mesh)return;
 _v.copy(u.mesh.position);
 _v.y+=2.1;
 _v.project(cCam);
 const x=(_v.x*.5+.5)*1280,y=(-_v.y*.5+.5)*720;
 const d=document.createElement('div');
 d.className='cpop';
 d.style.left=x+'px';
 d.style.top=y+'px';
 d.style.color=col;
 d.textContent=txt;
 $('#cPops').appendChild(d);
 setTimeout(()=>d.remove(),920);
}

function clearTargetArrows(){
 while(cArrowMeshes.length){
  const m=cArrowMeshes.pop();
  cArrowGroup.remove(m);
  disposeModel(m);
 }
}

function leaveDeathLiquid(u){
 if(!u||u.hp>0||u.deathLiquid||!u.mesh)return;
 const g=new THREE.Group();
 const puddle=new THREE.Mesh(new THREE.CircleGeometry(.62,14),new THREE.MeshBasicMaterial({color:0x050505,transparent:true,opacity:.9,depthWrite:false}));
 puddle.rotation.x=-Math.PI/2;puddle.scale.set(1.35,.7,1);puddle.position.set(u.mesh.position.x,.018,u.mesh.position.z);g.add(puddle);
 const slick=new THREE.Mesh(new THREE.CircleGeometry(.3,12),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.8,depthWrite:false}));
 slick.rotation.x=-Math.PI/2;slick.scale.set(1.7,.55,1);slick.position.set(.35,.02,-.12);g.add(slick);
 cFxGroup.add(g);cDeathLiquids.push(g);u.deathLiquid=true;
}

function clearDeathLiquids(){
 while(cDeathLiquids.length){const g=cDeathLiquids.pop();cFxGroup.remove(g);disposeModel(g);}
}

function clearSkillFx(){
 while(cSkillFxList.length){
  const it=cSkillFxList.pop();
  cFxGroup.remove(it.g);
  disposeModel(it.g);
 }
 cShake.amp=0;cShake.t=0;cShake.dur=0;
 cFlashState.inten=0;cFlashState.t=0;cFlashState.dur=0;
 cSkillFlash.intensity=0;
 cCam.position.set(cCamBase.x,cCamBase.y,cCamBase.z);
 cCam.lookAt(cCamBase.lx,cCamBase.ly,cCamBase.lz);
}

function burnDeadHeroCards(hero){
 if(!hero||hero.hp>0||hero._cardsBurned)return;
 hero._cardsBurned=true;
 const doomed=Combat.hand.filter(c=>c.heroId===hero.id);
 doomed.forEach(c=>{
  const el=$(`#cHand .ccard[data-uid="${c.uid}"]`),rect=el?.getBoundingClientRect();
  if(!el||!rect)return;
  const fx=el.cloneNode(true);fx.classList.add('card-burn-fx');
  fx.style.left=`${rect.left}px`;fx.style.top=`${rect.top}px`;fx.style.width=`${rect.width}px`;fx.style.height=`${rect.height}px`;
  document.body.appendChild(fx);setTimeout(()=>fx.remove(),720);
 });
 Combat.plans=Combat.plans.filter(p=>p.card.heroId!==hero.id);
 Combat.hand=Combat.hand.filter(c=>c.heroId!==hero.id);
 if(Combat.sel?.heroId===hero.id)Combat.sel=null;
 renderCombatUI();
}

function build3DArrow(from,to,hex){
 const g=new THREE.Group();
 const m=mat(hex,{emissive:hex,emissiveIntensity:1.15});
 const dx=to.x-from.x,dz=to.z-from.z;
 const dist=Math.hypot(dx,dz);
 if(dist<.25)return g;
 const ang=Math.atan2(dx,dz);
 const shaftLen=Math.max(.1,dist-.55);
 const shaft=add(g,B(.16,.07,shaftLen),m,0,.05,shaftLen/2);
 const head=add(g,new THREE.ConeGeometry(.24,.55,4),m,0,.06,shaftLen+.25);
 head.rotation.x=Math.PI/2;
 head.rotation.y=Math.PI/4;
 g.position.set(from.x,0,from.z);
 g.rotation.y=ang;
 return g;
}

function renderTargetArrows(){
 clearTargetArrows();
 if(Game.state!=='COMBAT'||Combat.phase!=='PLAYER')return;
 const pairs=[];
 Combat.plans.forEach(p=>{
  const u=Combat.allies.find(a=>a.id===p.card.heroId);
  if(!u||u.hp<=0||!u.mesh)return;
  const isAlly=p.card.tg==='ally'||p.card.tg==='allies';
  const col=isAlly?0x52c26e:0xe0493c;
  if(p.card.tg==='all'){
   Combat.enemies.forEach(e=>{if(e.hp>0&&e.mesh)pairs.push({from:u.mesh.position,to:e.mesh.position,col});});
  }else if(p.card.tg==='allies'){
   Combat.allies.forEach(a=>{if(a.hp>0&&a.mesh&&a!==u)pairs.push({from:u.mesh.position,to:a.mesh.position,col});});
  }else if(p.target&&p.target.hp>0&&p.target.mesh){
   pairs.push({from:u.mesh.position,to:p.target.mesh.position,col});
  }
 });
 pairs.forEach(({from,to,col})=>{
  const arr=build3DArrow(from,to,col);
  cArrowGroup.add(arr);
  cArrowMeshes.push(arr);
 });
}

function dealDamage(src,dst,raw,ignoreDef=false,rawFinal=false){
 if(!dst||dst.hp<=0)return 0;
 let dmg=raw;
 if(src&&!rawFinal){
  if(src.side==='ally'){
   dmg*=Combat.buffs.dmgMult||1; dmg+=Combat.buffs.bonusAtk||0;
   if(src.id==='kain'&&dst.hp/dst.maxHp<=.4)dmg*=1.3;
   if(src.id==='valen'){
    const missing=1-src.hp/src.maxHp; dmg*=Math.max(1.1,Math.min(4,1.1+missing*2.9));
   }
   if(src.id==='elara'){
    const gauge=Math.max(0,Math.min(5,Number(src.ult)||0));
    if(gauge>0){
     const bonus=gauge*.15;
     dmg*=1+bonus;
     popText(src,`마력 순환 +${Math.round(bonus*100)}%`,'#d8a8ff');
    }
   }
   if(src.st?.atkMult)dmg*=src.st.atkMult;
   if(src.st?.wk>0)dmg*=.75;
   const mult=attrMult(src.attr,dst.attr); dmg*=mult;
   if(mult>1&&hasPassive('drum'))dmg*=1.1;
   if(src.id==='morgan'&&src._pierce){dmg*=dst.shd>0?4:2;}
   const critChance=hasPassive('sigil')?.1:0;
   if(critChance>0&&Math.random()<critChance){dmg*=1.5;popText(dst,'CRIT!','#ffe08a');}
  }
 }
 if(!ignoreDef&&dst.st&&dst.st.wk>0)dmg*=.75;
 if(!ignoreDef&&dst.st&&dst.st.defDown>0)dmg*=1.25;
 if(!ignoreDef&&dst.side==='ally'&&dst.def>0)dmg*=100/(100+dst.def*10);
 if(dst.side==='ally'){
  if(dst.id==='rian')dmg*=Math.max(.5,1-(dst.st.guardReduction||0));
  if(dst.id==='gaia'&&dst.shd>0)dmg*=.85;
  if(dst.shd>0&&hasPassive('thorn'))dmg*=.9;
 }
 dmg=Math.max(1,Math.round(dmg));
 const hpBefore=dst.hp, shieldBefore=dst.shd||0; let rem=dmg;
 if(dst.shd>0){const ab=Math.min(dst.shd,rem);dst.shd-=ab;rem-=ab;}
 if(rem>0){dst.hp=Math.max(0,dst.hp-rem);dst._damageTrailPct=Math.max(0,Math.min(100,hpBefore/dst.maxHp*100));dst._damageTrailUntil=performance.now()+700;}
 if(dst.side==='enemy'&&Game.run?.stats){Game.run.stats.damage+=dmg;if(dst.hp<=0)Game.run.stats.kills++;}
 SFX.hit(); popText(dst,`-${dmg}`,'#ff5e4d');
  if(src&&src.side==='ally'&&src.id==='morgan'){
   const rate=((dst.st?.bld||0)||(dst.st?.psn||0)||(dst.st?.venom||0))?.5:.3;
   const hl=Math.max(1,Math.round(dmg*rate));src.hp=Math.min(src.maxHp,src.hp+hl);popText(src,`+${hl}`,'#6fd48a');
  }
 if(dst.side==='ally'&&src&&src.hp>0){
  let thorns=0; if(dst.st?.reflect)thorns+=Math.round(dmg*dst.st.reflect); if(dst.id==='rian')thorns+=0; if(dst.st&&dst.st.cnt>0)thorns+=6;
  if(thorns>0){src.hp=Math.max(0,src.hp-thorns);popText(src,`반사 -${thorns}`,'#ffb35a');}
 }
 if(src?.side==='ally'&&src.hp<=0)burnDeadHeroCards(src);
 if(dst.id==='gaia'&&shieldBefore>0&&dst.shd<=0){dst.st.earthProtect=3;popText(dst,'대지의 보호','#b8ff83');}
 if(dst.side==='ally'&&dst.hp<=0)burnDeadHeroCards(dst);
 if(src?.side==='ally'&&src.id==='zephyr'&&src._zephyrCanSplash&&dst.side==='enemy'&&!rawFinal&&!src._zephyrSplashTriggered){
  src._zephyrSplashTriggered=true;
  const splash=Math.max(1,Math.round(dmg*.5));
  Combat.enemies.filter(e=>e.hp>0&&e!==dst).forEach(other=>dealDamage(src,other,splash,true,true));
 }
 return dmg;
}

 function planSlotCost(card){return card?.kind==='skill'?Math.max(1,Math.min(3,card.star||1)):1;}
 function usedPlanSlots(){return Combat.plans.reduce((sum,p)=>sum+planSlotCost(p.card),0);}
 function canPlanCard(card){return usedPlanSlots()+planSlotCost(card)<=3;}
 function lockedPlanSlots(){return Combat.plans.reduce((sum,p)=>sum+Math.max(0,planSlotCost(p.card)-1),0);}
 function reflowPlanSlots(){let slot=0;Combat.plans.forEach(p=>{p.slot=slot;slot+=planSlotCost(p.card);});}
 function skillLimitMessage(card){
  return (card.star||1)>=3?'3성 스킬 카드는 이번 턴에 1장만 사용할 수 있습니다': '2성 스킬 카드가 포함된 턴에는 스킬 카드를 2장까지 사용할 수 있습니다';
 }
 function selectCard(uid){
 if(Combat.busy||Combat.phase!=='PLAYER')return;
 const existingIdx=Combat.plans.findIndex(p=>p.card.uid===uid);
 if(existingIdx>=0){
  Combat.plans.splice(existingIdx,1);reflowPlanSlots();
  Combat.sel=null;
  SFX.drop();
  renderCombatUI();
  return;
 }
 const card=Combat.hand.find(c=>c.uid===uid);
 if(!card)return;
 const owner=Combat.allies.find(a=>a.id===card.heroId);
 if(!owner||owner.hp<=0){SFX.err();toast('행동할 수 없는 영웅입니다');return;}
 const ownerAlreadyPlanned=card.kind==='skill'&&Combat.plans.some(p=>p.card.heroId===card.heroId&&p.card.kind==='skill');
 if(ownerAlreadyPlanned){SFX.err();toast(`${owner.name}은(는) 이번 턴에 이미 스킬을 사용했습니다`);return;}
 if(!canPlanCard(card)){SFX.err();toast('이 카드는 남은 예약 슬롯보다 많은 슬롯을 차지합니다');return;}
 if(card.tg==='all'||card.tg==='allies'){
  const slotIdx=usedPlanSlots();
  Combat.plans.push({card,target:null,slot:slotIdx});
  Combat.sel=null;
  SFX.pick();
  animateCardEquip(card.uid,slotIdx);
  return;
 }
 if(Combat.sel&&Combat.sel.uid===uid){
  Combat.sel=null;
  SFX.click();
 }else{
  Combat.sel=card;
  SFX.click();
  toast(`${card.n}: 대상을 클릭하십시오`);
 }
 renderCombatUI();
}

function animateCardEquip(uid,slotIdx){
 const from=$(`#cHand .ccard[data-uid="${uid}"]`);const fromRect=from?.getBoundingClientRect();
 renderCombatUI();
 const to=$(`#cPlanSlots .pslot.filled[data-slot="${slotIdx}"]`);if(!fromRect||!to)return;
 const toRect=to.getBoundingClientRect(),fx=from.cloneNode(true);fx.classList.add('card-equip-fx');
 fx.style.left=`${fromRect.left}px`;fx.style.top=`${fromRect.top}px`;fx.style.width=`${fromRect.width}px`;fx.style.height=`${fromRect.height}px`;fx.style.opacity='1';
 document.body.appendChild(fx);const current=$(`#cHand .ccard[data-uid="${uid}"]`);if(current)current.style.visibility='hidden';
 requestAnimationFrame(()=>{fx.style.transform=`translate(${toRect.left-fromRect.left}px,${toRect.top-fromRect.top}px) scale(${Math.min(toRect.width/fromRect.width,toRect.height/fromRect.height)*.9}) rotate(8deg)`;fx.style.opacity='.15';});
 setTimeout(()=>fx.remove(),520);
}

function pickTarget(u){
 if(!Combat.sel||Combat.busy||Combat.phase!=='PLAYER')return;
 const c=Combat.sel;
 if(c.tg==='enemy'&&u.side!=='enemy'){SFX.err();toast('적 대상을 선택하십시오');return;}
 if(c.tg==='ally'&&u.side!=='ally'){SFX.err();toast('아군 대상을 선택하십시오');return;}
 if(c.kind==='skill'&&Combat.plans.some(p=>p.card.heroId===c.heroId&&p.card.kind==='skill')){Combat.sel=null;SFX.err();toast('이 캐릭터는 이번 턴에 이미 스킬을 사용했습니다');renderCombatUI();return;}
 if(!canPlanCard(c)){Combat.sel=null;SFX.err();toast('이 카드는 남은 예약 슬롯보다 많은 슬롯을 차지합니다');renderCombatUI();return;}
  const slotIdx=usedPlanSlots();Combat.plans.push({card:c,target:u,targetUid:u.uid,slot:slotIdx});
  Combat.sel=null;
  SFX.pick();
  animateCardEquip(c.uid,slotIdx);
}

function renderTurnOrder(){
 const el=$('#cTurnOrder');
 if(!el)return;
 const list=[];
 Combat.allies.forEach(a=>{if(a.hp>0)list.push({side:'ally',glyph:a.glyph,spd:effSpd(a),name:a.name});});
 Combat.enemies.forEach(e=>{if(e.hp>0)list.push({side:'enemy',glyph:e.glyph,spd:effSpd(e),name:e.name});});
  list.sort((a,b)=>b.spd-a.spd);
  el.innerHTML=`<div class="to-title">속도순</div>`+
  list.map((u,i)=>`<div class="to-item ${u.side} ${Combat.turnDone[u.uid]?'acted':''}"><span class="to-ord">${i+1}</span><div style="font-size:21px">${u.glyph}</div><span class="to-spd">⚡${u.spd}</span></div>`).join('');
}

function renderPlanSlots(){
 const el=$('#cPlanSlots');
 if(!el)return;
 const lockedSlots=lockedPlanSlots();
 if(lockedSlots>lastPlanLockedSlots)SFX.lock();
 lastPlanLockedSlots=lockedSlots;
 el.innerHTML=[0,1,2].map(i=>{
  const p=Combat.plans.find(plan=>(plan.slot??Combat.plans.indexOf(plan))===i);
  const occupied=Combat.plans.some(plan=>{const start=plan.slot??Combat.plans.indexOf(plan);return i>start&&i<start+planSlotCost(plan.card);});
  if(occupied)return `<div class="pslot locked"><div class="ps-lock">🔒</div><div style="font-size:10px">사용 불가</div></div>`;
  if(!p)return `<div class="pslot"><div class="ps-crest">${i+1}</div><div style="font-size:10px">예약 슬롯</div></div>`;
  const c=p.card;
  return `<div class="pslot filled" data-slot="${i}"><div style="font-size:10px;color:#bfae8a">${c.heroName}</div><div style="font-size:24px">${c.glyph}</div><div style="font-weight:800;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%">${c.n}</div></div>`;
 }).join('');
 $$('.pslot.filled',el).forEach(slotEl=>{
  const slot=+slotEl.dataset.slot;
  const plan=Combat.plans.find(p=>(p.slot??Combat.plans.indexOf(p))===slot);
  bindLongPressCard(slotEl,()=>plan?.card,()=>{
   if(Combat.busy||Combat.phase!=='PLAYER')return;
   const idx=Combat.plans.indexOf(plan);if(idx<0)return;
   Combat.plans.splice(idx,1);reflowPlanSlots();
   SFX.drop();
   renderCombatUI();
  },slot);
 });
}

function renderHand(){
 const el=$('#cHand');
 if(!el)return;
 $$('#cPlanPips .chand-pip').forEach((pip,i)=>pip.classList.toggle('on',i<usedPlanSlots()));
 const plannedUids=new Set(Combat.plans.map(p=>p.card.uid));
 el.innerHTML=Combat.hand.filter(c=>!plannedUids.has(c.uid)).map(c=>{
  const owner=Combat.allies.find(a=>a.id===c.heroId);
  const dead=!owner||owner.hp<=0;
  const locked=c.kind==='skill'&&Combat.plans.some(p=>p.card.heroId===c.heroId&&p.card.kind==='skill');
  const isSel=Combat.sel&&Combat.sel.uid===c.uid;
  const isPlan=plannedUids.has(c.uid);
  const attrCls=c.attr?`attr-${c.attr}`:'';
 const star=c.star>1?`<span class="cc-star">★${c.star}</span>`:'';
  const starLevel=Math.min(3,c.star||1);
  return `<div class="ccard star-${starLevel} ${attrCls} ${c.kind==='ult'?'ult':''} ${isSel?'sel':''} ${isPlan?'planned':''} ${dead?'off':''} ${locked?'locked':''} ${c._deal?'dealing':''} ${c._fusion?'fusion-in':''}" data-uid="${c.uid}">
   <div class="cc-wm">${c.glyph}</div>
   <div class="cc-top">
    <span class="cc-hero"><span class="cc-gl">${c.glyph}</span><span class="cc-hnm">${c.heroName}</span></span>
    <span class="cc-gem"></span>
   </div>
   <div class="cc-body">
    <div>
     <div class="cc-name">${c.n} ${star}</div>
     <div class="cc-tline"><span class="tag t-${c.t} cc-type">${c.t}</span><span class="cc-div"></span></div>
    </div>
     <div class="cc-desc">${c.d}${cardStarSummary(c)?`<br><span style="color:#ffe08a;font-size:10px">${cardStarSummary(c)}</span>`:''}</div>
   </div>
  </div>`;
 }).join('');
 $$('.ccard',el).forEach(cardEl=>{
  const uid=+cardEl.dataset.uid;
  bindHandCard(cardEl,uid,()=>{
   if(cardEl.classList.contains('off')||cardEl.classList.contains('locked')||Combat.dealAnim)return;
  selectCard(uid);
 });
 });
 $$('.ccard.fusion-in',el).forEach(cardEl=>{
  const uid=+cardEl.dataset.uid;
  setTimeout(()=>{cardEl.classList.remove('fusion-in');const card=Combat.hand.find(c=>c.uid===uid);if(card)delete card._fusion;},760);
 });
}

let bagSelectedId=null;
function syncBagUseButton(){
 const b=$('#bagUseBtn');if(!b)return;
 const it=bagSelectedId?itemById(bagSelectedId):null;
 const combatItem=it?Combat.items.find(x=>x.id===it.id):null;
 const usable=Game.state==='COMBAT'&&it?.cat==='액티브'&&combatItem&&!combatItem.used&&combatItem.cd<=0;
 b.style.display=it?.cat==='액티브'?'inline-block':'none';
 b.disabled=!usable;
 b.textContent=usable?'사용하기':combatItem?.used?'사용됨':combatItem?.cd>0?`사용 대기 ${combatItem.cd}턴`:'전투에서 사용할 수 없음';
}
function renderBagInventory(){
 const el=$('#bagInventory');
 if(!el)return;
 el.innerHTML=Game.inv.length?Game.inv.map(e=>{const it=itemById(e.id);return `<div class="item c-${CAT_EN[it.cat]} bag-item" data-bag-id="${it.id}" style="cursor:${it.cat==='액티브'?'pointer':'default'}">
  <div class="ico">${it.icon}</div><div style="flex:1;min-width:0"><div class="inm">${it.name}${e.n>1?` <span style="color:#ffe08a">×${e.n}</span>`:''}<span class="tag t-${it.cat}">${it.cat}</span></div><div class="idesc">${it.desc}</div></div></div>`;}).join(''):
  '<div style="grid-column:1/-1;padding:24px;text-align:center;color:#8d7f68">보유한 유물이나 아이템이 없습니다.</div>';
 $$('.bag-item',el).forEach(itemEl=>{itemEl.onclick=()=>{const it=itemById(itemEl.dataset.bagId);bagSelectedId=it?.cat==='액티브'?it.id:null;syncBagUseButton();};});
 syncBagUseButton();
}
function renderCombatItems(){
 const el=$('#cItems'),cnt=$('#cInvCnt');
 if(!el)return;
 if(cnt)cnt.textContent=`${invSlotCount()}/${MAX_SLOTS}`;
 renderBagInventory();
 const usableItems=Combat.items.map((it,idx)=>({it,idx})).filter(({it})=>{const def=itemById(it.id);return def&&!isRelic(def);}).slice(0,4);
 el.innerHTML=Array.from({length:4},(_,i)=>{
  const entry=usableItems[i],it=entry?.it;
  if(!entry)return `<div class="citem off" style="--cc:#444;cursor:default"></div>`;
  const def=itemById(it.id);
  const isPassive=def.cat==='패시브';
  const disabled=isPassive||it.used||it.cd>0;
  return `<div class="citem c-${CAT_EN[def.cat]} ${disabled?'off':''}" data-idx="${entry.idx}">
   <div style="font-size:22px">${def.icon}</div>
   <div style="font-size:9.5px;font-weight:800;color:#f4e6c0;text-align:center;line-height:1.2;margin-top:2px">${def.name}</div>
   ${it.cd>0?`<div style="position:absolute;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;font-weight:800;color:#7fc8ff">${it.cd}턴</div>`:''}
   ${it.used?`<div style="position:absolute;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;font-size:10px;color:#8d7f68">사용됨</div>`:''}
   ${it.n>1?`<span style="position:absolute;right:3px;top:1px;font:800 10px 'Cinzel';color:#fff">×${it.n}</span>`:''}
  </div>`;
 }).join('');
 $$('.citem[data-idx]',el).forEach(itemEl=>{
  const idx=+itemEl.dataset.idx;
  itemEl.onmouseenter=ev=>{const it=Combat.items[idx];if(it)showTip(it.id,ev);};
  itemEl.onmousemove=moveTip;
  itemEl.onmouseleave=hideTip;
  itemEl.onclick=()=>useCombatItem(idx);
 });
}

function renderUnitBadges(){
 const el=$('#cHeads');
 if(!el)return;
 const sel=Combat.sel;
 const all=[...Combat.allies,...Combat.enemies].filter(u=>u.hp>0&&u.mesh);
 el.innerHTML=all.map(u=>{
  _v.copy(u.mesh.position);
  _v.y+=u.side==='ally'?2.15:(u.id==='malakar'?3.15:2.25);
  _v.project(cCam);
  const x=(_v.x*.5+.5)*1280,y=(-_v.y*.5+.5)*720;
  const pct=Math.max(0,Math.min(100,u.hp/u.maxHp*100));
  const trail=u._damageTrailUntil>performance.now()?`<div class="damage-trail" style="width:${u._damageTrailPct}%"></div>`:'';
  const shdPct=Math.max(0,Math.min(100,(u.shd||0)/u.maxHp*100));
  const dotCol=u.attr==='BOSS'?'#b88aff':`#${(ATTR_COL[u.attr]||0xffffff).toString(16).padStart(6,'0')}`;
  const isTargetable=sel&&((sel.tg==='enemy'&&u.side==='enemy')||(sel.tg==='ally'&&u.side==='ally'));
  const isTargeted=Combat.activeTarget===u||Combat.plans.some(p=>p.target===u);
  const pips=u.side==='ally'?`<div class="ultpips">${Array.from({length:5},(_,k)=>`<div class="upip ${k<(u.ult||0)?'on':''}"></div>`).join('')}</div>`:'';
  const targetMark=isTargeted?`<div class="target-mark">${localizeText('타겟됨')}</div>`:'';
  const intent=u.side==='enemy'?`<div style="font-size:10px;color:#ffd08a;text-shadow:0 1px 2px #000;margin-top:2px;padding-left:13px">▶ 강타 (${u.atk})</div>`:'';
  const effects=[];
  if((u.st?.spd||0)>0)effects.push(`<span class="status-chip buff" title="속도 증가">⚡ 속도 +${u.st.spd}${u.st.spdTurns?` · ${u.st.spdTurns}턴`:''}</span>`);
  if((u.st?.cnt||0)>0)effects.push(`<span class="status-chip buff" title="반격 준비">🛡 반격 ${u.st.cnt}</span>`);
  if((u.st?.wk||0)>0)effects.push(`<span class="status-chip debuff" title="약화">약화 ${u.st.wk}</span>`);
  if((u.st?.defDown||0)>0)effects.push(`<span class="status-chip debuff" title="방어 감소">방어↓ ${u.st.defDown}</span>`);
  if((u.st?.psn||0)>0)effects.push(`<span class="status-drop poison" data-effect="중독: 턴 종료 시 중독 수치만큼 피해를 받고 중독 수치가 1 감소합니다."><i></i><b>${u.st.psn}</b></span>`);
  if((u.st?.bld||0)>0)effects.push(`<span class="status-drop bleed" data-effect="출혈: 턴 종료 시 출혈 수치만큼 피해를 받고 출혈 수치가 1 감소합니다."><i></i><b>${u.st.bld}</b></span>`);
  const effectRow=effects.length?`<div class="status-effects">${effects.join('')}</div>`:'';
  return `<div class="hbadge ${isTargetable?'targetable':''} ${isTargeted?'targeted':''}" data-uid="${u.uid}" style="left:${x}px;top:${y}px">
   <div style="display:flex;align-items:center;gap:4px">
    <span class="attr-dot" style="background:${dotCol}"></span>
    <div class="hpbar"><div class="hpfill ${u.side}" style="width:${pct}%"></div>${trail}${shdPct>0?`<div class="shdfill" style="width:${shdPct}%"></div>`:''}</div>
   </div>
   ${targetMark}
   <div style="font-size:10px;color:#e6dcc3;text-shadow:0 1px 2px #000;padding-left:13px;margin-top:1px">${u.hp}/${u.maxHp}${u.shd>0?` <span style="color:#7fc8ff">(+${u.shd})</span>`:''}</div>
   ${effectRow}
   ${pips}${intent}
  </div>`;
 }).join('');
 $$('.hbadge.targetable',el).forEach(b=>{b.onclick=()=>{const u=[...Combat.allies,...Combat.enemies].find(v=>v.uid===b.dataset.uid);if(u)pickTarget(u);};});
 $$('.status-drop',el).forEach(s=>{s.onmouseenter=ev=>showStatusTip(s.dataset.effect,ev);s.onmousemove=moveTip;s.onmouseleave=hideTip;});
}

function setCombatLowerUiAway(away){
 ['cHandWrap','cPlanSlots','combatBagPanel','combatLogPanel'].forEach(id=>document.getElementById(id)?.classList.toggle('turn-away',away));
}
function renderCombatUI(){
 renderTurnOrder();
 renderPlanSlots();
 renderHand();
 renderCombatItems();
 renderUnitBadges();
 renderTargetArrows();
 const endBtn=$('#btnEndTurn'),clrBtn=$('#btnClearPlan');
 if(endBtn)endBtn.disabled=Combat.busy||Combat.phase!=='PLAYER';
 if(clrBtn)clrBtn.disabled=Combat.busy||Combat.phase!=='PLAYER'||!Combat.plans.length;
}

async function startPlayerTurn(isFirst=false){
 Combat.phase='PLAYER';
 setCombatLowerUiAway(false);
 lastPlanLockedSlots=0;
 Combat.turnDone={};
 Combat.plans=[];
 Combat.sel=null;
 Combat.buffs={dmgMult:1,bonusAtk:0};
 Combat.allies.forEach(a=>{
  a.firstCardUsed=false;
  if(a.hp>0&&a.id==='elara'){
   const before=a.ult||0;
   a.ult=Math.min(5,before+1);
   if(a.ult>before)popText(a,`마력 순환 ${a.ult}/5`,'#d8a8ff');
  }
 });
 if(!isFirst){
  Combat.items.forEach(it=>{if(it.cd>0)it.cd--;});
  const ser=Combat.allies.find(a=>a.hp>0&&a.id==='seraphin');
  if(ser){
   const low=Combat.allies.filter(a=>a.hp>0).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
   if(low){const heal=Math.max(0,Math.round((low.maxHp-low.hp)*.15));low.hp=Math.min(low.maxHp,low.hp+heal);if(heal)popText(low,`+${heal}`,'#6fd48a');}
  }
  Combat.allies.filter(a=>a.hp>0&&a.id==='gaia'&&a.st.earthProtect>0).forEach(a=>{a.shd+=5;a.hp=Math.min(a.maxHp,a.hp+2);popText(a,'대지의 보호','#b8ff83');});
 }
 Combat.allies.forEach(a=>{
  if(a.hp>0&&a.ult>=5&&!Combat.hand.some(h=>h.heroId===a.id&&h.kind==='ult')){
   const ultCard={...a.hero.ult,kind:'ult',t:'필살',heroId:a.id,heroName:a.name,glyph:a.glyph,attr:a.attr,uid:cardUid++};
   if(Combat.hand.length>=6)Combat.hand.pop();
   Combat.hand.unshift(ultCard);
  }
 });
 showCBanner(`${Combat.turn}턴 · 행동 예약`);
 if(isFirst){
  await dealCardsAnim(buildStartingHand(),true);
 }else{
  await dealCardsAnim(drawCards(6-Combat.hand.length),false);
 }
}

function spawnCombatSlashFx(pos,col,scale=1,ring=false){
 const g=new THREE.Group();
 g.position.copy(pos);
 g.position.y+=1.05;
 const m=mat(col,{emissive:col,emissiveIntensity:1.6,transparent:true,opacity:.92,side:THREE.DoubleSide});
 const arc=add(g,new THREE.TorusGeometry(.72*scale,.065*scale,5,14,Math.PI*1.15),m,0,0,0);
 arc.rotation.set(Math.PI/3,.3,Math.random()*2);
 if(ring){
  const r=add(g,new THREE.RingGeometry(.35*scale,1.15*scale,16),m,0,-.95,0);
  r.rotation.x=-Math.PI/2;
 }
 cFxGroup.add(g);
 let el=0;
 const iv=setInterval(()=>{
  el+=.03;
  g.scale.setScalar(1+el*1.8);
  m.opacity=Math.max(0,.92-el*2.8);
  if(el>=.33){
   clearInterval(iv);
   cFxGroup.remove(g);
   disposeModel(g);
  }
 },30);
}

function spawnProjFx(fromPos,toPos,col,shape='bolt',ms=210){
 if(!fromPos||!toPos)return;
 const g=new THREE.Group();
 const m=mat(col,{emissive:col,emissiveIntensity:1.7});
 if(shape==='axe'){
  add(g,B(.42,.42,.08),m,0,0,0);
  add(g,C(.05,.05,.75,6),mat(0x5a3a20),0,0,0);
 }else if(shape==='arrow'){
  add(g,C(.035,.035,.95,6),m,0,0,0).rotation.x=Math.PI/2;
  add(g,new THREE.ConeGeometry(.09,.24,5),m,0,0,.52).rotation.x=Math.PI/2;
 }else if(shape==='flask'){
  add(g,S(.18,8,6),m,0,0,0);
 }else{
  add(g,new THREE.OctahedronGeometry(.22),m,0,0,0);
 }
 g.position.copy(fromPos).add(new THREE.Vector3(0,1.25,0));
 g.lookAt(toPos.x,1.25,toPos.z);
 cFxGroup.add(g);
 const start=performance.now();
 const step=()=>{
  const k=Math.min(1,(performance.now()-start)/ms);
  g.position.lerpVectors(fromPos,toPos,k);
  g.position.y=1.25+Math.sin(k*Math.PI)*(shape==='axe'||shape==='flask'?.95:.22);
  if(shape==='axe'||shape==='flask')g.rotation.x+=.45;
  if(k<1)requestAnimationFrame(step);
  else{
   cFxGroup.remove(g);
   disposeModel(g);
  }
 };
 requestAnimationFrame(step);
}

/* ============ 영웅 9명 컨셉별 3D 스킬 임팩트 엔진 ============ */
function triggerCamShake(amp=.12,dur=.24){
 if(amp>=cShake.amp||cShake.t>=cShake.dur){
  cShake.amp=amp;cShake.t=0;cShake.dur=dur;
 }
}
function triggerSkillFlash(pos,col,inten=5.2,dur=.28){
 if(!pos)return;
 cSkillFlash.color.setHex(col);
 cSkillFlash.position.set(pos.x,Math.max(1.2,(pos.y||0)+1.6),pos.z);
 cFlashState.inten=inten;cFlashState.t=0;cFlashState.dur=dur;
 cSkillFlash.intensity=inten;
}
function addSkillFx(g,dur,onUpdate){
 cFxGroup.add(g);
 cSkillFxList.push({g,t:0,dur:Math.max(.05,dur),onUpdate});
}
function fxBasicMat(col,op=.95,additive=true){
 return new THREE.MeshBasicMaterial({
  color:col,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false,
  blending:additive?THREE.AdditiveBlending:THREE.NormalBlending
 });
}
function fxSolidMat(col,em,ei=.9,op=1){
 return new THREE.MeshLambertMaterial({
  color:col,emissive:em??col,emissiveIntensity:ei,transparent:op<1,opacity:op,side:THREE.DoubleSide
 });
}
function fxGlowSprite(col,size=1.8,op=.9){
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({
  map:GLOW,color:col,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending
 }));
 sp.scale.set(size,size,1);
 return sp;
}
function fxShockRing(pos,col,r0=.25,r1=1.85,dur=.44,y=.07,thick=.22){
 const g=new THREE.Group();
 g.position.set(pos.x,y,pos.z);
 const m=fxBasicMat(col,.92,true);
 const ring=new THREE.Mesh(new THREE.RingGeometry(Math.max(.05,1-thick),1,28),m);
 ring.rotation.x=-Math.PI/2;
 g.add(ring);
 addSkillFx(g,dur,k=>{
  const e=1-Math.pow(1-k,3);
  const s=r0+(r1-r0)*e;
  ring.scale.setScalar(s);
  m.opacity=(1-k)*(1-k)*.92;
 });
}
function fxMagicCircle(pos,col,radius=1.35,dur=.75,rotDir=1,col2=null){
 const g=new THREE.Group();
 g.position.set(pos.x,.05,pos.z);
 const c2=col2||col;
 const m1=fxBasicMat(col,.88,true),m2=fxBasicMat(c2,.78,true);
 const outer=new THREE.Mesh(new THREE.RingGeometry(radius*.86,radius,32),m1);
 outer.rotation.x=-Math.PI/2;g.add(outer);
 const inner=new THREE.Mesh(new THREE.RingGeometry(radius*.5,radius*.6,6),m2);
 inner.rotation.x=-Math.PI/2;inner.position.y=.01;g.add(inner);
 const star=new THREE.Mesh(new THREE.RingGeometry(radius*.2,radius*.78,3),m2);
 star.rotation.x=-Math.PI/2;star.position.y=.015;g.add(star);
 const star2=new THREE.Mesh(new THREE.RingGeometry(radius*.2,radius*.78,3),m1);
 star2.rotation.x=-Math.PI/2;star2.rotation.z=Math.PI;star2.position.y=.018;g.add(star2);
 const gl=fxGlowSprite(col,radius*2.2,.55);gl.position.y=.12;g.add(gl);
 addSkillFx(g,dur,k=>{
  const pop=k<.2?k/.2:1;
  const fade=k<.65?1:1-(k-.65)/.35;
  g.scale.setScalar(.55+.45*pop+(k>.65?(k-.65)*.35:0));
  outer.rotation.z=rotDir*k*3.2;
  inner.rotation.z=-rotDir*k*4.5;
  star.rotation.z=rotDir*k*2.4;
  star2.rotation.z=Math.PI-rotDir*k*2.4;
  m1.opacity=.88*fade;m2.opacity=.78*fade;gl.material.opacity=.55*fade;
 });
}
function fxSlashArc(pos,col,coreCol=0xfff6e0,scale=1.25,rx=0,ry=0,rz=0,dur=.36,y=1.1){
 const g=new THREE.Group();
 g.position.set(pos.x,y,pos.z);
 g.rotation.set(rx,ry,rz);
 const mOut=fxBasicMat(col,.95,true);
 const mCore=fxBasicMat(coreCol,.98,true);
 const aOut=new THREE.Mesh(new THREE.TorusGeometry(.95*scale,.11*scale,6,20,Math.PI*1.22),mOut);
 const aCore=new THREE.Mesh(new THREE.TorusGeometry(.95*scale,.045*scale,5,20,Math.PI*1.12),mCore);
 g.add(aOut,aCore);
 const gl=fxGlowSprite(col,1.7*scale,.75);
 g.add(gl);
 const startZ=-.75;
 addSkillFx(g,dur,k=>{
  const e=1-Math.pow(1-k,3);
  aOut.rotation.z=startZ+e*1.55;
  aCore.rotation.z=startZ+e*1.55;
  const sc=.75+e*.68;
  g.scale.set(sc,sc,sc);
  const fade=Math.max(0,1-Math.pow(k,1.5));
  mOut.opacity=.95*fade;mCore.opacity=.98*fade;gl.material.opacity=.75*fade;
 });
}
function fxBeamPillar(pos,col,coreCol=0xffffff,radius=.55,height=6.2,dur=.68,mode='down'){
 const g=new THREE.Group();
 g.position.set(pos.x,0,pos.z);
 const mOut=fxBasicMat(col,.44,true);
 const mCore=fxBasicMat(coreCol,.78,true);
 const out=new THREE.Mesh(new THREE.CylinderGeometry(radius*.82,radius*1.12,height,16,1,true),mOut);
 const core=new THREE.Mesh(new THREE.CylinderGeometry(radius*.34,radius*.45,height,12,1,true),mCore);
 out.position.y=height/2;core.position.y=height/2;
 g.add(out,core);
 const gl=fxGlowSprite(col,radius*4.2,.85);gl.position.y=.45;g.add(gl);
 addSkillFx(g,dur,k=>{
  const grow=Math.min(1,k/.18);
  const fade=k<.55?1:1-(k-.55)/.45;
  const w=mode==='up'?(.55+grow*.65)*(1-(k>.55?(k-.55)*.65:0)):(1.15-.25*k)*fade;
  out.scale.set(Math.max(.05,w),grow,Math.max(.05,w));
  core.scale.set(Math.max(.04,w*.92),grow,Math.max(.04,w*.92));
  out.rotation.y=k*3.2;
  mOut.opacity=.44*fade;mCore.opacity=.78*fade;gl.material.opacity=.85*fade;
 });
}
function fxCrossSlash(pos,col1=0xff3348,col2=0xffcc55,scale=1.35,dur=.38,y=1.18){
 const g=new THREE.Group();
 g.position.set(pos.x,y,pos.z);
 const makeBlade=(col,rotZ)=>{
  const bg=new THREE.Group();
  bg.rotation.z=rotZ;
  const mO=fxBasicMat(col,.94,true),mC=fxBasicMat(0xffffff,.98,true);
  const o=new THREE.Mesh(new THREE.OctahedronGeometry(.22*scale,0),mO);
  o.scale.set(5.4,.62,.25);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(.14*scale,0),mC);
  c.scale.set(5.8,.36,.22);
  bg.add(o,c);
  return {bg,mO,mC};
 };
 const b1=makeBlade(col1,Math.PI/4);
 const b2=makeBlade(col2,-Math.PI/4);
 const gl=fxGlowSprite(col2,2.2*scale,.9);
 g.add(b1.bg,b2.bg,gl);
 addSkillFx(g,dur,k=>{
  const pop=Math.min(1,k/.22);
  const ease=1-Math.pow(1-pop,3);
  const fade=k<.4?1:Math.max(0,1-(k-.4)/.6);
  const sx=.25+ease*1.15;
  const sy=Math.max(.08,1.15-k*.78);
  b1.bg.scale.set(sx,sy,1);
  b2.bg.scale.set(Math.max(.05,(k<.12?k/.12:sx)),sy,1);
  b1.mO.opacity=.94*fade;b1.mC.opacity=.98*fade;
  b2.mO.opacity=.94*fade;b2.mC.opacity=.98*fade;
  gl.material.opacity=.9*fade;gl.scale.setScalar((1.4+ease*1.4)*scale);
 });
}
function fxSparks(pos,col,count=14,opts={}){
 const{
  y=1.05,speed=3.4,grav=6.5,dur=.55,size=.1,shape='oct',
  upBias=1.6,spread=.45,col2=null,spiral=false,rise=false
 }=opts;
 const g=new THREE.Group();
 g.position.set(pos.x,y,pos.z);
 const parts=[];
 for(let i=0;i<count;i++){
  const cUse=col2&&i%2?col2:col;
  const m=fxBasicMat(cUse,.95,true);
  let geo;
  if(shape==='shard')geo=new THREE.ConeGeometry(size*.55,size*2.3,4);
  else if(shape==='feather')geo=new THREE.PlaneGeometry(size*1.1,size*2.5);
  else if(shape==='leaf')geo=new THREE.CircleGeometry(size*1.2,5);
  else if(shape==='drop')geo=new THREE.SphereGeometry(size*.85,6,5);
  else if(shape==='note')geo=new THREE.SphereGeometry(size*.72,6,5);
  else if(shape==='rock'){
   geo=new THREE.DodecahedronGeometry(size*1.35,0);
   m.blending=THREE.NormalBlending;m.depthWrite=true;
  }else geo=new THREE.OctahedronGeometry(size);
  const mesh=new THREE.Mesh(geo,m);
  if(shape==='note'){
   const stem=new THREE.Mesh(new THREE.BoxGeometry(size*.26,size*2.4,size*.2),m);
   stem.position.set(size*.55,size*1.15,0);
   const flag=new THREE.Mesh(new THREE.BoxGeometry(size*.95,size*.36,size*.2),m);
   flag.position.set(size*.95,size*2.15,0);flag.rotation.z=-.35;
   mesh.add(stem,flag);
  }
  const ang=(i/count)*Math.PI*2+Math.random()*.7;
  const rad=spread*(.25+Math.random()*.75);
  mesh.position.set(Math.cos(ang)*rad,(Math.random()-.5)*.35,Math.sin(ang)*rad);
  const spd=speed*(.55+Math.random()*.8);
  const vx=Math.cos(ang)*spd;
  const vz=Math.sin(ang)*spd;
  const vy=rise?(1.6+Math.random()*2.4):(upBias+Math.random()*speed*.75);
  mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
  g.add(mesh);
  parts.push({mesh,m,ang,rad,vx,vy,vz,spin:(Math.random()-.5)*11,phase:Math.random()*6});
 }
 addSkillFx(g,dur,(k,dt)=>{
  const fade=Math.max(0,1-Math.pow(k,1.65));
  for(let i=0;i<parts.length;i++){
   const p=parts[i];
   if(spiral){
    const a=p.ang+k*5.5;
    const r=p.rad*(1-k*.3)+.15;
    p.mesh.position.x=Math.cos(a)*r;
    p.mesh.position.z=Math.sin(a)*r;
    p.mesh.position.y+=p.vy*dt;
   }else if(rise){
    p.mesh.position.x+=p.vx*dt*.35+Math.sin(k*9+p.phase)*dt*.6;
    p.mesh.position.z+=p.vz*dt*.35+Math.cos(k*9+p.phase)*dt*.6;
    p.mesh.position.y+=p.vy*dt;
   }else{
    p.mesh.position.x+=p.vx*dt;
    p.mesh.position.z+=p.vz*dt;
    p.mesh.position.y+=p.vy*dt;
    p.vy-=grav*dt;
    if(p.mesh.position.y<-y+.06){p.mesh.position.y=-y+.06;p.vy*=-.32;p.vx*=.65;p.vz*=.65;}
   }
   p.mesh.rotation.x+=p.spin*dt;
   p.mesh.rotation.y+=p.spin*.8*dt;
   p.mesh.scale.setScalar(Math.max(.05,1-k*.55));
   p.m.opacity=.95*fade;
  }
 });
}
function fxHomingOrbs(fromPos,toPos,col,count=4,dur=.5,col2=0xffffff){
 if(!fromPos||!toPos)return;
 for(let i=0;i<count;i++){
  const g=new THREE.Group();
  const core=new THREE.Mesh(new THREE.OctahedronGeometry(.14),fxBasicMat(col2,.96,true));
  const aura=fxGlowSprite(col,.95,.9);
  g.add(core,aura);
  const side=(i-(count-1)/2)*.85;
  const lift=1.15+Math.abs(side)*.45+(i%2)*.4;
  const delay=i*.045;
  addSkillFx(g,dur+delay,k=>{
   const u=Math.max(0,Math.min(1,(k*(dur+delay)-delay)/dur));
   if(u<=0){g.visible=false;return;}
   g.visible=true;
   const ease=u*u*(3-2*u);
   const x=fromPos.x+(toPos.x-fromPos.x)*ease+Math.sin(u*Math.PI)*side;
   const z=fromPos.z+(toPos.z-fromPos.z)*ease;
   const y=1.15+Math.sin(u*Math.PI)*lift;
   g.position.set(x,y,z);
   core.rotation.x+=.25;core.rotation.y+=.3;
   const sc=u>.85?(1-(u-.85)/.15):Math.min(1,u*5);
   g.scale.setScalar(Math.max(.05,sc));
  });
 }
}
function fxShieldDome(pos,col,col2=0xffffff,radius=1.18,dur=.78){
 const g=new THREE.Group();
 g.position.set(pos.x,1.05,pos.z);
 const mShell=fxBasicMat(col,.32,true);
 const mWire=fxBasicMat(col2,.78,true);mWire.wireframe=true;
 const dome=new THREE.Mesh(new THREE.IcosahedronGeometry(radius,1),mShell);
 const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(radius*1.02,1),mWire);
 const ring1=new THREE.Mesh(new THREE.TorusGeometry(radius*1.06,.04,6,28),fxBasicMat(col2,.85,true));
 ring1.rotation.x=Math.PI/2;
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(radius*.92,.035,6,24),fxBasicMat(col,.8,true));
 ring2.rotation.x=Math.PI/3;
 g.add(dome,wire,ring1,ring2);
 addSkillFx(g,dur,k=>{
  const pop=k<.2?k/.2:1;
  const fade=k<.6?1:1-(k-.6)/.4;
  g.scale.setScalar(.35+.68*pop+(k>.6?(k-.6)*.22:0));
  dome.rotation.y=k*2.1;wire.rotation.y=-k*1.6;
  ring1.rotation.z=k*4.2;ring2.rotation.y=k*3.5;
  mShell.opacity=.32*fade;mWire.opacity=.78*fade;
  ring1.material.opacity=.85*fade;ring2.material.opacity=.8*fade;
 });
}
function fxBeamStreak(fromPos,toPos,col,coreCol=0xffffff,rad=.09,dur=.34,y=1.22){
 if(!fromPos||!toPos)return;
 const a=new THREE.Vector3(fromPos.x,y,fromPos.z);
 const b=new THREE.Vector3(toPos.x,y,toPos.z);
 const dist=Math.max(.1,a.distanceTo(b));
 const g=new THREE.Group();
 g.position.copy(a).lerp(b,.5);
 g.lookAt(b);
 const mOut=fxBasicMat(col,.88,true);
 const mCore=fxBasicMat(coreCol,.98,true);
 const out=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,dist,8,1,true),mOut);
 out.rotation.x=Math.PI/2;
 const core=new THREE.Mesh(new THREE.CylinderGeometry(rad*.42,rad*.42,dist,6,1,true),mCore);
 core.rotation.x=Math.PI/2;
 g.add(out,core);
 addSkillFx(g,dur,k=>{
  const fade=Math.max(0,1-k*k);
  const thin=Math.max(.05,1-k*.75);
  out.scale.set(thin,1,thin);core.scale.set(thin,1,thin);
  mOut.opacity=.88*fade;mCore.opacity=.98*fade;
 });
}
function fxRichProj(fromPos,toPos,kind,dur=.22,onHit=null){
 if(!fromPos||!toPos){if(onHit)onHit();return;}
 const g=new THREE.Group();
 let col=0xffffff,arcH=.25;
 if(kind==='axe'){
  col=0xff8822;arcH=1.05;
  const bladeM=fxSolidMat(0xc8cfd8,0xff6a1a,.75);
  const edgeM=fxBasicMat(0xffaa33,.95,true);
  add(g,C(.055,.055,.92,6),fxSolidMat(0x5a351c,0x2a1408,.25),0,0,0);
  add(g,B(.52,.36,.07),bladeM,0,.22,0);
  add(g,new THREE.TorusGeometry(.42,.06,5,14),edgeM,0,.15,0);
  g.add(fxGlowSprite(0xff7722,1.25,.85));
 }else if(kind==='flask'){
  col=0x7dff5a;arcH=1.15;
  add(g,S(.22,10,8),fxSolidMat(0xc42048,0xff2a5a,1.2),0,0,0);
  add(g,C(.06,.09,.18,7),fxSolidMat(0x9ac8a8,0x7dff5a,.5),0,.24,0);
  add(g,new THREE.TorusGeometry(.27,.035,5,12),fxBasicMat(0x7dff5a,.9,true),0,0,0);
  g.add(fxGlowSprite(0xff3b6b,1.2,.85));
 }else if(kind==='arrow'||kind==='barbed'){
  col=kind==='barbed'?0xff4d6d:0x66ffd9;arcH=.12;
  const mShaft=fxBasicMat(col,.98,true);
  const sh=add(g,C(.035,.035,1.25,6),mShaft,0,0,0);sh.rotation.x=Math.PI/2;
  const tip=add(g,new THREE.ConeGeometry(.11,.3,5),fxBasicMat(0xffffff,.98,true),0,0,.68);tip.rotation.x=Math.PI/2;
  const trail=add(g,C(.08,.01,1.3,6),fxBasicMat(col,.55,true),0,0,-.65);trail.rotation.x=Math.PI/2;
  if(kind==='barbed'){
   const b1=add(g,new THREE.ConeGeometry(.06,.24,4),fxBasicMat(0xff2a4a,.95,true),.1,0,.42);b1.rotation.z=-.7;
   const b2=add(g,new THREE.ConeGeometry(.06,.24,4),fxBasicMat(0xff2a4a,.95,true),-.1,0,.42);b2.rotation.z=.7;
  }
  g.add(fxGlowSprite(col,1.15,.85));
 }else if(kind==='arcane'){
  col=0xc88cff;arcH=.32;
  add(g,new THREE.OctahedronGeometry(.26),fxBasicMat(0xffffff,.98,true),0,0,0);
  const r1=add(g,new THREE.TorusGeometry(.38,.035,6,18),fxBasicMat(0xc88cff,.92,true),0,0,0);
  const r2=add(g,new THREE.TorusGeometry(.32,.03,6,16),fxBasicMat(0x7c4dff,.88,true),0,0,0);
  r2.rotation.x=Math.PI/2;
  g.add(fxGlowSprite(0xc08cff,1.65,.92));
 }
 g.position.set(fromPos.x,1.25,fromPos.z);
 g.lookAt(toPos.x,1.25,toPos.z);
 let hitDone=false;
 addSkillFx(g,dur,(k,dt)=>{
  g.position.x=fromPos.x+(toPos.x-fromPos.x)*k;
  g.position.z=fromPos.z+(toPos.z-fromPos.z)*k;
  g.position.y=1.25+Math.sin(k*Math.PI)*arcH;
  if(kind==='axe')g.rotation.x+=dt*24;
  else if(kind==='flask'){g.rotation.x+=dt*14;g.rotation.z+=dt*9;}
  else if(kind==='arcane'){g.rotation.z+=dt*10;g.rotation.y+=dt*8;}
  if(k>=1&&!hitDone){hitDone=true;if(onHit)onHit();}
 });
}
function fxGuillotineDrop(pos){
 fxMagicCircle(pos,0xff2442,1.65,.95,1,0x7a0a1e);
 const g=new THREE.Group();
 g.position.set(pos.x,0,pos.z);
 // 단두대 거대 처형 검날 (흑철 + 진홍 발광 날)
 const bladeGroup=new THREE.Group();
 const darkM=fxSolidMat(0x23262e,0x5a0d18,.55);
 const edgeM=fxBasicMat(0xff2a4a,.96,true);
 const coreM=fxBasicMat(0xffe6e6,.95,true);
 add(bladeGroup,B(1.15,2.1,.14),darkM,0,1.25,0);
 const bevel=add(bladeGroup,new THREE.ConeGeometry(.84,1.05,4),darkM,0,.05,0);
 bevel.rotation.z=Math.PI;bevel.rotation.y=Math.PI/4;bevel.scale.set(1,1,.22);
 add(bladeGroup,B(1.26,2.2,.04),edgeM,0,1.15,0);
 add(bladeGroup,B(.16,2.35,.18),coreM,0,1.2,0);
 const gl=fxGlowSprite(0xff2244,2.8,.95);gl.position.set(0,.4,0);bladeGroup.add(gl);
 bladeGroup.position.y=6.8;
 g.add(bladeGroup);
 let slammed=false;
 addSkillFx(g,.9,k=>{
  if(k<.28){
   const p=k/.28;
   const fall=p*p*p;
   bladeGroup.position.y=6.8*(1-fall)+.1;
  }else{
   bladeGroup.position.y=.1;
   if(!slammed){
    slammed=true;
    triggerCamShake(.24,.34);
    triggerSkillFlash(pos,0xff2244,7.5,.38);
    fxBeamPillar(pos,0xff1e3c,0xffd8dc,.75,6.8,.62,'up');
    fxShockRing(pos,0xff2a4a,.3,2.6,.52,.08,.28);
    fxShockRing(pos,0xffb0a0,.2,1.9,.38,.12,.18);
    fxSparks(pos,0xff2a4a,24,{y:.7,speed:5.2,grav:9,dur:.68,size:.12,shape:'shard',upBias:2.8,col2:0xffe0c0});
   }
   const fade=k<.62?1:1-(k-.62)/.38;
   darkM.transparent=true;darkM.opacity=fade;
   edgeM.opacity=.96*fade;coreM.opacity=.95*fade;gl.material.opacity=.95*fade;
  }
 });
}
function fxEarthShatter(centerPos,targets){
 triggerCamShake(.25,.38);
 triggerSkillFlash(centerPos,0xff6a1a,7.2,.42);
 fxShockRing(centerPos,0xff6611,.35,3.5,.58,.06,.32);
 fxShockRing(centerPos,0xffcc55,.25,2.5,.42,.1,.22);
 // 6갈래 용암 균열선
 const g=new THREE.Group();
 g.position.set(centerPos.x,.04,centerPos.z);
 const cracks=[];
 for(let i=0;i<6;i++){
  const a=(i/6)*Math.PI*2+.25;
  const m=fxBasicMat(i%2?0xff5511:0xffaa22,.94,true);
  const len=2.5+Math.random()*.9;
  const bar=new THREE.Mesh(new THREE.PlaneGeometry(.16,len),m);
  bar.rotation.x=-Math.PI/2;bar.rotation.z=a;
  bar.position.set(Math.sin(a)*len*.42,0,Math.cos(a)*len*.42);
  g.add(bar);
  cracks.push({bar,m});
 }
 addSkillFx(g,.85,k=>{
  const grow=Math.min(1,k/.22);
  const fade=k<.55?1:1-(k-.55)/.45;
  cracks.forEach(c=>{c.bar.scale.set(1,grow,1);c.m.opacity=.94*fade;});
 });
 // 솟구치는 바위 파편 + 용암 불꽃
 fxSparks(centerPos,0x5a4738,10,{y:.25,speed:3.6,grav:11,dur:.75,size:.18,shape:'rock',upBias:4.6,spread:1.4,col2:0x78563c});
 fxSparks(centerPos,0xff7a1a,22,{y:.45,speed:4.8,grav:7,dur:.68,size:.12,shape:'shard',upBias:3.2,spread:1.2,col2:0xffdd66});
 targets.forEach(t=>{
  const p=t.mesh.position;
  fxShockRing(p,0xff8822,.2,1.4,.42,.09,.24);
  fxSparks(p,0xff9a2a,8,{y:.8,speed:3.2,dur:.48,size:.1});
 });
}
function fxThornVines(pos){
 triggerCamShake(.13,.24);
 triggerSkillFlash(pos,0x58d868,4.6,.3);
 fxShockRing(pos,0x4ec95e,.2,1.65,.48,.06,.24);
 const g=new THREE.Group();
 g.position.set(pos.x,0,pos.z);
 const vines=[];
 for(let i=0;i<4;i++){
  const vg=new THREE.Group();
  const a=(i/4)*Math.PI*2+.4;
  vg.position.set(Math.cos(a)*.52,0,Math.sin(a)*.52);
  const mVine=fxSolidMat(0x285c30,0x44b855,.75,1);
  const mThorn=fxBasicMat(0xff3858,.95,true);
  const stem=new THREE.Mesh(new THREE.ConeGeometry(.14,2.05,5),mVine);
  stem.position.y=1.02;
  vg.add(stem);
  for(let j=0;j<3;j++){
   const th=new THREE.Mesh(new THREE.ConeGeometry(.06,.24,4),mThorn);
   th.position.set((j%2?1:-1)*.12,.5+j*.48,0);
   th.rotation.z=(j%2?-1:1)*1.1;
   vg.add(th);
  }
  vg.rotation.z=-Math.cos(a)*.28;
  vg.rotation.x=Math.sin(a)*.28;
  g.add(vg);
  vines.push({vg,mVine,mThorn,a});
 }
 addSkillFx(g,.78,k=>{
  const rise=Math.min(1,k/.26);
  const ease=1-Math.pow(1-rise,3);
  const fade=k<.62?1:1-(k-.62)/.38;
  vines.forEach((v,idx)=>{
   v.vg.scale.set(1,Math.max(.05,ease),1);
   v.vg.rotation.y=k*2.2*(idx%2?1:-1);
   v.mVine.transparent=true;v.mVine.opacity=fade;
   v.mThorn.opacity=.95*fade;
  });
 });
 fxSparks(pos,0xff3858,14,{y:1.05,speed:3.3,grav:6,dur:.56,size:.1,shape:'shard',upBias:2.0,col2:0x7aff7a});
}
function fxNatureLeaves(pos,dur=.75){
 fxMagicCircle(pos,0x58d878,1.15,dur,1,0xb8ff83);
 const g=new THREE.Group();
 g.position.set(pos.x,1.0,pos.z);
 const leaves=[];
 for(let i=0;i<6;i++){
  const m=fxBasicMat(i%2?0x74ee88:0xb8ff83,.9,true);
  const lf=new THREE.Mesh(new THREE.CircleGeometry(.16,5),m);
  lf.scale.set(1.5,.7,1);
  g.add(lf);
  leaves.push({lf,m,ang:(i/6)*Math.PI*2,y0:(i%3-1)*.38});
 }
 addSkillFx(g,dur,k=>{
  const fade=k<.65?1:1-(k-.65)/.35;
  leaves.forEach(o=>{
   const a=o.ang+k*6.2;
   o.lf.position.set(Math.cos(a)*.92,o.y0+Math.sin(k*5+o.ang)*.22,Math.sin(a)*.92);
   o.lf.rotation.set(k*4,a,k*3);
   o.m.opacity=.9*fade;
  });
 });
}
function fxAegisPanel(pos,col=0x78c8ff,dur=.68,scale=1){
 const g=new THREE.Group();
 g.position.set(pos.x,1.15,pos.z-.75);
 const mFill=fxBasicMat(col,.36,true);
 const mRim=fxBasicMat(0xe6f7ff,.92,true);
 const mCrest=fxBasicMat(0xffdf78,.88,true);
 const hex=new THREE.Mesh(new THREE.CircleGeometry(.88*scale,6),mFill);
 const rim=new THREE.Mesh(new THREE.RingGeometry(.76*scale,.9*scale,6),mRim);
 const cV=new THREE.Mesh(new THREE.PlaneGeometry(.11*scale,1.08*scale),mCrest);cV.position.z=.01;
 const cH=new THREE.Mesh(new THREE.PlaneGeometry(.76*scale,.11*scale),mCrest);cH.position.set(0,.12*scale,.01);
 g.add(hex,rim,cV,cH);
 const gl=fxGlowSprite(col,2.0*scale,.7);g.add(gl);
 addSkillFx(g,dur,k=>{
  const pop=k<.2?k/.2:1;
  const fade=k<.62?1:1-(k-.62)/.38;
  g.scale.setScalar(.4+.65*pop);
  rim.rotation.z=k*1.6;
  mFill.opacity=.36*fade;mRim.opacity=.92*fade;mCrest.opacity=.88*fade;gl.material.opacity=.7*fade;
 });
}
function fxCounterBlades(pos,dur=.9){
 const g=new THREE.Group();
 g.position.set(pos.x,1.08,pos.z);
 const blades=[];
 for(let i=0;i<3;i++){
  const m=fxBasicMat(0xffdf78,.94,true);
  const b=new THREE.Mesh(new THREE.ConeGeometry(.12,.72,4),m);
  g.add(b);
  blades.push({b,m,ang:(i/3)*Math.PI*2});
 }
 addSkillFx(g,dur,k=>{
  const fade=k<.68?1:1-(k-.68)/.32;
  blades.forEach(o=>{
   const a=o.ang+k*8.4;
   o.b.position.set(Math.cos(a)*1.02,Math.sin(k*6+o.ang)*.16,Math.sin(a)*1.02);
   o.b.rotation.set(Math.PI/2,0,-a);
   o.m.opacity=.94*fade;
  });
 });
}
function fxArrowStormRain(centerPos,targets){
 // 상공 폭풍 소용돌이 구름
 const vg=new THREE.Group();
 vg.position.set(centerPos.x,5.4,centerPos.z);
 const mV1=fxBasicMat(0x5ef2d6,.65,true),mV2=fxBasicMat(0xc8fff0,.82,true);
 const r1=new THREE.Mesh(new THREE.RingGeometry(1.1,2.9,28),mV1);r1.rotation.x=-Math.PI/2;
 const r2=new THREE.Mesh(new THREE.RingGeometry(.45,1.5,24),mV2);r2.rotation.x=-Math.PI/2;r2.position.y=-.05;
 vg.add(r1,r2,fxGlowSprite(0x5ef2d6,5.2,.6));
 addSkillFx(vg,.95,k=>{
  const pop=Math.min(1,k/.18);
  const fade=k<.68?1:1-(k-.68)/.32;
  vg.scale.setScalar(.4+.6*pop);
  r1.rotation.z=k*7.5;r2.rotation.z=-k*10;
  mV1.opacity=.65*fade;mV2.opacity=.82*fade;
 });
 // 18발 폭풍 화살 연속 낙하
 const dropList=targets.length?targets:[{mesh:{position:centerPos}}];
 for(let i=0;i<18;i++){
  const tgt=dropList[i%dropList.length].mesh.position;
  const tx=tgt.x+(Math.random()-.5)*1.5;
  const tz=tgt.z+(Math.random()-.5)*1.3;
  const delay=i*.028;
  const fallDur=.24;
  const ag=new THREE.Group();
  const mA=fxBasicMat(i%3===0?0xff4d6d:0x80ffe5,.96,true);
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.032,.032,1.15,5),mA);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.095,.26,5),fxBasicMat(0xffffff,.98,true));
  tip.position.y=-.62;tip.rotation.x=Math.PI;
  ag.add(shaft,tip);
  ag.position.set(tx,5.4,tz);
  let hit=false;
  addSkillFx(ag,delay+fallDur+.14,k=>{
   const el=k*(delay+fallDur+.14)-delay;
   if(el<0){ag.visible=false;return;}
   ag.visible=true;
   if(el<fallDur){
    const p=el/fallDur;
    ag.position.y=5.4*(1-p)+.55;
   }else{
    ag.position.y=.55;
    if(!hit){
     hit=true;
     const pHit=new THREE.Vector3(tx,0,tz);
     if(i%3===0){
      fxShockRing(pHit,0x70ffe0,.12,.92,.28,.06,.24);
      fxSparks(pHit,0xff4466,5,{y:.45,speed:2.8,dur:.34,size:.08,shape:'shard',col2:0x80ffe5});
     }
     if(i===3||i===10)triggerCamShake(.16,.22);
     if(i===2||i===9)triggerSkillFlash(pHit,0x66ffe0,5.2,.24);
    }
    mA.opacity=.96*Math.max(0,1-(el-fallDur)/.14);
   }
  });
 }
}
function fxStarCollapse(centerPos,targets,allies){
 fxMagicCircle(centerPos,0xc88cff,2.7,1.05,1,0xffe09a);
 const mg=new THREE.Group();
 const coreM=fxBasicMat(0xffffff,.98,true);
 const haloM=fxBasicMat(0x9b5cff,.68,true);
 const ringM=fxBasicMat(0xffe09a,.92,true);
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.62,1),coreM);
 const halo=new THREE.Mesh(new THREE.IcosahedronGeometry(.92,1),haloM);
 const satRing=new THREE.Mesh(new THREE.TorusGeometry(1.22,.07,6,28),ringM);
 satRing.rotation.x=Math.PI/2.4;
 const gl=fxGlowSprite(0xc08cff,3.6,.95);
 mg.add(core,halo,satRing,gl);
 mg.position.set(centerPos.x+.6,6.8,centerPos.z-.6);
 let boom=false;
 addSkillFx(mg,.98,k=>{
  if(k<.36){
   const p=k/.36;
   const fall=p*p;
   mg.position.set(centerPos.x+.6*(1-fall),6.8*(1-fall)+.9,centerPos.z-.6*(1-fall));
   core.rotation.y+=.18;satRing.rotation.z+=.22;
  }else{
   const b=(k-.36)/.64;
   if(!boom){
    boom=true;
    triggerCamShake(.25,.38);
    triggerSkillFlash(centerPos,0xc88cff,8.0,.45);
    fxShockRing(centerPos,0xc88cff,.4,3.8,.62,.08,.3);
    fxShockRing(centerPos,0xffe09a,.3,2.7,.46,.12,.22);
    fxSparks(centerPos,0xd09aff,26,{y:1.0,speed:5.4,grav:4.2,dur:.75,size:.13,shape:'oct',upBias:2.4,spread:1.1,col2:0xffe69a});
    targets.forEach(t=>fxBeamPillar(t.mesh.position,0xa864ff,0xffffff,.42,4.8,.5,'up'));
    allies.forEach(a=>{if(a.hp>0&&a.mesh)fxHomingOrbs(centerPos,a.mesh.position,0xffe09a,2,.55,0xd8a8ff);});
   }
   const sc=1+b*2.6;
   core.scale.setScalar(Math.max(.05,1-b*1.4));
   halo.scale.setScalar(sc);
   satRing.scale.setScalar(sc*1.15);
   const fade=Math.max(0,1-b*1.3);
   coreM.opacity=.98*fade;haloM.opacity=.68*fade;ringM.opacity=.92*fade;gl.material.opacity=.95*fade;
  }
 });
}
function fxEncoreStage(centerPos,allies){
 triggerSkillFlash(centerPos,0xffe08a,6.5,.45);
 fxMagicCircle(centerPos,0xffe08a,2.6,1.02,1,0xff9ad8);
 const g=new THREE.Group();
 g.position.set(centerPos.x,1.25,centerPos.z);
 const ribbons=[];
 for(let i=0;i<3;i++){
  const m=fxBasicMat(i===1?0xffb8e0:0xffe08a,.85,true);
  const tor=new THREE.Mesh(new THREE.TorusGeometry(2.15+i*.32,.045,6,36),m);
  tor.rotation.set(Math.PI/3*(i+1),i*.8,0);
  g.add(tor);
  ribbons.push({tor,m,spd:(i%2?1:-1)*(2.6+i*.8)});
 }
 addSkillFx(g,.95,k=>{
  const pop=Math.min(1,k/.2);
  const fade=k<.65?1:1-(k-.65)/.35;
  g.scale.setScalar(.5+.55*pop);
  ribbons.forEach(r=>{r.tor.rotation.y+=.06*r.spd;r.tor.rotation.z+=.04*r.spd;r.m.opacity=.85*fade;});
 });
 allies.forEach(a=>{
  if(a.hp>0&&a.mesh){
   // 원뿔형 무대 스포트라이트 + 떠오르는 3D 황금·로즈 음표
   const sg=new THREE.Group();
   sg.position.set(a.mesh.position.x,0,a.mesh.position.z);
   const sm=fxBasicMat(0xffd27a,.32,true);
   const cone=new THREE.Mesh(new THREE.CylinderGeometry(.18,1.15,5.4,18,1,true),sm);
   cone.position.y=2.7;
   sg.add(cone,fxGlowSprite(0xffb8e0,2.2,.55));
   addSkillFx(sg,.86,k=>{
    const fade=k<.62?1:1-(k-.62)/.38;
    cone.rotation.y=k*2.5;
    sm.opacity=.32*fade;
   });
   fxShockRing(a.mesh.position,0xffb8e0,.2,1.6,.58,.08,.2);
   fxSparks(a.mesh.position,0xffe08a,10,{y:.65,speed:2.1,dur:.88,size:.13,shape:'note',rise:true,spread:.72,col2:0xff9ad8});
  }
 });
}

async function lungeUnit(u,dir=1,target=null,card=null,allTargets=null){
 if(!u||!u.mesh)return;
 const ox=u.mesh.position.x,oz=u.mesh.position.z;
 const tx=target&&target.mesh?target.mesh.position.x:ox;
 const tz=target&&target.mesh?target.mesh.position.z:(oz-dir*4.2);
 const tPos=new THREE.Vector3(tx,0,tz);
 const uPos=new THREE.Vector3(ox,0,oz);
 const tList=(allTargets&&allTargets.length?allTargets:(target?[target]:[])).filter(v=>v&&v.mesh);
 const centerPos=(()=>{
  if(!tList.length)return tPos.clone();
  const c=new THREE.Vector3();
  tList.forEach(v=>c.add(v.mesh.position));
  return c.divideScalar(tList.length);
 })();
 const isUlt=card&&card.kind==='ult';
 const col=u.attr==='BOSS'?0xa855f7:(ATTR_COL[u.attr]||0xffe08a);

 const animPose=async(ms,fn)=>{
  const st=performance.now();
  while(true){
   const k=Math.min(1,(performance.now()-st)/ms);
   fn(k);
   if(k>=1)break;
   await sleep(16);
  }
 };

 if(u.side==='ally'&&u.mesh.userData.P){
  const {P,body}=u.mesh.userData;
  u.animLock=true;
  const resetPose=()=>{
   u.mesh.position.set(ox,0,oz);
   body.position.y=0;body.rotation.set(0,0,0);
   P.torso.rotation.set(0,0,0);
   P.armR.rotation.x=P.armR.userData.bx;P.armR.rotation.z=P.armR.userData.bz;
   P.armL.rotation.x=P.armL.userData.bx;P.armL.rotation.z=P.armL.userData.bz;
   u.animLock=false;
  };
  try{
   if(u.id==='kain'){
    // 카인 (대검의 처형자): 대검 강타 / 참격 일섬 / 단두대 처형
    if(isUlt){
     await animPose(180,k=>{
      body.position.y=Math.sin(k*Math.PI)*.28;
      P.torso.rotation.x=-.24*k;
      P.armR.rotation.x=P.armR.userData.bx-1.05*k;
      P.armL.rotation.x=P.armL.userData.bx-.72*k;
     });
     triggerSkillFlash(uPos,0xff3a2a,6.8,.48);
     fxMagicCircle(uPos,0xff3948,1.35,.9,1,0xffd06a);
     fxShockRing(uPos,0xffd06a,.25,1.75,.6,.08,.22);
     fxSparks(uPos,0xff4a4a,24,{y:.35,speed:2.4,grav:1.2,dur:1.0,size:.12,spiral:true,rise:true,spread:.9,col2:0xffe0a0});
     await sleep(140);
    }else if(card&&card.n==='단두대 처형'){
     await animPose(170,k=>{
      u.mesh.position.set(ox+(tx-ox)*.52*k,0,oz+(tz-oz+1.55)*.52*k);
      body.position.y=Math.sin(k*Math.PI)*.62;
      P.torso.rotation.x=-.45*k;
      P.armR.rotation.x=P.armR.userData.bx-1.85*k;
     });
     fxGuillotineDrop(tPos);
     await animPose(220,k=>{
      P.torso.rotation.x=-.45+.98*k;
      P.armR.rotation.x=P.armR.userData.bx-1.85+2.65*k;
     });
     await sleep(110);
    }else if(card&&card.n==='참격 일섬'){
     await animPose(115,k=>{
      u.mesh.position.set(ox+(tx-ox)*.72*k,0,oz+(tz-oz+1.15)*.72*k);
      P.torso.rotation.y=.55*k;
      P.armR.rotation.x=P.armR.userData.bx-1.35*k;
     });
     triggerCamShake(.13,.22);
     triggerSkillFlash(tPos,0xffaa44,5.8,.28);
     fxCrossSlash(tPos,0xff3348,0xffcc55,1.42,.4,1.18);
     fxShockRing(tPos,0xffb84d,.2,1.65,.36,.08,.22);
     fxSparks(tPos,0xffd066,16,{y:1.15,speed:4.4,grav:5.5,dur:.48,size:.1,shape:'shard',col2:0xff3048});
     await animPose(135,k=>{
      P.torso.rotation.y=.55-1.25*k;
      P.armR.rotation.x=P.armR.userData.bx-1.35+2.25*k;
     });
    }else{
     await animPose(155,k=>{
      u.mesh.position.set(ox+(tx-ox)*.58*k,0,oz+(tz-oz+1.35)*.58*k);
      body.position.y=Math.sin(k*Math.PI)*.46;
      P.torso.rotation.x=-.38*k;
      P.armR.rotation.x=P.armR.userData.bx-1.65*k;
     });
     triggerCamShake(.15,.26);
     triggerSkillFlash(tPos,0xff4438,5.6,.3);
     fxSlashArc(tPos,0xff3830,0xffe6cc,1.42,Math.PI*.06,Math.PI*.48,0,.38,1.18);
     fxShockRing(tPos,0xff4a3a,.22,1.9,.42,.07,.24);
     fxSparks(tPos,0xff5238,15,{y:.95,speed:4.0,grav:8,dur:.52,size:.11,shape:'shard',col2:0xffc278});
     await animPose(135,k=>{
      P.torso.rotation.x=-.38+.88*k;
      P.armR.rotation.x=P.armR.userData.bx-1.65+2.45*k;
     });
    }
   }else if(u.id==='valen'){
    // 발렌 (분쇄하는 광전사): 회전 베기 / 도끼 투척 / 대지 분쇄
    if(card&&card.n==='도끼 투척'){
     await animPose(120,k=>{P.torso.rotation.y=-.5*k;P.armR.rotation.x=P.armR.userData.bx-1.3*k;});
     fxRichProj(uPos,tPos,'axe',.21,()=>{
      triggerCamShake(.14,.24);
      triggerSkillFlash(tPos,0xff7a22,5.6,.3);
      fxShockRing(tPos,0xff7a22,.2,1.75,.42,.08,.25);
      fxSlashArc(tPos,0xff8a24,0xfff0c0,1.2,Math.PI/3,.1,.4,.32,1.1);
      fxSparks(tPos,0xff9a2a,15,{y:1.05,speed:4.2,grav:8.5,dur:.54,size:.11,shape:'shard',col2:0x9eb4cc});
     });
     await animPose(170,k=>{P.torso.rotation.y=-.5+1.15*k;P.armR.rotation.x=P.armR.userData.bx-1.3+1.95*k;});
     await sleep(70);
    }else if(isUlt||card&&card.n==='대지 분쇄'){
     await animPose(220,k=>{
      u.mesh.position.set(ox+(centerPos.x-ox)*.56*k,0,oz+(centerPos.z-oz+1.65)*.56*k);
      body.position.y=Math.sin(k*Math.PI)*.92;
      P.torso.rotation.x=-.42*Math.sin(k*Math.PI);
      P.armR.rotation.x=P.armR.userData.bx-1.75*k;
      P.armL.rotation.x=P.armL.userData.bx-1.45*k;
     });
     fxEarthShatter(centerPos,tList);
     await animPose(160,k=>{
      P.torso.rotation.x=.52*k;
      P.armR.rotation.x=P.armR.userData.bx-1.75+2.5*k;
      P.armL.rotation.x=P.armL.userData.bx-1.45+2.1*k;
     });
     await sleep(90);
    }else{
     // 회전 베기: 적 전열을 가르는 이중 화염 회오리
     await animPose(230,k=>{
      u.mesh.position.set(ox+(centerPos.x-ox)*.58*k,0,oz+(centerPos.z-oz+1.45)*.58*k);
      body.position.y=Math.sin(k*Math.PI)*.36;
      body.rotation.y=k*Math.PI*4;
      P.armR.rotation.z=-1.1;P.armL.rotation.z=1.1;
     });
     triggerCamShake(.16,.28);
     triggerSkillFlash(centerPos,0xff8420,6.0,.34);
     fxSlashArc(centerPos,0xff7a18,0xfff2b0,2.35,Math.PI/2,0,0,.44,1.0);
     fxSlashArc(centerPos,0xff4818,0xffd066,1.85,Math.PI/2.2,0,2.1,.48,1.35);
     fxShockRing(centerPos,0xff8822,.4,3.1,.48,.07,.28);
     tList.forEach(t=>fxSparks(t.mesh.position,0xff9226,10,{y:1.05,speed:3.8,grav:7,dur:.5,size:.1,shape:'shard',col2:0xffe066}));
     await sleep(90);
    }
   }else if(u.id==='seraphin'){
    // 세라핀 (빛의 성녀): 치유의 빛 / 수호 성역 / 천상의 축복
    await animPose(210,k=>{
     body.position.y=(isUlt?.42:.24)*Math.sin(k*Math.PI);
     P.armR.rotation.x=P.armR.userData.bx-1.35*k;
     P.armL.rotation.x=P.armL.userData.bx-.95*k;
    });
    if(isUlt||card&&card.n==='천상의 축복'){
     triggerSkillFlash(centerPos,0xffe896,6.8,.48);
     fxMagicCircle(centerPos,0xffe27a,2.65,1.02,1,0x86ffb0);
     tList.forEach(t=>{
      const p=t.mesh.position;
      fxBeamPillar(p,0xffe68a,0xffffff,.52,6.2,.85,'down');
      fxShockRing(p,0x86ffb0,.2,1.65,.58,.08,.22);
      const hg=new THREE.Group();hg.position.set(p.x,2.45,p.z);
      const hm=fxBasicMat(0xffe878,.92,true);
      const halo=new THREE.Mesh(new THREE.TorusGeometry(.55,.055,6,24),hm);halo.rotation.x=Math.PI/2;
      hg.add(halo);
      addSkillFx(hg,.88,k=>{halo.rotation.z=k*4;hg.position.y=2.45+Math.sin(k*Math.PI)*.25;hm.opacity=.92*(k<.65?1:1-(k-.65)/.35);});
     });
     fxSparks(centerPos,0xfff2b2,22,{y:3.6,speed:1.6,grav:2.2,dur:.98,size:.14,shape:'feather',upBias:.3,spread:2.2,col2:0x98ffb8});
     await sleep(160);
    }else if(card&&(card.n==='수호의 성역'||card.n==='수호 성역'||card.n==='수호의 영역')){
     triggerSkillFlash(centerPos,0xffdf80,5.8,.42);
     tList.forEach(t=>{
      const p=t.mesh.position;
      fxShieldDome(p,0xffdf80,0xffffff,1.18,.92);
      fxMagicCircle(p,0xffe28a,1.25,.82,1,0xffffff);
      fxSparks(p,0xffffff,22,{y:.2,speed:1.25,grav:.35,dur:1.08,size:.085,spiral:true,rise:true,spread:.72,col2:0xeaf4ff});
     });
     await sleep(110);
    }else{
     triggerSkillFlash(tPos,0x86ffb0,5.0,.36);
     fxBeamPillar(tPos,0x7cffaa,0xfff8d6,.48,5.6,.74,'down');
     fxMagicCircle(tPos,0x7cffaa,1.3,.78,1,0xffe48a);
     fxSparks(tPos,0x98ffb8,16,{y:.2,speed:1.6,dur:.78,size:.1,spiral:true,rise:true,spread:.85,col2:0xffe88a});
     await sleep(110);
    }
   }else if(u.id==='gaia'){
    // 가이아 (대지의 수호자): 가시 덩굴 / 생명의 장막 / 대지의 품
    if(isUlt||card&&card.n==='대지의 품'){
     await animPose(220,k=>{
      body.position.y=.22*Math.sin(k*Math.PI);
      P.armR.rotation.x=P.armR.userData.bx-1.3*k;
      P.armL.rotation.x=P.armL.userData.bx-1.1*k;
     });
     triggerSkillFlash(centerPos,0x68f088,6.6,.48);
     fxShieldDome(centerPos,0x58e078,0xc6ff8a,2.65,.98);
     fxMagicCircle(centerPos,0x58e078,2.75,1.02,1,0xd0ff88);
     tList.forEach(t=>{
      fxNatureLeaves(t.mesh.position,.85);
      fxShockRing(t.mesh.position,0xb8ff83,.2,1.6,.56,.08,.22);
     });
     fxSparks(centerPos,0xb8ff83,26,{y:.3,speed:2.0,dur:.95,size:.13,shape:'leaf',rise:true,spread:2.2,col2:0xffe88a});
     await sleep(160);
    }else if(card&&card.n==='생명의 장막'){
     await animPose(190,k=>{
      P.armR.rotation.x=P.armR.userData.bx-1.15*k;
      P.armL.rotation.x=P.armL.userData.bx-.8*k;
     });
     triggerSkillFlash(centerPos,0x6ee888,5.0,.38);
     tList.forEach(t=>{
      fxNatureLeaves(t.mesh.position,.78);
      fxShieldDome(t.mesh.position,0x58d878,0xb8ff83,1.05,.72);
     });
     await sleep(120);
    }else{
     // 가시 덩굴: 지팡이를 내리찍어 대상 발밑에서 가시 덩굴 솟구침
     await animPose(150,k=>{
      P.torso.rotation.x=-.22*k;
      P.armR.rotation.x=P.armR.userData.bx-1.35*k;
     });
     fxThornVines(tPos);
     await animPose(130,k=>{
      P.torso.rotation.x=-.22+.48*k;
      P.armR.rotation.x=P.armR.userData.bx-1.35+1.95*k;
     });
     await sleep(60);
    }
   }else if(u.id==='morgan'){
    // 모르간 (독의 연금술사): 독 단검 / 피의 시약 / 역병의 만찬
    if(card&&card.n==='피의 시약'){
     await animPose(120,k=>{P.armL.rotation.x=P.armL.userData.bx-1.1*k;});
     fxRichProj(uPos,tPos,'flask',.21,()=>{
      triggerCamShake(.12,.22);
      triggerSkillFlash(tPos,0xff2a5a,5.4,.32);
      fxShockRing(tPos,0xff2a5a,.2,1.65,.44,.07,.24);
      fxSparks(tPos,0xff3060,12,{y:1.0,speed:3.6,grav:7,dur:.52,size:.11,shape:'drop',col2:0x7dff5a});
      fxHomingOrbs(tPos,uPos,0xff2a5a,5,.5,0x7dff5a);
     });
     await sleep(190);
    }else if(isUlt||card&&card.n==='역병의 만찬'){
     await animPose(160,k=>{
      P.torso.rotation.x=.22*k;
      P.armL.rotation.x=P.armL.userData.bx-1.2*k;
      P.armR.rotation.x=P.armR.userData.bx-.9*k;
     });
     triggerCamShake(.16,.28);
     triggerSkillFlash(centerPos,0x66ff44,6.6,.45);
     fxMagicCircle(centerPos,0x58ee42,2.65,1.02,-1,0xc0285a);
     tList.forEach(t=>{
      const p=t.mesh.position;
      fxBeamPillar(p,0x62f244,0xd8ff9a,.46,4.2,.72,'up');
      fxSparks(p,0x7dff5a,9,{y:.35,speed:2.2,dur:.78,size:.13,shape:'drop',rise:true,spread:.65,col2:0xc8ff66});
      fxHomingOrbs(p,uPos,0x7dff5a,2,.58,0xff3864);
     });
     await sleep(180);
    }else{
     // 독 단검: 그림자 급습 이중 사선 독 연격
     await animPose(130,k=>{
      u.mesh.position.set(ox+(tx-ox)*.72*k,0,oz+(tz-oz+1.15)*.72*k);
      P.torso.rotation.x=.32*k;P.torso.rotation.y=.45*k;
      P.armR.rotation.x=P.armR.userData.bx-1.2*k;
     });
     triggerCamShake(.11,.2);
     triggerSkillFlash(tPos,0x7dff5a,4.8,.28);
     fxSlashArc(tPos,0x62f244,0xe0ffaa,1.15,0,.2,.68,.32,1.12);
     fxSlashArc(tPos,0x36c84a,0xb8ff70,1.05,0,-.2,-.62,.36,1.0);
     fxShockRing(tPos,0x62f244,.2,1.45,.4,.07,.22);
     fxSparks(tPos,0x7dff5a,14,{y:1.05,speed:3.6,grav:7,dur:.5,size:.1,shape:'drop',col2:0x2ea840});
     await animPose(115,k=>{
      P.torso.rotation.y=.45-.9*k;
      P.armR.rotation.x=P.armR.userData.bx-1.2+1.8*k;
      P.armL.rotation.x=P.armL.userData.bx-.9*k;
     });
    }
   }else if(u.id==='rian'){
    // 리안 (철벽의 수호기사): 방패 밀치기 / 수호의 장막 / 불굴의 진형
    if(isUlt||card&&card.n==='불굴의 진형'){
     await animPose(190,k=>{
      P.armL.rotation.x=P.armL.userData.bx-1.0*k;
      P.armR.rotation.x=P.armR.userData.bx-1.35*k;
      body.position.y=.18*Math.sin(k*Math.PI);
     });
     triggerCamShake(.15,.26);
     triggerSkillFlash(centerPos,0x8fd0ff,6.6,.46);
     fxMagicCircle(centerPos,0x78c8ff,2.75,1.02,1,0xffdf78);
     fxShockRing(centerPos,0xffdf78,.4,3.2,.56,.09,.25);
     tList.forEach(t=>{
      const p=t.mesh.position;
      fxAegisPanel(p,0x78c8ff,.86,1.15);
      fxCounterBlades(p,.95);
      fxShockRing(p,0x8fd0ff,.2,1.45,.48,.07,.2);
     });
     await sleep(160);
    }else if(card&&card.n==='수호의 장막'){
     await animPose(160,k=>{
      P.armL.rotation.x=P.armL.userData.bx-.9*k;
      P.armR.rotation.x=P.armR.userData.bx-.8*k;
     });
     triggerSkillFlash(centerPos,0x8fd0ff,5.2,.36);
     fxShockRing(centerPos,0x78c8ff,.35,2.7,.52,.07,.24);
     tList.forEach(t=>{
      fxAegisPanel(t.mesh.position,0x8fd0ff,.76,1.0);
      fxSparks(t.mesh.position,0x9ed8ff,8,{y:1.0,speed:1.8,dur:.55,size:.09,spiral:true,spread:.75});
     });
     await sleep(110);
    }else{
     // 방패 밀치기: 방패 돌진 충격벽 + 자신 보호막 전개
     await animPose(145,k=>{
      u.mesh.position.set(ox+(tx-ox)*.58*k,0,oz+(tz-oz+1.25)*.58*k);
      P.armL.rotation.x=P.armL.userData.bx-.95*k;
      P.armL.rotation.z=.48*k;
      P.torso.rotation.y=-.38*k;
     });
     triggerCamShake(.16,.26);
     triggerSkillFlash(tPos,0x8fd0ff,5.8,.3);
     fxAegisPanel(new THREE.Vector3(tPos.x,0,tPos.z+.65),0x8fd0ff,.46,1.18);
     fxShockRing(tPos,0x8fd0ff,.22,1.95,.44,.08,.26);
     fxSparks(tPos,0xa8dcff,14,{y:1.1,speed:4.2,grav:7.5,dur:.48,size:.1,shape:'shard',col2:0xffe08a});
     fxShieldDome(uPos,0x78c8ff,0xdaf0ff,1.0,.62);
     await animPose(115,k=>{P.torso.rotation.y=-.38+.68*k;});
    }
   }else if(u.id==='zephyr'){
    // 제피르 (폭풍의 궁수): 관통 사격 / 갈퀴 화살 / 폭풍의 화살비
    if(isUlt||card&&card.n==='폭풍의 화살비'){
     await animPose(165,k=>{
      u.mesh.position.z=oz+.28*k;
      body.position.y=.46*Math.sin(k*Math.PI);
      P.torso.rotation.x=-.42*k;
      P.armL.rotation.x=-2.05;
      P.armR.rotation.x=-1.85;
     });
     // 하늘로 쏘아 올리는 선도 화살 + 상공 화살비 폭풍
     fxBeamStreak(uPos,new THREE.Vector3(uPos.x,5.4,uPos.z-1.2),0x70ffe0,0xffffff,.08,.28,1.6);
     fxArrowStormRain(centerPos,tList);
     await sleep(240);
    }else{
     const isBarbed=card&&card.n==='갈퀴 화살';
     await animPose(130,k=>{
      u.mesh.position.z=oz+.28*k;
      body.position.y=.18*Math.sin(k*Math.PI);
      P.torso.rotation.y=.48*k;
      P.armL.rotation.x=-1.45;
      P.armR.rotation.x=-1.25;
     });
     // 발사 바람 고리
     fxShockRing(new THREE.Vector3(uPos.x,0,uPos.z-.45),isBarbed?0xff6680:0x70ffe0,.18,.95,.28,1.25,.28);
     fxRichProj(uPos,tPos,isBarbed?'barbed':'arrow',.16,()=>{
      triggerCamShake(.12,.2);
      triggerSkillFlash(tPos,isBarbed?0xff4d6d:0x70ffe0,5.2,.28);
      fxBeamStreak(uPos,tPos,isBarbed?0xff6680:0x66ffd9,0xffffff,.08,.26,1.24);
      fxShockRing(tPos,isBarbed?0xff4d6d:0x70ffe0,.18,1.55,.38,.08,.24);
      fxSparks(tPos,isBarbed?0xff3858:0x80ffe5,16,{y:1.2,speed:4.4,grav:6,dur:.48,size:.1,shape:'shard',col2:0xc8fff0});
      // 패시브 관통 사수: 다른 살아있는 적들에게 관통 바람 궤적 연쇄
      Combat.enemies.filter(e=>e.hp>0&&e!==target&&e.mesh).forEach(other=>{
       fxBeamStreak(tPos,other.mesh.position,0x66ffd9,0xe6fff8,.065,.32,1.2);
       fxShockRing(other.mesh.position,0x70ffe0,.14,1.05,.32,.08,.24);
       fxSparks(other.mesh.position,0x80ffe5,7,{y:1.15,speed:3.0,dur:.38,size:.08,shape:'shard'});
      });
     });
     await sleep(175);
    }
   }else if(u.id==='elara'){
    // 엘라라 (별을 읽는 마도사): 마력 파동 / 쇠약의 낙인 / 별의 붕괴
    await animPose(170,k=>{
     body.position.y=(isUlt?.48:.28)*k;
     P.armL.rotation.x=P.armL.userData.bx-.85*k;
     P.armR.rotation.x=P.armR.userData.bx-1.15*k;
    });
    if(isUlt||card&&card.n==='별의 붕괴'){
     fxStarCollapse(centerPos,tList,Combat.allies);
     await sleep(280);
    }else if(card&&card.n==='쇠약의 낙인'){
     triggerSkillFlash(centerPos,0xb56aff,5.6,.4);
     const brandTargets=tList.length?tList:[{mesh:{position:centerPos}}];
     brandTargets.forEach(t=>{
      const p=t.mesh.position;
      fxMagicCircle(p,0xb56aff,1.28,.86,-1,0xff4f8b);
      // 위에서 아래로 짓누르는 중력 약화 고리
      const dg=new THREE.Group();dg.position.set(p.x,2.6,p.z);
      const dm=fxBasicMat(0xd088ff,.9,true);
      const dr=new THREE.Mesh(new THREE.TorusGeometry(.82,.055,6,24),dm);dr.rotation.x=Math.PI/2;
      dg.add(dr);
      addSkillFx(dg,.68,k=>{dg.position.y=2.6*(1-k)+.25;dr.rotation.z=k*5;dm.opacity=.9*(1-k*.75);});
      fxSparks(p,0xc08cff,10,{y:1.35,speed:2.2,grav:4,dur:.58,size:.09,col2:0xff5a8a});
     });
     await sleep(150);
    }else{
     // 마력 파동: 보라빛 성좌 구체 + 8각 성진 폭발
     fxRichProj(uPos,tPos,'arcane',.19,()=>{
      triggerCamShake(.12,.22);
      triggerSkillFlash(tPos,0xc88cff,5.4,.32);
      fxMagicCircle(tPos,0xc88cff,1.4,.62,1,0xffe09a);
      fxShockRing(tPos,0xd09aff,.2,1.8,.42,.09,.25);
      fxSparks(tPos,0xd8a8ff,16,{y:1.15,speed:4.0,grav:3.5,dur:.54,size:.11,shape:'oct',col2:0xffe49a});
     });
     await sleep(190);
    }
   }else if(u.id==='lucian'){
    // 루시안 (전장의 음유시인): 진군가 / 즉흥 연주 / 앙코르
    if(isUlt||card&&card.n==='앙코르'){
     await animPose(185,k=>{
      body.position.y=.26*Math.sin(k*Math.PI);
      body.rotation.y=Math.sin(k*Math.PI*2)*.45;
      P.armL.rotation.x=P.armL.userData.bx-.95*k;
      P.armR.rotation.x=P.armR.userData.bx-1.35*k;
     });
     fxEncoreStage(centerPos,Combat.allies);
     await sleep(190);
    }else if(card&&card.n==='진군가'){
     await animPose(160,k=>{
      body.rotation.y=Math.sin(k*Math.PI*2)*.32;
      P.armL.rotation.x=P.armL.userData.bx-.65*k;
      P.armR.rotation.x=P.armR.userData.bx-.85*k;
     });
     triggerSkillFlash(centerPos,0xffe08a,5.2,.4);
     fxShockRing(uPos,0xffe08a,.25,3.4,.58,.1,.18);
     fxShockRing(uPos,0xffb8e0,.18,2.5,.48,.16,.14);
     tList.forEach(t=>{
      const p=t.mesh.position;
      fxShockRing(p,0xffe08a,.2,1.4,.48,.07,.2);
      fxSparks(p,0xffe08a,9,{y:.55,speed:2.0,dur:.75,size:.11,shape:'note',spiral:true,rise:true,spread:.75,col2:0xfff6c4});
     });
     await sleep(120);
    }else{
     // 즉흥 연주: 경쾌한 스텝 후 황금 레이피어 3연속 선광 찌르기
     await animPose(135,k=>{
      u.mesh.position.set(ox+(tx-ox)*.55*k,0,oz+(tz-oz+1.35)*.55*k);
      body.rotation.y=Math.sin(k*Math.PI*2)*.35;
      P.armL.rotation.x=P.armL.userData.bx-.4*k;
      P.armR.rotation.x=P.armR.userData.bx-1.25*k;
     });
     triggerCamShake(.11,.2);
     triggerSkillFlash(tPos,0xffe08a,5.2,.3);
     const fromBase=u.mesh.position.clone();
     [-.34,0,.34].forEach((off,idx)=>{
      const pA=new THREE.Vector3(fromBase.x+off*.5,0,fromBase.z);
      const pB=new THREE.Vector3(tPos.x+off,0,tPos.z);
      fxBeamStreak(pA,pB,idx===1?0xffe08a:0xffb8d8,0xffffff,.075,.3+idx*.05,1.05+idx*.15);
     });
     fxShockRing(tPos,0xffe08a,.2,1.5,.38,.08,.22);
     fxSparks(tPos,0xffe08a,14,{y:1.15,speed:3.8,grav:5,dur:.5,size:.1,shape:'note',col2:0xffb8e0});
     await sleep(110);
    }
   }
  }finally{
   resetPose();
  }
  return;
 }

 // 적 캐릭터별 공격 애니메이션
 const p=u.mesh.userData.parts||{};
 u.animLock=true;
 const resetEnemy=()=>{
  u.mesh.position.set(ox,0,oz);
  if(p.body){p.body.position.y=0;p.body.rotation.set(0,0,0);}
  if(p.armR)p.armR.rotation.set(0,0,0);
  if(p.armL)p.armL.rotation.set(0,0,0);
  if(p.staff)p.staff.rotation.set(0,0,0);
  u.animLock=false;
 };
 try{
  if(u.id==='malakar'){
   // 말라카르: 공중 부양 후 심연 대검 강타 + 암흑 파동
   await animPose(160,k=>{
    u.mesh.position.set(ox+(tx-ox)*.48*k,0,oz+(tz-oz-1.55)*.48*k);
    if(p.body)p.body.position.y=.48*k;
    if(p.armR)p.armR.rotation.x=-1.45*k;
    if(p.armL)p.armL.rotation.x=-.95*k;
   });
   spawnCombatSlashFx(tPos,0xff3b2f,1.55,true);
   await animPose(130,k=>{
    if(p.body)p.body.position.y=.48*(1-k);
    if(p.armR)p.armR.rotation.x=-1.45+2.25*k;
   });
  }else if(u.id==='cultist'){
   // 흑요석 광신도: 주술 지팡이를 치켜들고 심연 저주 구체 발사
   await animPose(160,k=>{
    if(p.staff)p.staff.rotation.x=-.65*k;
    if(p.armR)p.armR.rotation.x=-.95*k;
    if(p.body)p.body.rotation.x=-.15*k;
   });
   spawnProjFx(uPos,tPos,0xff4f8b,'bolt',190);
   await animPose(120,k=>{
    if(p.staff)p.staff.rotation.x=-.65+1.05*k;
    if(p.body)p.body.rotation.x=-.15+.25*k;
   });
  }else if(u.id==='stalker'){
   // 심연 추적자: 낮게 웅크렸다가 맹수처럼 도약해 쌍수 칼날 클로 교차 할퀴기
   await animPose(140,k=>{
    u.mesh.position.set(ox+(tx-ox)*.74*k,0,oz+(tz-oz-1.2)*.74*k);
    if(p.body){p.body.position.y=Math.sin(k*Math.PI)*.55;p.body.rotation.x=.28*k;}
    if(p.armL)p.armL.rotation.x=-1.25*k;
    if(p.armR)p.armR.rotation.x=-1.25*k;
   });
   spawnCombatSlashFx(tPos,0x52e5ff,1.2,false);
   await animPose(110,k=>{
    if(p.armL)p.armL.rotation.x=-1.25+1.9*k;
    if(p.armR)p.armR.rotation.x=-1.25+1.9*k;
   });
  }else{
   // 가시 석상병: 육중하게 전진해 양 거석 팔을 들어올려 지면 강타
   await animPose(170,k=>{
    u.mesh.position.set(ox+(tx-ox)*.45*k,0,oz+(tz-oz-1.4)*.45*k);
    if(p.armL)p.armL.rotation.x=-1.35*k;
    if(p.armR)p.armR.rotation.x=-1.35*k;
   });
   spawnCombatSlashFx(tPos,0x74f288,1.35,true);
   await animPose(130,k=>{
    if(p.armL)p.armL.rotation.x=-1.35+2.05*k;
    if(p.armR)p.armR.rotation.x=-1.35+2.05*k;
   });
  }
 }finally{
  resetEnemy();
 }
}

async function executeAllyPlan(p){
 const c=p.card, u=Combat.allies.find(a=>a.id===c.heroId); if(!u||u.hp<=0)return;
 const starMult=starMultiplier(c);
 const hIdx=Combat.hand.findIndex(x=>x.uid===c.uid); if(hIdx>=0)Combat.hand.splice(hIdx,1); renderHand();
 let targets=[];
 if(c.tg==='all')targets=Combat.enemies.filter(e=>e.hp>0);
 else if(c.tg==='allies')targets=Combat.allies.filter(a=>a.hp>0);
 else if(c.tg==='enemy'||c.tg==='ally'){
  const target=[...Combat.enemies,...Combat.allies].find(v=>v.uid===p.targetUid&&v.hp>0);
  if(target&&target.side===(c.tg==='enemy'?'enemy':'ally'))targets=[target];
  else if(c.tg==='enemy'){const es=Combat.enemies.filter(e=>e.hp>0);if(es.length)targets=[es[ri(0,es.length-1)]];}
 }
 // 빛의 방패는 선택 대상이 아니라 항상 살아 있는 모든 아군에게 부여한다.
 if(c.lightShield)targets=Combat.allies.filter(a=>a.hp>0);
 const damageTargets=c.supportAll?Combat.enemies.filter(e=>e.hp>0):targets;
 Combat.activeAction={u,t:targets[0]||damageTargets[0]||null,c}; Combat.activeTarget=targets[0]||damageTargets[0]||null; renderUnitBadges();
 logC(`⚔ <b>${u.name}</b>: [${c.n}] 사용`);
 await lungeUnit(u,1,targets[0]||damageTargets[0]||null,c,targets.length?targets:damageTargets);
 if(c.selfCost)u.hp=Math.max(1,u.hp-c.selfCost);
 if(c.pow||c.flat){
  let base=(c.pow?(u[c.stat||'str']*c.pow):c.flat)*starMult;
  if(c.aliveBonus)base+=Combat.enemies.filter(e=>e.hp>0).length*c.aliveBonus*starMult;
  if(c.crit)base*=c.crit;
  u._zephyrSplashTriggered=false;
  u._zephyrCanSplash=u.id==='zephyr'&&damageTargets.length===1;
  damageTargets.forEach(t=>{
   u._pierce=!!c.pierce; const dealt=dealDamage(u,t,base,false);u._pierce=false;
   if(c.exec&&t.hp>0&&t.hp/t.maxHp<=c.exec){t.hp=0;popText(t,'처형!','#ff2a4a');}
   if(c.drain&&dealt>0){const hl=Math.round(dealt*c.drain*starMult);u.hp=Math.min(u.maxHp,u.hp+hl);popText(u,`+${hl}`,'#6fd48a');}
   if(c.defDown)t.st.defDown=Math.max(t.st.defDown||0,Math.round(c.defDown*starMult));
   if(c.wk)t.st.wk=Math.max(t.st.wk||0,Math.round(c.wk*starMult));
   if(c.psn){t.st.psn=(t.st.psn||0)+Math.round(c.psn*starMult);t.st.psnTurns=4;}
   if(c.bld){t.st.bld=(t.st.bld||0)+Math.round(c.bld*starMult);t.st.bldTurns=4;if(c.bldPct)t.st.bldPct=c.bldPct*starMult;}
   if(c.venom){t.st.venom=(t.st.venom||0)+Math.round(c.venom*starMult);t.st.venomTurns=5;}
   if(c.stun&&u.ult>=4)t.st.stun=Math.round(c.stun*starMult);
  });
  u._zephyrSplashTriggered=false;
  u._zephyrCanSplash=false;
 } else {
  damageTargets.forEach(t=>{if(c.wk)t.st.wk=Math.max(t.st.wk||0,Math.round(c.wk*starMult));});
 }
 if(u.id==='lucian'&&c.t==='지원')Combat.enemies.filter(e=>e.hp>0).forEach(t=>dealDamage(u,t,4,false));
 if(c.shieldDamage){const amount=Math.round(u.shd*starMult);Combat.enemies.filter(e=>e.hp>0).forEach(t=>dealDamage(u,t,amount,true));}
 if(c.heal){SFX.heal();targets.forEach(t=>{const amount=(c.healStat?u[c.healStat||'str']:c.heal)*starMult;t.hp=Math.min(t.maxHp,t.hp+amount);popText(t,`+${Math.round(amount)}`,'#6fd48a');});}
 if(c.shd){const amount=Math.round(c.shd*starMult);targets.forEach(t=>{t.shd=(t.shd||0)+amount;popText(t,`🛡+${amount}`,'#7fc8ff');});}
 if(c.shdAll){const amount=Math.round(c.shdAll*starMult);Combat.allies.filter(a=>a.hp>0).forEach(t=>{t.shd+=amount;popText(t,`🛡+${amount}`,'#7fc8ff');});}
 if(c.reflect)targets.forEach(t=>t.st.reflect=c.reflect*starMult);
 if(c.lightShield)targets.forEach(t=>{t.st.lightShield=true;});
 if(c.cleanse)targets.forEach(t=>{t.st.wk=0;t.st.psn=0;t.st.bld=0;t.st.venom=0;});
 if(c.spdUp)targets.forEach(t=>{const amount=Math.round(c.spdUp*starMult);t.st.spd=(t.st.spd||0)+amount;if(c.spdDur)t.st.spdTurns=Math.max(t.st.spdTurns||0,c.spdDur);popText(t,`속도 +${amount}`,'#ffe08a');});
 if(c.cnt)targets.forEach(t=>{t.st.cnt=Math.max(t.st.cnt||0,Math.round(c.cnt*starMult));});
 if(c.taunt){targets.forEach(t=>{t.st.taunt=Math.round(c.taunt*starMult);});}
 if(c.selfShd){const amount=Math.round(c.selfShd*starMult);u.shd+=amount;popText(u,`🛡+${amount}`,'#7fc8ff');}
 if(u.id==='rian'&&(c.shd||c.shdAll)){u.st.guardReduction=Math.min(.5,(u.st.guardReduction||0)+.05);}
 if(u.id==='gaia'&&(c.shd||c.shdAll)){u.hp=Math.min(u.maxHp,u.hp+5);}
 if(c.supportAll)Combat.allies.filter(a=>a.hp>0).forEach(t=>{const amount=Math.round((c.shd||0)*starMult);t.shd+=amount;if(amount)popText(t,`🛡+${amount}`,'#7fc8ff');});
 if(c.kind==='ult'&&u.id==='kain'){u.st.atkMult=c.atkMult||3;u.st.atkTurns=c.atkDur||5;popText(u,`힘 x${u.st.atkMult}`,'#ff9a5e');}
 if(c.allyUlt)Combat.allies.forEach(a=>{if(a.hp>0)a.ult=Math.min(5,a.ult+Math.round(c.allyUlt*starMult));});
 if(c.kind==='ult'){u.ult=0;SFX.ult();} else {u.ult=Math.min(5,u.ult+1);if(u.ult>=5&&!Combat.hand.some(h=>h.heroId===u.id&&h.kind==='ult')&&!Combat.plans.some(p=>p.card.heroId===u.id&&p.card.kind==='ult')){const ultCard={...u.hero.ult,kind:'ult',t:'필살',heroId:u.id,heroName:u.name,glyph:u.glyph,attr:u.attr,uid:cardUid++};if(Combat.hand.length>=6)Combat.hand.pop();Combat.hand.unshift(ultCard);}}
 Combat.activeAction=null;Combat.activeTarget=null;Combat.turnDone[u.uid]=true;renderCombatUI();await sleep(340);
}

async function executeEnemyTurn(en){
 if(en.hp<=0)return;
 if(en.st?.stun>0){logC(`💫 <b>${en.name}</b> 기절 중`);en.st.stun--;return;}
 const alive=Combat.allies.filter(a=>a.hp>0);
 if(!alive.length)return;
 const t=pickEnemyTarget(en,alive);
 Combat.activeAction={u:en,t,c:null};
 Combat.activeTarget=t;
 renderUnitBadges();
 const pattern=en.id==='stalker'&&t.hp/t.maxHp<=.5?'약점 추격':en.id==='cultist'?'위협 집중':en.id==='thorn'?'방어막 분쇄':en.id==='malakar'?'처형 표적':'';
 logC(`💀 <b>${en.name}</b> ▶ ${t.name} 공격${pattern?` <span style="color:#ffb36b">(${pattern})</span>`:''}`);
 await lungeUnit(en,-1,t,null);
 let damage=en.atk;
 if(en.id==='stalker'&&t.hp/t.maxHp<=.5)damage=Math.round(damage*1.2);
 if(en.id==='malakar'&&Combat.turn%3===0)damage=Math.round(damage*1.15);
  dealDamage(en,t,damage,false);
  Combat.activeAction=null;
  Combat.activeTarget=null;
  Combat.turnDone[en.uid]=true;
  renderCombatUI();
 await sleep(340);
}

function pickEnemyTarget(en,alive){
 const taunter=alive.find(a=>(a.st?.taunt||0)>0); if(taunter)return taunter;
 const list=[...alive];
 if(en.id==='cultist')return list.sort((a,b)=>(b.str+b.agi)-(a.str+a.agi)||a.hp-b.hp)[0];
 if(en.id==='thorn')return list.sort((a,b)=>(b.shd||0)-(a.shd||0)||b.vit-a.vit)[0];
 return list.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||a.hp-b.hp)[0];
}

function tickStatusEffects(){
 [...Combat.allies,...Combat.enemies].forEach(u=>{
  if(u.hp<=0)return;
  if(u.st.venom>0){const d=Math.max(1,Math.round(u.maxHp*.05));u.hp=Math.max(0,u.hp-d);popText(u,`맹독 -${d}`,'#c86cff');u.st.venom=Math.max(0,u.st.venom-1);}
  if(u.st.psn>0){const d=Math.max(1,Math.round(u.maxHp*.01));u.hp=Math.max(0,u.hp-d);popText(u,`중독 -${d}`,'#7dff5a');u.st.psn=Math.max(0,u.st.psn-1);}
  if(u.st.bld>0){const d=u.st.bldPct?Math.max(1,Math.round(u.maxHp*u.st.bldPct)):u.st.bld;u.hp=Math.max(0,u.hp-d);popText(u,`출혈 -${d}`,'#ff4a4a');u.st.bld=Math.max(0,u.st.bld-1);}
  if(u.st.wk>0)u.st.wk--;
  if(u.st.defDown>0)u.st.defDown--;
  if(u.st.cnt>0)u.st.cnt--;
  if(u.st.taunt>0)u.st.taunt--;
  if(u.st.stun>0)u.st.stun--;
  if(u.st.earthProtect>0)u.st.earthProtect--;
  if(u.st.atkTurns>0){u.st.atkTurns--;if(u.st.atkTurns<=0)u.st.atkMult=0;}
  if(u.st.spd>0){if(u.st.spdTurns>0){u.st.spdTurns--;if(u.st.spdTurns<=0)u.st.spd=0;}else u.st.spd=0;}
  if(u.side==='ally'&&u.hp<=0)burnDeadHeroCards(u);
  if(u.side==='enemy'&&u.hp<=0&&Game.run?.stats){Game.run.stats.kills++;}
 });
}

function checkCombatEnd(){
 Combat.allies.filter(a=>a.hp<=0).forEach(burnDeadHeroCards);
 [...Combat.allies,...Combat.enemies].forEach(leaveDeathLiquid);
 if(Combat.enemies.every(e=>e.hp<=0)){
  if(Combat.allies.some(a=>a.hp>0)){
   Combat.allies.forEach(a=>{if(a.hp<=0)a.hp=Math.max(1,Math.round(a.maxHp*.5));Game.hp[a.id]=Math.max(1,a.hp);});
  }
  const n=Combat.node;
  advance(n);
  Game.run.stats.battles++;
  const g=n.type==='BOSS'?60:n.type==='ELITE'?32:ri(14,22);
  Game.gold+=g;
  SFX.coin();
	  clearTargetArrows();
		  if(n.type==='BOSS'){
			   if((n.act??0)===0){
			    clearSkillFx();
			    goto('TITLE');
			    setTimeout(showBetaEndNotice,1300);
			    return true;
			   }
		   goto('MAP');
		   if(n.act<2)setTimeout(()=>relicModal(n,'⚔ 막 보스 격파!',`골드 +${g}G 획득! 다음 막으로 진입합니다.`,2),450);
		   else setTimeout(victory,450);
	  }else{
   goto('MAP');
   setTimeout(()=>relicModal(n,'⚔ 전투 승리!',`전리품 골드 +${g}G 획득!`,n.type==='ELITE'?2:1),450);
  }
  return true;
 }
 if(Combat.allies.every(a=>a.hp<=0)){
  clearTargetArrows();
  goto('MAP');
  setTimeout(defeat,450);
  return true;
 }
 return false;
}

async function resolveTurn(){
 if(Combat.busy||Combat.phase!=='PLAYER')return;
 Combat.busy=true;
 Combat.phase='EXEC';
 setCombatLowerUiAway(true);
 Combat.sel=null;
 renderCombatUI();
 const actions=[];
 Combat.plans.forEach(p=>{
  const u=Combat.allies.find(a=>a.id===p.card.heroId);
  if(u&&u.hp>0)actions.push({side:'ally',spd:effSpd(u),plan:p});
 });
 Combat.enemies.forEach(en=>{
  if(en.hp>0)actions.push({side:'enemy',spd:effSpd(en),enemy:en});
 });
 actions.sort((a,b)=>b.spd-a.spd);

 for(const act of actions){
  if(Game.state!=='COMBAT')return;
  if(act.side==='ally')await executeAllyPlan(act.plan);
  else await executeEnemyTurn(act.enemy);
  if(checkCombatEnd()){Combat.busy=false;return;}
 }

 tickStatusEffects();
 renderCombatUI();
 await sleep(300);
 if(checkCombatEnd()){Combat.busy=false;return;}

 Combat.turn++;
 Combat.busy=false;
 startPlayerTurn(false);
}

function useCombatItem(idx){
 if(Combat.busy||Combat.phase!=='PLAYER')return;
 const it=Combat.items[idx];
 if(!it||it.used||it.cd>0)return;
 const def=itemById(it.id);
 if(def.cat==='패시브')return;
 SFX.pick();
 if(it.id==='warhorn'){Combat.buffs.dmgMult*=1.3;logC('📯 <b>분노의 뿔피리</b>: 이번 턴 아군 피해 +30%');}
 else if(it.id==='whet'){Combat.buffs.bonusAtk+=6;logC('🪨 <b>처형인의 숫돌</b>: 이번 턴 공격 피해 +6');}
 else if(it.id==='molotov'){Combat.enemies.forEach(en=>{if(en.hp>0)dealDamage(null,en,8,true);});logC('🔥 <b>유황 화염병</b>: 적 전체 8 피해');}
 else if(it.id==='flask'){const low=Combat.allies.filter(a=>a.hp>0).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(low){low.hp=Math.min(low.maxHp,low.hp+10);popText(low,'+10','#6fd48a');logC(`🍶 <b>생명의 샘물병</b>: ${low.name} 10 회복`);}}
 else if(it.id==='potion'){const low=Combat.allies.filter(a=>a.hp>0).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(low){low.hp=Math.min(low.maxHp,low.hp+25);popText(low,'+25','#6fd48a');logC(`🧪 <b>치유 물약</b>: ${low.name} 25 회복`);}}
 else if(it.id==='bell'){Combat.allies.forEach(a=>{if(a.hp>0){a.st.wk=0;a.st.psn=0;a.hp=Math.min(a.maxHp,a.hp+5);popText(a,'정화 +5','#6fd48a');}});logC('🔔 <b>정화의 종</b>: 약화·중독 해제 & 5 회복');}
 else if(it.id==='hourglass'){dealCardsAnim(drawCards(3),false);logC('⏳ <b>시간의 모래시계</b>: 카드 3장 보충');}
 else if(it.id==='orb'){if(Combat.hand.length)Combat.hand.shift();dealCardsAnim(drawCards(2),false);logC('🔮 <b>예언가의 구슬</b>: 카드 교체 및 2장 보충');}
 else if(it.id==='scroll'){const t=Combat.enemies.find(en=>en.hp>0);if(t){dealDamage(null,t,14,true);t.st.spd=-3;logC(`📜 <b>번개 두루마리</b>: ${t.name} 14 피해 & 속력 -3`);}}

 if(def.cat==='액티브')it.used=true;
 else if(def.cat==='재사용')it.cd=it.id==='flask'?3:2;
 else if(def.cat==='1회용'){
  it.n--;
  const invEntry=invOf(it.id);
  if(invEntry){invEntry.n--;if(invEntry.n<=0)Game.inv.splice(Game.inv.indexOf(invEntry),1);}
  if(it.n<=0)Combat.items.splice(idx,1);
 }
 renderCombatUI();
 checkCombatEnd();
}

function startCombat(n){
 while(cUnitGroup.children.length){
  const m=cUnitGroup.children[0];
  cUnitGroup.remove(m);
  disposeModel(m);
 }
 clearTargetArrows();
 clearDeathLiquids();
 clearSkillFx();
 Combat.node=n;
 Combat.turn=1;
 Combat.phase='PLAYER';
 Combat.plans=[];
 Combat.sel=null;
 Combat.busy=false;
 Combat.activeTarget=null;
 Combat.activeAction=null;
 Combat.items=Game.inv.map(e=>({id:e.id,n:e.n,cd:0,used:false}));

 let uid=1;
 Combat.allies=Game.party.map((id,i)=>{
  const h=heroOf(id);
  const mesh=buildHero(h);
  const pos=ALLY_POS[i]||[0,0,3.6];
  mesh.position.set(...pos);
  mesh.rotation.y=Math.PI;
  cUnitGroup.add(mesh);
  return {
   uid:'a'+(uid++),side:'ally',id:h.id,name:h.name,attr:h.attr,glyph:h.glyph,hero:h,
   hp:Game.hp[id]??campStats(h).maxHp,maxHp:campStats(h).maxHp,str:campStats(h).str,vit:h.st.vit,def:campStats(h).def,agi:h.st.agi,spd:h.st.spd,
   shd:hasPassive('charm')?4:0,ult:hasPassive('rune')?1:0,
   st:{spd:hasPassive('feather')?1:0,wk:0,psn:0,bld:0,venom:0,defDown:0,cnt:0,stun:0,taunt:0,reflect:0,guardReduction:0,atkMult:0,atkTurns:0,earthProtect:0},
   mesh
  };
 });

	 Combat.enemies=(n.en||[]).map((en,i)=>{
  const hardHp=Math.round(en.hp*1.55),hardAtk=Math.round(en.atk*1.5);
	  const mesh=buildEnemyModel(en);
  const pos=ENEMY_POS[i]||[0,0,-3.8];
  mesh.position.set(...pos);
  cUnitGroup.add(mesh);
  return {
   uid:'e'+(uid++),side:'enemy',id:en.id,name:en.n,attr:en.attr,glyph:en.glyph,
	   hp:hardHp,maxHp:hardHp,atk:hardAtk,spd:en.spd,shd:0,
   st:{spd:0,wk:0,psn:0,bld:0,venom:0,defDown:0,cnt:0,stun:0,taunt:0,reflect:0,guardReduction:0,atkMult:0,atkTurns:0,earthProtect:0},
   mesh
  };
 });

 $('#combatLog').innerHTML='';
 logC('⚔ 전투 개시! 기본 스킬 카드가 지급됩니다.');
 renderGold();
 goto('COMBAT');
 setTimeout(()=>{
  if(Game.state==='COMBAT')startPlayerTurn(true);
 },410);
}

const cRay=new THREE.Raycaster(),cMouse=new THREE.Vector2();
combatR.domElement.addEventListener('pointerdown',e=>{
 if(Game.state!=='COMBAT'||!Combat.sel||Combat.busy)return;
 const r=combatR.domElement.getBoundingClientRect();
 cMouse.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
 cRay.setFromCamera(cMouse,cCam);
 const all=[...Combat.allies,...Combat.enemies].filter(u=>u.hp>0&&u.mesh);
 for(const u of all){
  if(cRay.intersectObject(u.mesh,true).length){
   pickTarget(u);
   return;
  }
 }
});

function combatFrame(dt,t){
 const fdt=Math.min(dt||.016,.05);
 for(let i=cSkillFxList.length-1;i>=0;i--){
  const it=cSkillFxList[i];
  it.t+=fdt;
  const k=Math.min(1,it.t/it.dur);
  it.onUpdate(k,fdt);
  if(it.t>=it.dur){
   cFxGroup.remove(it.g);
   disposeModel(it.g);
   cSkillFxList.splice(i,1);
  }
 }
 if(cFlashState.dur>0&&cFlashState.t<cFlashState.dur){
  cFlashState.t+=fdt;
  const fk=Math.min(1,cFlashState.t/cFlashState.dur);
  cSkillFlash.intensity=cFlashState.inten*(1-fk)*(1-fk);
 }else if(cSkillFlash.intensity>0){
  cSkillFlash.intensity=0;
 }
 if(cShake.dur>0&&cShake.t<cShake.dur){
  cShake.t+=fdt;
  const sk=1-Math.min(1,cShake.t/cShake.dur);
  const a=cShake.amp*sk*sk;
  cCam.position.set(cCamBase.x+(Math.random()-.5)*2*a,cCamBase.y+(Math.random()-.5)*1.4*a,cCamBase.z);
  cCam.lookAt(cCamBase.lx,cCamBase.ly,cCamBase.lz);
 }else if(cCam.position.x!==cCamBase.x||cCam.position.y!==cCamBase.y||cCam.position.z!==cCamBase.z){
  cCam.position.set(cCamBase.x,cCamBase.y,cCamBase.z);
  cCam.lookAt(cCamBase.lx,cCamBase.ly,cCamBase.lz);
 }
 cTorches.forEach(o=>{
  const f=.85+Math.sin(t*13+o.ph)*.12+Math.sin(t*21+o.ph*2)*.08;
  o.L.intensity=1.3*f;
  o.fl.scale.set(1,f*1.2,1);
 });
 Combat.allies.forEach(a=>{
  if(a.mesh)a.mesh.visible=a.hp>0;
  if(a.hp>0&&a.mesh&&!a.animLock)animateHero(a.mesh,t);
 });
 Combat.enemies.forEach((en,i)=>{
  if(!en.mesh)return;
  en.mesh.visible=en.hp>0;
  if(en.hp>0){
   const p=en.mesh.userData.parts||{};
   if(!en.animLock&&p.body)p.body.position.y=Math.sin(t*1.9+i)*.045;
   if(p.head)p.head.rotation.y=Math.sin(t*1.1+i)*.12;
   if(p.core){p.core.rotation.y=t*1.8;p.core.rotation.x=Math.sin(t*1.4)*.25;}
   if(p.cRing)p.cRing.rotation.z=-t*1.1;
   if(p.orb)p.orb.position.y=(en.id==='malakar'?-.95:1.02)+Math.sin(t*2.6+i)*.08;
   if(p.halo)p.halo.rotation.z=t*.85;
   if(p.cape)p.cape.rotation.x=.12+Math.sin(t*2.1+i)*.05;
   if(p.tail)p.tail.rotation.y=Math.sin(t*3.2+i)*.28;
   if(!en.animLock&&p.armL)p.armL.rotation.x=Math.sin(t*2.0+i)*.09;
   if(!en.animLock&&p.armR)p.armR.rotation.x=-Math.sin(t*2.0+i)*.09;
  }
 });
 cArrowMeshes.forEach((m,i)=>{
  m.position.y=.02+Math.sin(t*4+i)*.015;
 });
 if(Game.state==='COMBAT')renderUnitBadges();
 combatR.render(cScene,cCam);
}

/* ============ 이벤트 바인딩 ============ */
$('#tStart').onclick=()=>{SFX.click();newGame();goto('DRAFT');};
$('#tHelp').onclick=()=>{SFX.click();$('#help').style.display='flex';};
$('#helpClose').onclick=()=>{SFX.click();$('#help').style.display='none';};
$('#btnToTitle').onclick=()=>{SFX.click();goto('TITLE');};
$('#btnHire').onclick=()=>{SFX.click();hire();};
$('#btnGo').onclick=()=>{if(!Game.hired)return;SFX.click();startRun();};
$('#btnAll').onclick=()=>{SFX.click();selectNpc(-1);};
$('#tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;SFX.click();Shop.tab=b.dataset.c;renderTabs();renderItems();
 const np=getShopNpc(Shop.sel);if(np){Say.cur='';say(Shop.tab==='전체'?np.greet:np.lines[Shop.tab]);}};
$('#items').onclick=e=>{const b=e.target.closest('.buy');if(b)buy(b.dataset.id);};
$('#items').onmousemove=e=>{const row=e.target.closest('.item');if(!row||row===lastRow)return;lastRow=row;SFX.hover();
 if(performance.now()<Shop.quiet)return;const it=itemById(row.dataset.id);if(it)say(it.desc,12);};
$('#btnEnter').onclick=()=>{if(Game.introMode&&Game.sanctumPicked==null){SFX.err();return;}SFX.click();if(Game.introMode){Game.introMode=false;goto('MAP');}else if(Game.mode==='run'){expandCurrentMapNode();goto('MAP');}else openOverlay();};
$('#btnBackDraft').onclick=()=>{SFX.click();goto('DRAFT');};
$('#ovBack').onclick=()=>{SFX.click();$('#ovMaze').style.display='none';};
$('#ovGo').onclick=()=>{SFX.click();startRun();};
function openAbandonPrompt(fromCombat=false){SFX.click();modal(mHead('☰','정말 원정을 포기하시겠습니까?','현재 원정을 포기하면 진행 상황이 종료됩니다. 포기하시려면 아래 버튼을 한 번 더 누르십시오.')+
 btnRow(mBtn('back','◀ 계속 진행'),mBtn('quit','네, 원정 포기',1,false)),{back:closeModal,quit:()=>{
  if(fromCombat){goto('MAP');setTimeout(()=>runResult('abandon'),410);}
  else{closeModal();runResult('abandon');}
 }});}
$('#btnMapQuit').onclick=openAbandonPrompt;
$('#btnCombatQuit').onclick=()=>{openAbandonPrompt(true);};
$('#btnCombatBag').onclick=()=>{if(Game.state!=='COMBAT')return;SFX.click();bagSelectedId=null;renderBagInventory();renderCombatItems();$('#combatBagModal').style.display='flex';};
$('#bagClose').onclick=()=>{SFX.click();$('#combatBagModal').style.display='none';};
$('#bagUseBtn').onclick=()=>{if(Game.state!=='COMBAT'||!bagSelectedId)return;const idx=Combat.items.findIndex(x=>x.id===bagSelectedId);if(idx>=0)useCombatItem(idx);};
$('#btnClearPlan').onclick=()=>{if(Combat.busy||Combat.phase!=='PLAYER')return;SFX.drop();Combat.plans=[];Combat.sel=null;renderCombatUI();};
$('#btnEndTurn').onclick=()=>{SFX.click();resolveTurn();};

addEventListener('keydown',e=>{
 const isAdminE=e.code==='KeyE'||String(e.key||'').toLowerCase()==='e';
 if(isAdminE&&$('#cfgModal')?.style.display==='flex'&&$('#adminKeyModal')?.style.display!=='flex'&&$('#adminPanelModal')?.style.display!=='flex'){
  e.preventDefault();
  adminECount++;
  if(adminECount>=3){adminECount=0;openAdminKeyPrompt();}
  return;
 }
 if(e.key==='Escape'&&$('#adminPanelModal')?.style.display==='flex'){SFX.click();$('#adminPanelModal').style.display='none';return;}
 if(e.key==='Escape'&&$('#adminKeyModal')?.style.display==='flex'){SFX.click();closeAdminKeyPrompt();return;}
			 if((e.key==='Escape'||e.key==='Enter')&&$('#betaEndModal')?.style.display==='flex'){SFX.click();$('#betaEndModal').style.display='none';return;}
		 if(e.key==='Escape'&&$('#cfgModal').style.display==='flex'){SFX.click();$('#cfgModal').style.display='none';return;}
		 if(e.key==='Escape'&&$('#combatBagModal').style.display==='flex'){SFX.click();$('#combatBagModal').style.display='none';return;}
 if(e.key==='Enter'&&Game.state==='TITLE'&&$('#help').style.display!=='flex'&&$('#cfgModal').style.display!=='flex'&&$('#betaEndModal')?.style.display!=='flex'){SFX.click();newGame();goto('DRAFT');}
 if(Game.state==='DRAFT'){
  if(e.key==='ArrowRight')preview(Game.preview+1);
  if(e.key==='ArrowLeft')preview(Game.preview-1);
  if(e.key==='ArrowDown')preview(Game.preview+2);
  if(e.key==='ArrowUp')preview(Game.preview-2);
 }else if(Game.state==='TOWER_EXTERIOR'){
  if(e.key==='1'){SFX.click();selectNpc((Game.mode==='run'&&!Game.introMode)?3:Game.prepNpc);}
  if(e.key==='Escape'){if($('#ovMaze').style.display==='flex')$('#ovMaze').style.display='none';else if(Shop.sel>=0)selectNpc(-1);}
 }else if(Game.state==='MAP'&&e.key==='Escape')closeModal();
});

/* ============ 메인 루프 & 초기화 ============ */
function loop(){
 requestAnimationFrame(loop);
 const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
 if(Game.state==='TITLE'||Game.state==='MAP'){bgFrame(dt,t);if($('#mapModal')?.classList.contains('camp-mode'))campFrame(dt,t);}
 else if(Game.state==='DRAFT'){drawDraft(dt,t);drawRecruit(dt,t);}
 else if(Game.state==='TOWER_EXTERIOR')shopFrame(dt,t);
 else if(Game.state==='COMBAT')combatFrame(dt,t);
}
window.__ready=true;
// Debug/test hook (read-only use): smoke tests inspect game state through it.
window.__labyrtene={Game,Combat};
applyGfx();
fit();
loop();
