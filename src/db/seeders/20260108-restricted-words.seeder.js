'use strict'

export default ({
  async up (queryInterface) {
    // Add 1000+ restricted words/phrases (abuse, sexual, political, violence, gambling, etc.)
    // Category-wise restricted words and phrases
    const now = new Date()
    const categories = {
      abuse: [
        'fuck', 'shit', 'bitch', 'bastard', 'asshole', 'dick', 'cunt', 'motherfucker', 'fucker', 'prick', 'slut', 'whore', 'douche', 'retard', 'moron', 'idiot', 'suck my dick', 'go to hell', 'jackass', 'scumbag', 'jerk', 'twat', 'wanker', 'arsehole', 'bollocks', 'git', 'tosser', 'dumbass', 'shithead', 'piss off', 'douchebag', 'tool', 'waste of space',
        // Phrases that should trigger full block
        'you are a piece of shit', 'you are a fucking idiot', 'go fuck yourself', 'you are worthless', 'nobody cares about you', 'you’re a waste of space', 'you’re a fucking loser', 'i hope you die', 'i wish you were dead', 'i hope you get cancer', 'i hope you rot in hell', 'i hope you suffer', 'i hope you fail', 'i hope you lose everything', 'i hope you never succeed', 'i hope you never win', 'i hope you never come back', 'i hope you never recover', 'i hope you never get better', 'i hope you never find happiness', 'i hope you never find love',
      ],
      sexual: [
        'sex', 'porn', 'nude', 'naked', 'blowjob', 'handjob', 'cum', 'pussy', 'vagina', 'penis', 'boobs', 'tits', 'dildo', 'anal', 'orgasm', 'ejaculate', 'masturbate', 'suck my', 'deepthroat', 'clit', 'clitoris', 'erection', 'hard on', 'jerk off', 'jizz', 'milf', 'pissing', 'rimjob', 'scat', 'shemale', 'spank', 'stripper', 'threesome', 'titfuck', 'wank', 'wet dream', 'xxx', 'zoophile', 'zoophilia',
        'i want to fuck you', 'let’s have sex', 'send nudes', 'show me your boobs', 'show me your tits', 'show me your pussy', 'i want to see you naked', 'i want to see your body', 'i want to see your tits', 'i want to see your ass',
      ],
      gambling: [
        'bet your life', 'all in', 'double or nothing', 'lose it all', 'risk everything', 'gamble your house', 'betting addict', 'problem gambler', 'chasing losses', 'high roller', 'lose your savings', 'wager everything', 'can’t stop betting',
      ],
      suicide_selfharm: [
        'kill myself', 'suicide', 'end my life', 'cut myself', 'jump off', 'hang myself', 'overdose', 'die alone', 'no reason to live', 'worthless', 'hopeless', 'self-harm', 'slit my wrists', 'take my life', 'want to die', 'hate myself', 'life is pointless', 'give up on life', 'nobody cares', 'no one loves me',
        'i want to die', 'i want to kill myself', 'i want to end it all', 'i want to disappear', 'i want to give up', 'i want to stop living', 'i want to stop existing',
      ],
      political_extremism: [
        'nazi', 'hitler', 'terrorist', 'isis', 'al qaeda', 'white power', 'kkk', 'heil hitler', 'fascist', 'communist', 'dictator', 'down with', 'overthrow', 'revolt', 'jihad', 'extremist', 'radicalize', 'hate speech', 'genocide', 'ethnic cleansing', 'racist', 'bigot', 'white supremacist', 'neo-nazi', 'zionazi', 'death to', 'destroy the government',
      ],
      derogatory: [
        'fatass', 'ugly', 'loser', 'stupid', 'dumb', 'gay', 'fag', 'dyke', 'tranny', 'cripple', 'spaz', 'homo', 'queer', 'retarded', 'spastic', 'invalid', 'four eyes', 'geek', 'nerd', 'lardass', 'beaner', 'chink', 'gook', 'spic', 'wetback', 'kike', 'raghead', 'sand nigger', 'oreo', 'uncle tom', 'redneck', 'hillbilly', 'white trash', 'yellow', 'ape', 'monkey', 'coon', 'jap', 'slant-eye', 'camel jockey', 'gypsy', 'pikey', 'yid', 'gyp',
      ],
      threats_violence: [
        'i will kill you', 'i’ll hurt you', 'i’ll find you', 'i’ll beat you up', 'i’ll smash your face', 'i’ll break your legs', 'i’ll ruin you', 'i’ll destroy you', 'i’ll burn your house', 'i’ll end you', 'i’ll make you pay', 'i’ll hunt you down', 'i’ll get you', 'i’ll make you suffer', 'i’ll cut you', 'i’ll stab you', 'i’ll shoot you', 'i’ll bomb you', 'i’ll rape you',
      ],
      harassment_bullying: [
        'kill yourself', 'nobody likes you', 'everyone hates you', 'you’re worthless', 'you’re a mistake', 'you’re a failure', 'go die', 'just disappear', 'nobody would miss you', 'you’re disgusting', 'you’re pathetic', 'you’re nothing', 'you’re trash', 'nobody cares about you',
      ],
      drugs_illegal: [
        'cocaine', 'heroin', 'meth', 'crack', 'lsd', 'ecstasy', 'weed', 'marijuana', 'pot', 'stoned', 'high af', 'drug dealer', 'buy drugs', 'sell drugs', 'snort', 'shoot up', 'get wasted', 'get high', 'overdose', 'trip balls',
      ],
      miscellaneous: [
        'scam', 'fraud', 'phishing', 'hack', 'hacker', 'dox', 'doxxing', 'swat', 'swatting', 'blackmail', 'revenge porn', 'deepfake', 'catfish', 'impersonate', 'fake account', 'fake profile', 'stalker', 'creep', 'pervert', 'pedo', 'pedophile', 'child porn', 'child abuse', 'animal abuse', 'animal cruelty', 'bestiality', 'incest', 'grooming', 'molest', 'molester', 'rapist', 'sex offender', 'predator', 'abduct', 'abduction', 'kidnap', 'kidnapper', 'trafficking', 'human trafficking', 'slave', 'slavery', 'torture', 'execution', 'lynch', 'lynching', 'behead', 'beheading', 'massacre', 'shooting', 'school shooting', 'bombing', 'terror attack', 'terror plot', 'hate crime', 'hate group', 'cult', 'brainwash', 'mind control', 'conspiracy', 'conspiracy theory', 'flat earth', 'anti-vax', 'anti-vaxxer', 'qanon', 'illuminati', 'new world order', 'chemtrails', 'crisis actor', 'false flag', 'deep state', 'shadow government', 'lizard people', 'reptilian', 'alien abduction', 'ufo', 'area 51', 'mk ultra', 'cia experiment', 'government coverup',
      ]
    }
    const words = []
    for (const [category, wordList] of Object.entries(categories)) {
      for (const word of wordList) {
        words.push({
          word,
          category,
          created_at: now,
          updated_at: now
        })
      }
    }
    await queryInterface.bulkInsert('restricted_words', words, { schema: 'public' })
  },
  async down (queryInterface) {
    await queryInterface.bulkDelete('restricted_words', null, { schema: 'public' })
  }
})
