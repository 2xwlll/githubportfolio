const drawings = {
  planet: String.raw`        .-""-.
    _.~(      )~._
  .~  .|      |.  ~.
   ~-._'-.  .-'_.-~
       ~-.__.-~`,
  comet: String.raw`      .    .       +
   .       .   _.-.
       .  _.-' ( * )
   _..--''    .'-'
 --    _..--''
    -''        .`,
  dish: String.raw`       .   .   )
          .   ) )
       /    .'
      /  .*
     /.-'    /
    (_____.-'
         |
        /|\
      _/ | \_`,
  signal: String.raw`                   .
                  /|     .
         .        ||    /|
        /|        ||    ||        .
 ______/ |___/\___||____||___/\__/|____`,
  cone: String.raw`  .    .  / .:o*o/
      .  /  .:o./
        / . : ./
       /  . . /
      / .  . /
         *  .
   .    / .  . /
       /.: .  /
      /o*o:. /    .
                  +`,
  satellite: String.raw`      .  .      .
        .---.     .
    ___/____/___
   |::|[=] |::|
   |::|/ \ |::|   +
   '--' |  '--'
        ^`,
  book: String.raw`      ____    ____
   .-'   .\  /.   '-.
   | --   |  |  --- |
   | ---- |  | ---- |
   |  --- |  |   -- |
   '----._|__|_.----'`,
  cards: String.raw`     _____
    /    /|
   /  * / |
  /____/  |
   |  | * |
   |  |___|
   |__|`,
  mountain: String.raw`              +
             /\
       .    /  \
       /\  / ** \
      /  \/      \      .
     /  ./   .    \    /\
    /__/____________\__/__\_`,
  rocket: String.raw`               /\
             .'  \
            /  () |
           /     /
          /.___.'
       .-' /  /
      /___/\_/
     .   / /
    *   . '
       +`,
  frog: String.raw`     _     _
   _(o)___(o)_
  /    . .    \
 |  \_______/  |
  \___________/
  /  /     \  \
 (_.'       '._)`,
  orbit: String.raw`    .     _..._       +
        .'     '.
    .--/   (*)   \--.
  .'  |           |  '.
  '----\_________/----'
         '.___.'    .`,
  stars: String.raw`       .         +
   .     *    .        .
       .    .     *
  +       .   .      .
     .          +`,
  runner: String.raw`              _o
            _/|__
     --    / /  /
           _/\
         _/   \__
       -'       _/`,
  code: String.raw`      _   ___   _
    .'   /   \   '.
   <    /     \    >
    '.  \     /  .'
         '---'`,
  envelope: String.raw`      .     +
    ____________
   |\          /|
   |  \      /  |   .
   |    \__/    |
   |  /      \  |
   |____________|  +
         .`,
  nebula: String.raw`         .    .      *
    .         _..-...    .
      .   .-'' .  .  ''-.
        .'    .--.     . '.
    .  /   . ( ** )   .   /
       '.___  '--'   __.-'
     +      '''----''       .
         .         +`,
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
