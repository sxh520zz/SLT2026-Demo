const transcriptions = {
  '3_1_d59': "Me either. From the very first page, this author just pulled me right in!",
  '5_0_d126': "In that case, shall I ask the waiter to bring you a knife and fork?",
  '7_1_d59': "OK. But be prepared for an all-nighter! I doubt you will want to put it down either.",
  '10_1_d2081': "OK. How about some spring rolls and squid balls, some pork skins, and some beer!",
  '12_1_d443': "Good. I'll give you a call tonight."
};

const emotions = {
  '3_1_d59': 'Happiness',
  '5_0_d126': 'Neutral',
  '7_1_d59': 'Neutral',
  '10_1_d2081': 'Happiness',
  '12_1_d443': 'Happiness'
};

const demoGroups = [
  {
    title: '1. Comparison with Previously Reported ECSS Models',
    id: 'baselines',
    samples: [
      {
        target: 'Umm, maybe you are right, so I will try my best to find a suitable job.',
        emotion: 'Neutral',
        context: '',
        description: '',
        reference: 'audio/baseline-Ground_Truth.wav',
        tracks: {
          'CCATTS': 'audio/baseline-CCATTS.wav',
          'ECSS': 'audio/baseline-ECSS.wav',
          'W³EDM': 'audio/proposed-W3EDM.wav'
        }
      }
    ]
  },
  {
    title: '2. Performance Comparison under the CosyVoice 2.0 Framework',
    id: 'cosyvoice',
    samples: [
      '3_1_d59',
      '5_0_d126',
      '7_1_d59',
      '10_1_d2081',
      '12_1_d443'
    ].map(id => ({
      id: id,
      target: transcriptions[id],
      emotion: emotions[id],
      context: '',
      description: '',
      reference: `audio/Ground_Truth_${id}.wav`,
      tracks: {
        'CosyVoice-Origin': `audio/CosyVoice-Origin_${id}.wav`,
        'CosyVoice-BiGRU': `audio/CosyVoice-BiGRU_${id}.wav`,
        'CosyVoice-DialogueRNN': `audio/CosyVoice-DialogueRNN_${id}.wav`,
        'W³EDM': `audio/W3EDM_${id}.wav`
      }
    }))
  }
];

const dialogueSamples = [
  {
    id: 'd784',
    dialogue: [
      {
        speaker: 'A',
        text: "Oh. Mom didn't tell you?",
        emotion: 'Neutral'
      },
      {
        speaker: 'B',
        text: "Didn't tell me what? What?",
        emotion: 'Surprise'
      },
      {
        speaker: 'A',
        text: "This Bs' school you're going to is going to make your life easy.",
        emotion: 'Neutral'
      },
      {
        speaker: 'B',
        text: "What are you talking about brother? Spill it.",
        emotion: 'Neutral'
      },
      {
        speaker: 'A',
        text: "Uniforms, sis, no more worrying about appearances!",
        emotion: 'Happiness'
      },
      {
        speaker: 'B',
        text: "You mean I have to wear the same thing every day? MOM!",
        emotion: 'Surprise'
      }
    ],
    tracks: {
      'Ground Truth': 'audio/Ground_Truth_d784.wav',
      'Original CosyVoice': 'audio/CosyVoice-Origin_d784.wav',
      'Proposed W³EDM': 'audio/W3EDM_d784.wav'
    }
  }
];
