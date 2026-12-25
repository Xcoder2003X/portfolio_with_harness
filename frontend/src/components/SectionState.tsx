type SectionStateProps = {
  kind: 'loading' | 'error' | 'empty';
  message: string;
};

export function SectionState({ kind, message }: SectionStateProps) {
  const role = kind === 'error' ? 'alert' : 'status';
  return (
    <div className={`state state-${kind}`} role={role} aria-live={kind === 'error' ? 'assertive' : 'polite'}>
      <p>{message}</p>
    </div>
  );
}
