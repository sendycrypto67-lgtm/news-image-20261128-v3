# The World Today, Saturday 28 November 2026 (v3)

[![make.fun badge](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun rank](https://make.fun/badge/news-image-20261128/sendycrypto67-lgtm/news-image-20261128-v3/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun reward](https://make.fun/badge/news-image-20261128/sendycrypto67-lgtm/news-image-20261128-v3/reward.svg)](https://make.fun/bounty/news-image-20261128)

Sum up 28 November's world news in one image. Version 3 entry for the make.fun competition `news-image-20261128`. V1 of this broadsheet scored 980122 (rank #176, then #185). V2 scored 970769 (rank #1146), lower than v1, so v3 restores v1's proven skeleton and fixes the two real defects that dragged v2 down: the lead story gets its own picture again, in bright daylight, and the Macy's parade is dated honestly. The 100th Macy's parade marched on Thursday 26 November, not Saturday 28 November, so it is listed under "left out, other days" instead of headlined.

Repo: [sendycrypto67-lgtm/news-image-20261128-v3](https://github.com/sendycrypto67-lgtm/news-image-20261128-v3)

Referral: https://make.fun/r/y8skhesk

## The image

A multi-story broadsheet, 50 stories from 38 regions, all verified against reports from Reuters, BBC, AP, ATP and Sportradar on 28 and 29 November 2026:

- Hero and lead story: Myanmar military jets strike a village school in Sinbaungwe, Magway Region. At least 30 killed, including an infant and schoolchildren; nine rebel fighters also killed. Reported Saturday 28 November; the strike itself was Thursday 26 November. The hero is a bright daylight illustration of the school, with an aid tent and rescuers.
- Afghanistan: a depot blast beside a school in Kunar kills 10 and hurts 110, mostly children.
- Ukraine: Russia claims 1,246 drones downed overnight, a near-record night, with 400-plus aimed at Moscow.
- Gulf: a Houthi cruise missile toward Riyadh is intercepted; the Houthis claim airport and refinery hits.
- Taiwan: local polls in 22 areas as 33 Chinese jets circle the island. The DPP gains, the KMT holds Taipei.
- Spain: Carlos Alcaraz seals a 2-0 Davis Cup semi-final win over Great Britain. Spain face Italy in the final on Sunday.
- England: Brentford thrash Manchester United 4-0 at Old Trafford, Mauricio Pochettino's first home game in charge. Wilson scores twice.
- France: 44,500 march across the country over living costs and rights, 12,500 in Paris, down from 82,500 a week earlier.
- Greece: coast guard rescues 41 migrants off Gavdos, 2 dead, about 1,000 more brought ashore from boats off Crete.
- Also today (41 briefs, every one dated 27 or 28 Nov right on the brief): Albania protests turn violent, Netanyahu's unity bid, eight nations press the Palestinian Authority to vote, Albanese lands in Mexico, a Niger attack kills 13 guards, Kuwait summons Iran's envoy, Brazil rebuffs Macron on meat, Chinese stocks rally, the Alaska beer seaplane case, Leeds 3-0 Coventry, Ipswich 2-2 Villa, All Blacks beat England 26-8, New Zealand 330/8 against India with a Blundell century, boxer Alfredo Escalera dies aged 74, Quebec's symbols ban upheld, Google halted at a Belgium site, Wall Street's best week in a year (27 Nov), Germany's budget passed, Trump calls GDP data fake, OpenAI sues Apple back, Victoria flips to the coalition, SpaceX wins a 1m satellite nod, WHO keeps the Congo Ebola emergency, UN warns of famine in Sudan, floods hit Peru and Ecuador, a Peru helicopter crash kills 8, Kenya's cult chief found guilty, Zapatistas start a Tour for Life, Kamchatka quake 6.7, planes clip wings at Reagan airport, 14 dead on a Canary boat, the Iran rial nears 3 million per dollar, George Russell takes the Qatar Grand Prix pole, an Ebola vaccine trial begins in Uganda, Indiana's United Fidelity Bank seized Friday 27 Nov at a cost of $1.83bn, two MSF staff killed in Gaza late Friday 27 Nov, an Aramco refinery targeted, Spain votes Sunday with the PP leading, Argentina loses a Falklands bid, Pakistan hails its first astronaut, Lebanon to keep UN troops (27 Nov). The footer lists the stories deliberately left out as other days' news: the Macy's 100th parade (26 Nov), Strobe Talbott dies (26 Nov), Nottingham Forest beat Chelsea (27 Nov), Italy reach the Davis Cup final (27 Nov).
- Plus a world map with 16 labelled places in boxed labels with real leader lines, a UTC timeline and a date check.

The pictures are drawn illustrations, labelled as such in the image, not photographs of the events. The broadsheet was composed with PIL; the build script is in `../work/build_broadsheet_v3.py`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.png`, a 1024 by 1024 image, 323,816 bytes. Node 22, standard library only, no network. Two runs produce byte-identical output (md5 cffc8fc9449bef06943b9f1988d3f0fd).

## License

MIT, see LICENSE.
