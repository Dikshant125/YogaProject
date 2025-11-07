export function MandalaBg(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="600" height="600" viewBox="0 0 200 200" {...props}>
      <defs>
        <path
          id="a"
          d="m70.39 93.3-6.66 11.53 13.33-23.09-6.67-11.53m-17.39-30.12L41.47 40l-17.39-30.12L8.53 40l11.53 6.66-23.09-13.33 11.53 6.67-30.12-17.39L40 8.53l6.66 11.53-13.33-23.09 6.67 11.53L63.1 8.53l17.39 30.12-30.12 17.39m13.33 23.09 6.66-11.53-13.33 23.09 6.67 11.53"
        />
        <g id="c">
          <use href="#a" transform="rotate(22.5 100 100)" />
          <use href="#a" transform="rotate(45 100 100)" />
        </g>
        <g id="d">
          <use href="#c" transform="rotate(90 100 100)" />
          <use href="#c" />
        </g>
      </defs>
      <use href="#d" transform="rotate(180 100 100)" />
      <use href="#d" />
    </svg>
  );
}
