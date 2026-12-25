// The list of music videos, newest first. To add one, copy a line, put it at the top and change it:
// [YouTube id, title, length in seconds, passage shown, [[book, chapter, first verse], ...], search words]
// Any new book of the Bible must also have its number in the BOOKS list just below.
const BOOKS={Nehemiah:16,Esther:17,Ezekiel:26,Daniel:27,Matthew:40,Luke:42,Romans:45,'1 Thessalonians':52,Revelation:66,Genesis:1};
const VIDEOS=[
['FH6uQsEyY5k','Abram in Egypt',246,'Genesis 12:10-20',[['Genesis',12,10]],'lord'],
['Hzed-4mCAac','Promises to Abram',204,'Genesis 12:1-9',[['Genesis',12,1]],'lord mountain'],
['oA2jaN1QbJM','Tower of Babel',182,'Genesis 11:1-9',[['Genesis',11,1]],'city heavens lord'],
['Abvr3sVsIMY','From That Day Forward',238,'Ezekiel 39:21-29',[['Ezekiel',39,21]],'glory nations judgment israel lord god sword mercy holy spirit'],
['p0oFELrVYJI','A Triumphant Festival',182,'Ezekiel 39:17-20',[['Ezekiel',39,17]],'lord god beast israel blood horses war'],
['EXLltRjujNg','The Burial of Gog',180,'Ezekiel 39:11-16',[['Ezekiel',39,11]],'gog israel lord god city'],
['QJ_sN1TgAb0','Gog\'s Armies Destroyed',254,'Ezekiel 39:1-10',[['Ezekiel',39,1]],'gog lord god prince israel fire magog holy nations coming'],
['39RkbZhpi8s','Christ on a White Horse',180,'Revelation 19:11-16',[['Revelation',19,11]],'heaven opened horse faithful true war flame fire crowns robe'],
['kEhQB9xJw2Q','Supper of the Great God',212,'Revelation 19:17-21',[['Revelation',19,17]],'war battle armageddon beast false prophet birds'],
['SKom5mFrPoc','Great White Throne Judgment',155,'Revelation 20:11-15',[['Revelation',20,11]],'judgment book of life lake of fire'],
['kC9uyf-79UY','Fire From Heaven',185,'Revelation 20:7-10',[['Revelation',20,7]],'war battle gog magog satan'],
['Mh_ZCRFcHJo','Millennium',215,'Revelation 20:4-6',[['Revelation',20,4]],'thousand years reign kingdom resurrection'],
['iXPRVuRf4Y4','Satan Bound 1,000 years',163,'Revelation 20:1-3',[['Revelation',20,1]],'thousand millennium devil dragon abyss'],
['XKgl37xOwNQ','New Jerusalem',244,'Revelation 21:1-8',[['Revelation',21,1]],'heaven new earth eternity'],
['VHeYafxOBW8','Fall of Babylon the Great',183,'Revelation 18:21-24',[['Revelation',18,21]],'judgment city tribulation'],
['YeOg3ZZ01s4','Gog Magog War',375,'Ezekiel 38',[['Ezekiel',38,1]],'war battle israel russia persia'],
['a32cCMzcYNc','Haman’s Gallows',219,'Esther 7:1-10',[['Esther',7,1]],'mordecai haman queen story'],
['h38SMCLiM24','39 Books in a row',136,'Books of the Old Testament',[],'memorize learn list'],
['QFwUKtSf23M','I Stand at the door and Knock',223,'Revelation 3:14-22',[['Revelation',3,14]],'laodicea lukewarm church'],
['aWSpgT-nogQ','Time of your Visitation',291,'Nehemiah 2:1-8, Daniel 9:25, Matthew 21:1-11, Luke 19:41-44',[['Nehemiah',2,1],['Daniel',9,25],['Matthew',21,1],['Luke',19,41]],'seventy weeks messiah triumphal entry jerusalem'],
['ayNDCPuz5UQ','Judgment is Coming',198,'Romans 1:28-32',[['Romans',1,28]],'judgment sin'],
['EybDuHyhGCc','Great Day of His Wrath',165,'Revelation 6:2-8, 6:17',[['Revelation',6,2]],'four horsemen seals tribulation war'],
['avpR7gtgm_Y','Comfort One Another',187,'1 Thessalonians 4:15-18',[['1 Thessalonians',4,15]],'rapture hope church caught up'],
['6XRntpAdU4s','He Comes to Deceive',150,'Revelation 6:1-2',[['Revelation',6,1]],'antichrist white horse seals tribulation'],
['mpTh-OVPbKo','On The Wing of Abominations',161,'Daniel 9:27',[['Daniel',9,27]],'antichrist covenant temple tribulation seventy weeks'],
['3CsJW-LGtGA','Clothes on the Floor',242,'From the book “Alive and Remaining”',[],'rapture novel']
];
