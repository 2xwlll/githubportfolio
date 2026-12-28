const drawings = {
  planet: String.raw`          _..---.._
       .-'         '-.
     .'  .---.  .--.  '.
  .-/    '---'  '--'    \-.
 /  |                   |  \
'---+-------------------+---'
    |   .--.   .----.   |
     \  '--'   '----'  /
      '.             .'
        '-._______.-'`,
  comet: String.raw`              .       +
  .      .          .-""-.
                _.-' .  * \
   .      _..--'    . *   |
   _..--''        .    .  /
 --       _..--'' '-.__.-'
     --'''             .
              +`,
  dish: String.raw`              .     )
                 .   )
          .    .    )
             .    .'
      /    .'
     /   *
    / .-'      /
   (________.-'
         ||
       __||__
      /______\_`,
  signal: String.raw`           .           .
          /\          /\
     .   /  \    .   /  \      .
 ___/\__/    \__/\__/    \____/\___`,
  cone: String.raw`  \   .  :  *  .   /
   \   :  + .  :  /
    \ .   :  .   /
     \  .   .   /
      \   .    /
       \  :   /
        \   /
         \ /
          *
         / \
        /   \
       /  :  \
      / .   . \
     / :  *  . \_`,
  satellite: String.raw`                 .
              .-"""-.
              \     /
               '---'
                 |
  +-------+   .--+--.   +-------+
  |::|::|:|===| [#] |===|:|::|::|
  |::|::|:|   |     |   |:|::|::|
  +-------+   '-----'   +-------+
               /   \
          .   '     '      +`,
  book: String.raw`     _______     _______
   .'       '-.-'       '.
  |   ------  |  ------   |
  |   ----    |  ----     |
  |   ------  |  ------   |
  |_________  |  _________|
   '--------'-'-'--------'`,
  cards: String.raw`     .--------.
     | A      |
     |   /\   |---.
     |  /  \  | K |
     |  \  /  |   |
     |   \/   |   |
     |      A |   |
     '--------'   |
          '-------'`,
  mountain: String.raw`                 +
                /\
          .    /  \
        /\    /^^^^\
       /  \  /      \    .
      /    \/        \  /\
 ____/_____/__________\/__\____`,
  rocket: String.raw`         /\
        /  \
       |----|
       | () |
       |    |
      /|    |\
     / |____| \
    /__/____\__\
        \  /
         \/
          *`,
  frog: String.raw`     _       _
   _(o)_____(o)_
  /             \
 |   \_______/   |
  \_____________/
   / /       \ \
  (_/         \_)`,
  orbit: String.raw`       .        *      .
           _..-.._
       .-'        '-.
    .-/     .--.     \-.
   /  |    (    )    |  \
   \  |     '--'     |  /
    '-\__         __/-'
       '----...----'
       +          .`,
  stars: String.raw`         .         +
     .     *    .       .
        .    .     *
    +     .     .    .
       .          +`,
  code: String.raw`        /
    <  /  >
      /`,
  telescope: String.raw`                   *
              .       .
               /\
            __/  \
         __/  \  /
      __/      \/
     /  \     /
    /__/ \__/
          o
         /|\
        / | \
       /  |  \
      /   |   \
     '    '    '`,
  envelope: String.raw`.--------.
|\      /|
|  \__/  |
'--------'`,
  nebula: String.raw`          *              .
      .        _..-...      +
          .-''   .   ''-.
        .'     .--.     . '.
   +   /    . ( ** )    .  /
       '.___   '--'   __.-'
     .      '''----''       .
         *          +`,
};

export type AsciiSubject = keyof typeof drawings;

export default function AsciiAccent({ subject, divider = false, className = "" }: {
  subject: AsciiSubject;
  divider?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`ascii-accent ${divider ? "ascii-divider" : ""} ${className}`}>
      <pre translate="no" className={`ascii-${subject}`}>{drawings[subject]}</pre>
    </div>
  );
}
