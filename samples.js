const demoGroups = [
 {
  title: '1. Comparison with Baseline Models',
  id: 'baselines',
  samples: [
    {
      target: 'Umm, maybe you are right, so I will try my best to find a suitable job.',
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
      target: '',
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
