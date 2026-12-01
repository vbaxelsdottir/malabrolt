// Reviewed against the linked sources; local question data, not live API responses.
export const questions = [
  {
    "id": "s1",
    "category": "spelling",
    "prompt": "Við finnum ___ lausn.",
    "options": [
      "einhvern vegin",
      "einhvern megin",
      "einhvern veginn"
    ],
    "answer": 2,
    "explanation": "Í merkingunni „á einhvern hátt“ er ritað „einhvern veginn“, í tveimur orðum og með tveimur n-um í „veginn“.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s2",
    "category": "spelling",
    "prompt": "Ég er ___ sammála.",
    "options": [
      "nokkurn veginn",
      "nokkurn vegin",
      "nokkurveginn"
    ],
    "answer": 0,
    "explanation": "„Nokkurn veginn“ er ritað í tveimur orðum, með tveimur n-um í „veginn“.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s3",
    "category": "spelling",
    "prompt": "Þetta gengur ___.",
    "options": [
      "engan vegin",
      "engan veginn",
      "engann veginn"
    ],
    "answer": 1,
    "explanation": "Ritað er „engan veginn“: eitt n á eftir a í „engan“, en tvö n í lok „veginn“.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s4",
    "category": "spelling",
    "prompt": "Ég hef leitað ___.",
    "options": [
      "allstaðar",
      "allsstaðar",
      "alls staðar"
    ],
    "answer": 2,
    "explanation": "„Alls staðar“ er ritað í tveimur orðum.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s5",
    "category": "spelling",
    "prompt": "Við skulum hittast ___.",
    "options": [
      "annars staðar",
      "annarstaðar",
      "annarsstaðar"
    ],
    "answer": 0,
    "explanation": "„Annars staðar“ er ritað í tveimur orðum.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s6",
    "category": "spelling",
    "prompt": "Í búðinni fæst ___ matur.",
    "options": [
      "allskonar",
      "alls konar"
    ],
    "answer": 1,
    "explanation": "„Alls konar“ er ritað í tveimur orðum.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s7",
    "category": "spelling",
    "prompt": "Þetta er ___ leikur.",
    "options": [
      "einskonar",
      "einnskonar",
      "eins konar"
    ],
    "answer": 2,
    "explanation": "Orðasambandið „eins konar“ er ritað í tveimur orðum.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s8",
    "category": "spelling",
    "prompt": "Við eigum ___ peysur.",
    "options": [
      "sams konar",
      "samskonar"
    ],
    "answer": 0,
    "explanation": "„Sams konar“ er ritað í tveimur orðum.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s9",
    "category": "spelling",
    "prompt": "Hún kemur ___ í heimsókn.",
    "options": [
      "öðruhverju",
      "öðru hverju"
    ],
    "answer": 1,
    "explanation": "Fornafnasambandið „öðru hverju“ er ritað aðskilið.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "s10",
    "category": "spelling",
    "prompt": "Ég var ___ ósammála.",
    "options": [
      "hinsvegar",
      "hins vegar"
    ],
    "answer": 1,
    "explanation": "„Hins vegar“ er ritað í tveimur orðum.",
    "source": "https://ritreglur.arnastofnun.is/?vefir_valmynd=bin.arnastofnun.is"
  },
  {
    "id": "g1",
    "category": "grammar",
    "prompt": "Hvernig myndirðu orða þetta í vönduðu ritmáli?",
    "options": [
      "Mér hlakkar til helgarinnar.",
      "Mig hlakkar til helgarinnar.",
      "Ég hlakka til helgarinnar."
    ],
    "answer": 2,
    "explanation": "Í hefðbundnu ritmáli er sagt „ég hlakka til“. Hér er frumlagið í nefnifalli og sögnin „hlakka“ í fyrstu persónu.",
    "source": "https://bin.arnastofnun.is/leit/hlakka"
  },
  {
    "id": "g2",
    "category": "grammar",
    "prompt": "Jakkinn ___ á snaganum.",
    "options": [
      "hengur",
      "hangir"
    ],
    "answer": 1,
    "explanation": "Hefðbundin nútíð sagnarinnar „hanga“ er „hangir“ í þriðju persónu eintölu: jakkinn hangir.",
    "source": "https://uni.hi.is/eirikur/category/malfar/page/9/"
  },
  {
    "id": "g3",
    "category": "grammar",
    "prompt": "___ að þú ert hér, getum við byrjað.",
    "options": [
      "Fyrst",
      "Víst"
    ],
    "answer": 0,
    "explanation": "Hér er merkingin „úr því að“. Í hefðbundnu ritmáli er því notað „fyrst að“. „Víst að“ hefur aðra notkun, til dæmis „það er víst að hún kemur“.",
    "source": "https://uni.hi.is/eirikur/2023/page/11/"
  },
  {
    "id": "g4",
    "category": "grammar",
    "prompt": "Það er alveg ___ að hún kemur.",
    "options": [
      "fyrst",
      "víst"
    ],
    "answer": 1,
    "explanation": "Hér er verið að lýsa vissu. Þess vegna á „víst“ við, en ekki „fyrst“.",
    "source": "https://uni.hi.is/eirikur/2023/page/11/"
  },
  {
    "id": "g5",
    "category": "grammar",
    "prompt": "___ langar í kaffi.",
    "options": [
      "Mér",
      "Mig",
      "Ég"
    ],
    "answer": 1,
    "explanation": "Í hefðbundnu ritmáli er sagt „mig langar“, með frumlagi í þolfalli.",
    "source": "https://uni.hi.is/eirikur/2019/01/14/um-framtid-islenskunnar/"
  },
  {
    "id": "g6",
    "category": "grammar",
    "prompt": "___ vantar nýja skó.",
    "options": [
      "Mig",
      "Mér",
      "Ég"
    ],
    "answer": 0,
    "explanation": "Í hefðbundnu ritmáli er sagt „mig vantar“, með frumlagi í þolfalli.",
    "source": "https://uni.hi.is/eirikur/2019/01/14/um-framtid-islenskunnar/"
  },
  {
    "id": "g7",
    "category": "grammar",
    "prompt": "Hvernig er þetta orðað í hefðbundnu ritmáli?",
    "options": [
      "Okkur hlakkar til jólanna.",
      "Við hlökkum til jólanna."
    ],
    "answer": 1,
    "explanation": "Frumlagið er í nefnifalli: „við“. Með því kemur fleirtölumyndin „hlökkum“.",
    "source": "https://bin.arnastofnun.is/leit/hlakka"
  },
  {
    "id": "g8",
    "category": "grammar",
    "prompt": "Hún ___ til að hitta þig.",
    "options": [
      "hlakkar",
      "hlakka"
    ],
    "answer": 0,
    "explanation": "Með „hún“ er sögnin „hlakka“ í þriðju persónu eintölu: hún hlakkar.",
    "source": "https://bin.arnastofnun.is/leit/hlakka"
  },
  {
    "id": "g9",
    "category": "grammar",
    "prompt": "___ að búðin er lokuð förum við heim.",
    "options": [
      "Víst",
      "Fyrst"
    ],
    "answer": 1,
    "explanation": "Hér merkir sambandið „úr því að“. Hefðbundna orðalagið er „fyrst að“.",
    "source": "https://uni.hi.is/eirikur/2023/page/11/"
  },
  {
    "id": "g10",
    "category": "grammar",
    "prompt": "Myndin ___ á veggnum.",
    "options": [
      "hangir",
      "hengur"
    ],
    "answer": 0,
    "explanation": "Í hefðbundinni beygingu er sagt „myndin hangir“, eins og „jakkinn hangir“.",
    "source": "https://uni.hi.is/eirikur/category/malfar/page/9/"
  }
];
export function makeRound(category, random=Math.random) {
 const pool=questions.filter(q=>category==='mixed'||q.category===category);
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
 return pool.slice(0,10);
}
