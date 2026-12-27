const strides = [
  String.raw`        o
     __/|_
       / \
     _/\
   _/   \__
  '       '`,
  String.raw`        o
      _/|__
     / /  /
      /\
     /  \
    /   _|
   '`,
  String.raw`        o
      _/|_
     / /  \
      /\
     /  \__
    /     /
   '`,
  String.raw`        o
       /|__
      / / /
      _/\
    _/   \_
   '      /
         '`,
];

export default function AsciiSprint() {
  return (
    <div aria-hidden="true" className="ascii-sprint overflow-hidden py-3">
      <div className="ascii-stride grid w-fit font-mono text-sm leading-none text-amber-200 [font-variant-ligatures:none]">
        {strides.map((pose, index) => (
          <pre key={pose} translate="no" className="col-start-1 row-start-1" style={{ animationDelay: `${index * 150}ms` }}>
            {pose}
          </pre>
        ))}
      </div>
    </div>
  );
}
