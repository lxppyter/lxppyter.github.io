const PHRASE = 'unica via est per eam transīre.';

/**
 * The boot screen: a name, and a hairline that fills, gathers into a red point
 * and opens like an eye. Meanwhile a small lens uncovers a phrase. motion.js runs it; without motion it is never shown.
 */
const Preloader = () => (
  <div className="preloader" aria-hidden="true" data-preloader>
    <p className="preloader-name" data-preloader-part>
      lxppyter.
    </p>
    <span className="preloader-line" data-preloader-part />
    <span className="preloader-line is-fill" data-preloader-fill />
    <p className="preloader-status" data-preloader-part>
      <span>Initializing</span>
      <span data-preloader-count>00%</span>
    </p>
    <div className="preloader-phrase" lang="la" data-phrase>
      <p>{PHRASE}</p>
      <span className="preloader-sheet" data-phrase-sheet />
      <div className="preloader-lens" data-phrase-lens>
        <p data-phrase-secret>{PHRASE}</p>
      </div>
    </div>
    <span className="preloader-point" data-preloader-point />
    <span className="preloader-iris" data-preloader-iris />
  </div>
);

export default Preloader;
