// Six poses form one step, from foot strike through flight and recovery.
const strides = [
  String.raw`             _o
          __/|  _
      -- /  /\_/
           /
          /\_
        _/   \
      _/     /
           _/`,
  String.raw`              _o
           __/|   .
     --  _/  /\__/
            /
          _/\__
        _/     \
      _/      _/
     '`,
  String.raw`              _o
            _/|    _
      -- __/ /\___/
            /
          _/\___
        _/      \
      _/         \
     '            '--`,
  String.raw`             _o
           _/|  __
     --  _/ /\/
           /
        __/\____
       /        \
      /          \
     '           '--`,
  String.raw`             _o
            /| __
      --  _/ /\/
           /
         _/\__
        /     \
       /       |
      '        '--`,
  String.raw`             _o
           __/|_
        --/  /  \
            /   '
           /\__
          /    \
         /    _/
       _/`,
];

export default function AsciiSprint() {
  return (
    <div aria-hidden="true" className="ascii-sprint overflow-hidden py-3">
      <div className="ascii-stride grid w-fit font-mono text-sm leading-none text-amber-200 [font-variant-ligatures:none]">
        {strides.map((pose, index) => (
          <pre key={pose} translate="no" className="col-start-1 row-start-1" style={{ animationDelay: `${index * 40}ms` }}>
            {pose}
          </pre>
        ))}
      </div>
    </div>
  );
}
