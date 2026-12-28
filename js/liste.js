// Modifie la liste entre les deux accents graves, une oeuvre par ligne : "562. Titre ✅🔴"
const LISTE = `
🕑 Depuis 2017 🕐

🏷️ Type
🟣 Manhwa
🟨 Light novel

📖 Lecture
✅ Terminée
❎ Commencée

📺 Animé
☑️ Terminé
🔵 Commencé

🎬 Live action
⚪ Terminé
⬜ Commencé

📦 Collection
❌ Possédé en intégralité
🔴 En cours d'acquisition
🔶 À acheter

🌟 Favoris : Usogui / After God / Kagurabachi 🌟

✨ Total possédé: 526✨
🔥 Collectors: 54 🔥
💲Valeur totale estimée: 4174€💲

1. Jojo part 1 : Phantom Blood ✅☑️
2. Jojo part 2 : Battle Tendency ❎☑️
3. Jojo part 3:Stardust Crusader ❎☑️
4. Jojo part 4:Diamond is Umbrea... 🔵
5. Jojo part 5 : Golden Wind ❎🔵
6. Jojo part 6 : Stone Ocean ✅☑️
7. Jojo part 7 : Steel Ball Run ✅
8. Jojo part 8 : Jojolion ✅
9. Jojo part 9: The Jojolands ✅
10. Jjk 0 ✅❌
11. Under Execution, Under... ✅
12. Crazy D. Demonic Hearthbreak ✅
13. Thus Spoke Kishibe Rohan ✅☑️
14. Dead Man's Questions ✅
15. Fullmetal alchemist ✅🔵🔴
16. Naruto ✅🔵🔴
17. Boruto ✅🔵
18. Naruto: Konoha's Story ✅
19. Naruto: Sasuke's Story ✅
20. Parasyte The Maxim ✅☑️❌
21. L'attaque des titans ✅☑️❌
22. L'attaque des titans Before the fall ✅🔴
23. L'attaque des titans lost girls ✅
24. L'attaque des titans birth of Levi ✅
25. Bleach ✅☑️
26. Burn The Witch ✅❌
27. One piece ✅🔵🔴
28. One punch man ✅🔵
29. Black buttler ☑️
30. Tokyo Ghoul ✅☑️🔴
31. Tokyo Ghoul Re ✅☑️🔴
32. Tower of god 🟣✅🔵
33. The god of high-school 🟣✅🔵
34. Bâtard 🟣✅❌
35. Zelda ocarina of time ✅❌
36. Zelda majora's mask ✅❌
37. Zelda oracle of age /season ✅❌
38. Uzumaki ✅❌
39. The enigma of amigara fall ✅
40. Megaman Megamix ✅❌
41. Détective Conan ❎
42. Sword art online 🔵
43. Platinum end ✅🔵🔴
44. Death note ✅☑️⬜❌
45. Demon slayer ✅🔵
46. Fairy tail ✅🔵🔴
47. Fairy tail 100 years quest ❎
48. Jojo Over Heaven 🟨✅
49. Chainsaw Man ✅☑️❌
50. Mob psycho 100 ✅🔵🔴
51. Black clover ✅🔵🔴
52. Seven deadly sins ❎☑️
53. Hunter X Hunter ✅☑️
54. Blue exorcist ✅☑️
55. Magus of The Library ❎
56. The promised neverland ✅🔵🔴
57. Sergent Keroro ❎
58. Yakitate Ja-pan ✅
59. Assassination classroom ✅☑️🔴
60. Le samouraï insaisissable ❎
61. Jujutsu kaisen ✅☑️🔶
62. Dandadan ✅
63. Kaiju n°8 ✅🔴
64. Mashle ✅
65. Dr Stone ✅🔵
66. Sakamoto days ✅🔵
67. Devilman crybaby ☑️
68. Battle game in 5 seconds ✅☑️🔴
69. Ace Novel ✅
70. Broken Blade ✅
71. Tomie ✅❌
72. L'atelier des sorciers ❎🔵
73. Ajin ✅🔵❌
74. Noragami ✅
75. Beelzebub ✅🔴
76. Hideout ✅❌
77. Akira ✅🔶
78. Yomotsuhegui ✅❌
79. Monster ✅
80. Evil Heroes ❎
81. Choujin X ✅🔴
82. Fire Force ✅🔵
83. Soul Eater ✅🔴
84. D-Gray Man ✅
85. 666 Satan ✅🔴
86. Les liens du sang ✅🔶
87. B the beginning ☑️
88. Sky-high survival ❎🔵🔴
89. Bonne nuit Punpun ✅🔴
90. Spy X Family ❎🔵🔴
91. Tokyo Revengers ✅🔵🔴
92. A silent voice ✅🔶
93. Berserk ✅🔶
94. Birdmen ✅🔴
95. Ascension ✅🔶
96. Alice in borderland ✅⚪🔴
97. Alice in Borderland retry ✅🔶
98. Alice on Border road ✅🔶
99. Thermae romae ❎
100. Four knights of apocalypse ❎
101. Bokura no ketsumei ✅
102. Defense devil ✅
103. Diabolic garden ✅
104. My hero academia ✅🔵🔴
105. Tripeace ❎
106. Gradalis 🟣❎
107. Conseil d'amour du grand... 🟣❎
108. La jacynthe violette 🟣❎
109. The Red king 🟣✅
110. Cruelle innocence 🟣❎
111. No scars 🟣❎
112. Traqueurs 🟣❎
113. Ghost teller 🟣✅
114. Hell is other people 🟣✅
115. Dead life 🟣❎
116. Ashen Hearts 🟣✅
117. L'ère des orcs 🟣❎
118. Une seconde 🟣❎
119. Virtual runaways 🟣✅
120. Doppelganger 🟣❎
121. Vos commentaires ensoleillent... 🟣❎
122. L'enfer homophobe 🟣❎
123. Player 🟣❎
124. L'expert de la tour tutoriel 🟣❎
125. Pawer stone 🟣❎
126. La voie du masque 🟣✅
127. Revenge game 🟣✅
128. Villain to kill 🟣❎
129. Fantoons 🟣✅
130. Une famille parfaite 🟣✅
131. Mon plus grand secret 🟣✅
132. Killstagram 🟣✅
133. Hellbound 🟣✅
134. Mort imminente 🟣✅
135. Nan yak 🟣✅
136. Chateau d'ambre 🟣❎
137. Game of doppelganger 🟣✅
138. White blood 🟣✅
139. Bestia 🟣❎
140. Dedrais le peuple oublié 🟣✅
141. Sindorim 🟣✅
142. Lumine 🟣✅
143. Urban animal 🟣✅
144. Folie meurtrière 🟣❎
145. Everything is fine 🟣✅
146. Sweet home 🟣✅⬜
147. Héros fragile 🟣✅
148. Viral hit 🟣✅
149. The boxer 🟣✅
150. Hardcore leveling warrior 🟣✅
151. I'm the grim reaper 🟣✅
152. Not even bones 🟣✅
153. Escape room 🟣✅
154. Lecteur omniscient 🟣✅
155. Night of silence 🟣✅
156. Le garçon au fusil 🟣✅
157. Sang et papillons 🟣✅
158. Justin bisou 🟣✅
159. Unordinary 🟣✅
160. Adventures of god 🟣✅
161. Hero ticket 🟣✅
162. Change-moi 🟣✅
163. Jungle juice 🟣✅
164. L'ère des surhommes 🟣✅
165. Capitaine Zorgue 🟣✅
166. The gamer 🟣✅
167. High-school mercenary 🟣✅
168. Winter moon 🟣✅
169. La dose 🟣✅
170. Nano list 🟣✅
171. Hero killer 🟣✅
172. L'artefact dévoreur 🟣❎
173. Blue blood gears ❎
174. Silver spoon ❎
175. Tsugumi project ❎
176. Tomodachi game ✅🔵
177. Gen d'Hiroshima ❎
178. Nura le seigneur des yokais ❎
179. Dragon Ball ✅
180. Dragon Ball Z ✅🔵🔴
181. Les misérables ✅
182. Sayonara Eri ✅❌
183. Look back ✅❌
184. Gamaran ✅
185. La cité Saturne ❎
186. Billy bat ❎
187. Twelve demon Kings ✅🔴
188. Kirby dreamland adventure ❎🔴
189. Poison city ✅❌
190. Blame! ✅☑️🔴
191. Manhole ✅🔶
192. La Légende d'Arslan ❎
193. Yomi no Tsugai ❎
194. World trigger ✅
195. Badass cop & dolphin ❎
196. Yozakura quartet ❎
197. Haikyuu! ❎🔵
198. Sket dance ❎
199. Nisekoi ❎
200. Demon tune ✅
201. Goblin slayer ❎
202. Radiant ✅🔵🔴
203. DoroheDoro ✅🔵
204. Baki The Grappler ✅🔴
205. Baki The New Grappler ✅🔵
206. Hanma Baki ✅
207. Baki Dou ✅
208. Baki Dou (2018) ✅
209. Planètes ✅
210. Adabana ✅
211. Fire punch ✅❌
212. Sayonara football ❎
213. Valkyrie apocalypse ✅🔵
214. My home hero ✅🔶
215. Dai Dark ❎
216. Mermaids Saga ✅🔴
217. Pokémon Rouge/Bleu/Jaune ✅❌
218. Pokémon 🔵
219. Yo-kai watch 🔵
220. Inazuma eleven 🔵
221. Beyblade 🔵
222. To your eternity ✅
223. Nirvana ❎
224. Je suis un assassin et je surpasse... ❎
225. Allégoria ❎
226. Gantz ✅
227. Gantz:E ✅
228. Shaman King 🔵
229. Pompoko ☑️
230. Mon voisin Totoro ☑️
231. Le château ambulant ☑️
232. Le château dans le ciel ☑️
233. Ponyo sur la falaise ☑️
234. Kiki la petite sorcière ☑️
235. Gunnm ✅⚪
236. All you need is kill ✅⚪❌
237. Ki & Hi ❎
238. J'irais te tuer dans tes rêves ✅
239. Just listen to the song ✅
240. Death:Rescheduled 🟣✅
241. L'obscurité en moi 🟣✅
242. Vinland Saga ✅🔶
243. Reborn! ✅
244. Asadora! ❎
245. Terra Formars ✅
246. Angels of death ☑️
247. Death parade ☑️
248. 17-21 ✅❌
249. 22-26 ✅❌
250. Phantom Seer ✅
251. Classroom of the elite ❎
252. Jagaaan! ✅🔴
253. Dragon ball super ✅
254. Tokyo Underworld ❎
255. The game devil ❎
256. 20th Century Boy ✅
257. Blue Lock ✅🔴
258. Blue Lock - Épisode Nagi ❎
259. Cyberpunk Edgerunner ☑️
260. Fool Night ✅🔵❌
261. Les péchés de la famille Ichinose ✅🔶
262. Solo Leveling 🟣✅🔵
263. Hell's Paradise ✅❌
264. Hell's Paradise Side Story ✅
265. Karakuri Circus 🔵
266. Unlock my Boss 🟣❎
267. Double Je ❎
268. Banana Fish ❎🔴
269. Le pêché originel de Takopi ✅❌
270. Hymne ✅❌
271. Happy Land ✅❌
272. Sun-Ken-Rock ✅
273. Tokyo Aliens ❎
274. Unblessed ✅
275. Darker than Black ✅❌
276. Made in Abyss ✅☑️
277. Tougen Anki ✅🔵🔴
278. La zone fantôme ✅❌
279. Shibatarian ✅❌
280. Tensura ❎🔵
281. Ranking of kings ❎🔵
282. Ayashimon ✅❌
283. Neun ❎
284. Another ✅☑️
285. Dimension W ❎
286. Aliens Area ❎
287. Space Brothers ❎
288. Homunculus ✅🔶
289. Astro Boy 🔵
290. Terror in Resonance ☑️
291. L'attaque des titans 0 ✅❌
292. Steins Gate 🔵
293. Battle Royale ✅🔴
294. Psycho-Pass 🔵
295. Im ❎
296. L'école emportée ❎🔴
297. Btooom! ✅🔶
298. Juujika no rokunin ✅❌
299. Gestalt ✅❌
300. Last Hero Inuyashiki ✅🔴
301. Deadman Wonderland ✅🔶
302. Summertime Rendering ☑️
303. Bucket list of the dead ❎
304. Kengan Ashura ✅
305. Marriage Toxin ✅🔴
306. +99 reinforced wooden stick 🟣✅
307. Blood Lad ✅🔴
308. Tengoku Daimakyo 🔵
309. Dororo 🔵
310. Wild Strawberry ✅❌
311. Léviathan ✅
312. Undead Unluck ✅
313. YuYu Hakusho ✅
314. Bookhead ✅
315. Naruto: Minato spin-off ✅
316. Re zero 🔵
317. Id:invaded ✅🔴
318. Shojo Null ✅
319. King's Game ✅
320. King's Game Extreme ✅
321. Darwin's Game ✅🔴
322. Doubt ✅
323. Judge ✅
324. Secret ❎
325. Dead company ❎
326. Alive ✅❌
327. Oshi no ko ✅🔵
328. Kaguya-sama: love is war ✅🔵🔴
329. Vagabond ✅🔴
330. Akame ga kill! ✅
331. Le livre des multivers 🟣✅
332. Ariadne ❎
333. Blade of the Moon Princess ❎
334. Prophecy ✅
335. Starving Anonymous ✅
336. Kokkoku ✅🔶
337. Lookism 🟣✅
338. Manager Kim 🟣✅
339. One Shot Marriage Toxin ✅❌
340. My hero academia Vigilante ✅
341. Kagurabachi ✅🔴🌟
342. Denjin N ✅❌
343. Gachiakuta ✅🔵❌
344. The killer inside ❎
345. Magical girl of the end ✅
346. Scissors Seven ☑️
347. Kid I luck ❎
348. The kingdom of ruins 🔵
349. Sleepy Boy ❎
350. Abara ✅
351. Shangri-la-Frontier ❎
352. Raising Hell 🟣✅
353. Shadow eliminators ✅
354. Zomgan 🟣✅
355. Survivre à ses parents toxiques ✅❌
356. Kaiju n°8 B-side ✅
357. Atsro Baby ❎
358. Blood C ☑️
359. Skeleton Double ✅❌
360. Ankoku delta ✅
361. Killer Peter 🟣✅
362. Durarara !! ✅
363. The summer Hikaru died ❎
364. gift of poison ✅🔶
365. Astro Royale ✅❌
366. ByeByeBye ❎
367. Wind Breaker ❎
368. Tengen Toppa Gurren Lagann ☑️
369. Charlotte ☑️
370. MAD ✅❌
371. Oversleeping Takahashi ✅❌
372. Designated Bully 🟣✅
373. Stage S ✅❌
374. Jinrui-shoku: Blight of man ✅
375. Splatoon ❎🔴
376. Yattara ✅
377. Smother Me ✅❌
378. Dragon Ball Kakumei ✅
379. A certain magical index ❎
380. Special Civil Servant 🟣✅
381. King of the arena 🟣✅
382. Bug Ego ✅
383. A certain scientific railgun ❎
384. I am a hero ✅🔴
385. Kingdom ✅
386. Juvenile Detention Center 🟣✅
387. Drama Queen ✅🔶
388. Hectopascal 🟣✅
389. Study group 🟣✅
390. Pour ne pas mourir 🟣❎
391. Solo leveling: Ragnarok 🟣✅
392. Usogui ✅❌🌟
393. Frieren ✅🔴
394. Ichi the witch ✅
395. Gokurakugai ✅
396. Call of the night ✅🔶
397. Laws of the universe ✅
398. The great war 🟣❎
399. Seraph of the end ✅🔶
400. After God ✅❌🌟
401. Ryota killed his brother ✅
402. Versus ❎
403. War of the adults ✅
404. Bones 🟣✅
405. Nuisible ✅❌
406. King game 🟣✅
407. Baki Rahen ✅
408. Horimiya 🔵
409. Genikasuri ✅
410. Noise ✅
411. Le mystère de Gwichon 🟣✅
412. L'anneau de Gygès ❎
413. Rust 🟣✅
414. Have you seen this man? 🟣✅
415. Domu ✅
416. The bugle call ✅🔴
417. Powerless 🟣✅
418. Amateur Vigilante ❎
419. Fighting Girls ✅
420. 44th period: survival class 🟣✅
421. Jujutsu Kaisen modulo ✅
422. Tower of god : Urek Mazino 🟣✅
423. Hellsing ✅🔴
424. Crows ❎🔴
425. In your shadow ✅
426. Le grand retournement 🟣✅
427. Time Killers ✅
428. Paranoïa agent 🔵
429. Toriko ✅
430. Juste l'espace entre nous ☑️
431. Bloom 🔵
432. GTO 🔵
433. KAMI KILL ✅
434. Centuria ✅❌
435. Usogui: Tokubetsu-hen ✅
436. Toilet-bound Hanako-kun ❎🔵
437. Gloutons et dragons ✅☑️
438. Brutal: Satsujin Keisatsukan... ✅
439. Witchriv ✅
440. Bungo stray dogs ✅
441. Blue Period ✅🔴
442. Punk Gun ✅
443. Phantom Busters ❎
444. Chicken Wings Diaries ✅
445. Veil ✅
446. Gintama ❎
447. If your dreams didn't come true, die ✅
448. Persona 4 ✅🔵
449. Once upon a wicked witch ✅
450. Les mémoires de Vanitas ✅🔵🔴
451. Bungo stray dogs beast ✅❌
452. Bloody Cruise ❎🔴
453. Doomsday war ✅🔴
454. Innocent ✅🔶
455. Innocent rouge ✅🔶
456. Emerging ✅❌
457. Les noces des lucioles ✅🔵
458. Les gouttes de Dieu ❎🔴
459. Les carnets de l'apothicaire 🔵
460. Beauty and the Devil ❎
461. Himizu ✅
462. Moriarty ❎
463. The trembling right hand ✅
464. Reincarnation Colosseum ❎
465. Détonations ✅❌
466. Devil's Line ❎🔵🔴
467. Ouran Host club 🔵
468. Cosmic Princess Kaguya ☑️
469. Pandora Hearts ✅🔴
470. Angel Beats 🔵
471. Romantic Killer ☑️
472. Perfect Crime ✅
473. Aggretsuko ☑️
474. Lili-men ❎
475. Tip Tap Slap ✅
476. Je veux manger ton pancréas ☑️
477. Girls last tour 🔵
478. Komi can't communicate 🔵
479. Criminelles fiançailles 🔵
480. The dangers in my heart 🔵
481. Shiboyugi 🔵
482. The Eminence in Shadow 🔵
483. Vampire hunter D 🔵
484. Great Pretender ☑️
485. Sous les yeux du génie 🟣❎
486. Bocchi the rock ! 🔵
487. Persona 3 ❎☑️
488. Saiki Kusuo no psy nan ☑️
489. Beastars 🔵
490. Form the red fog ✅
491. Gannibal ✅🔴
492. La ferme de monsieur A ❎
493. Servamp 🔵
494. Yami hero ❎
495. On l'a fait ✅
496. Le grand magasin ☑️
497. Le garçon d'à côté 🔵
498. Needy girl overdose 🔵
499. Nanbaka 🔵
500. Katsute mahou shoujo to aku wa... ☑️
501. Kawaii dake shikimori-san 🔵
502. Vampire dormitory 🔵
503. Akudama drive ☑️
504. Skip and loafer 🔵
505. Copycat 🟣✅
506. Love of kill 🔵
507. Amnesia 🔵
508. Madoka ☑️🔶
509. Le prisme de l'amour ☑️
510. I love you so I kill you ❎
511. Serial experiment lain 🔵
512. Les enfants loups ☑️
513. Bubble ☑️
514. Gnosia ☑️
515. My happy mariage 🔵
516. Castlevania Nocturne 🔵
517. Danganronpa ✅
518. L'ère des cristaux 🔵
519. Kiznaiver ☑️
520. Mononoke 🔵
521. Undertaker riddle ❎
522. Hana ne peut pas vivre sans moi ❎
523. Nippon Sangoku ❎
524. All of us are dead 🟣⚪
525. Smoking Behind the Supermarket... ☑️
526. Metaphor:ReFantazio ❎
527. Persona 5 🔵
528. Little witch academia ☑️
529. Kekkai sensen 🔵
530. A questionnaire on the mouth ❎
531. Tenmaku no Jadugar 🔵
532. Psycho eyes ✅
533. MPD Psycho ✅
534. Quit laughing Shijima ✅
535. Batuque ✅
536. As the gods will ✅
537. Chiikawa ❎🔵
538. Monkey Hunting ✅
539. Fight delivery 🟣❎
540. Agent of the four seasons 🔴
541. Teenage Rampage ❎
542. Aztec turning of heaven ✅
543. Chainsmoker cat 🔵
544. L'héroïne au ruban 🔵
545. De rouille et de carats ✅
546. Yamada-kun at Lv999 🔵
547. Wicked beyond words ❎
548. Maboroshi ☑️
549. Sugar apple fairy tale 🔵
550. As miss Beelzebub likes it 🔵
551. Mr villain's day off 🔵
552. The decagon house murder ✅
553. Ikigami ✅
554. Plaza wars 🟣❎
555. Freesia ❎
556. Lookism Big deal 🟣❎
557. Tokyo ghoul Pinto ☑️
558. 2.5 Jigen no Risa 🔵
559. Apocalypse Hotel 🔵
560. The daily life of a part time torturer 🔵
561. A terrified teacher at ghoul school! 🔵


`;
