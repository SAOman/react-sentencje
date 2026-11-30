import { useState } from 'react';

function Sentencja({ tekst, autor, onUsun }) {
    const [ulubiona, setUlubiona] = useState(false);
function przelacz() {
setUlubiona(!ulubiona);
}
return (
<article className="sentencja">
<p>{tekst}</p>
{autor && <p className="autor"> — {autor}</p>}
<button onClick={przelacz}>
{ulubiona ? '★ ulubiona' : '☆ dodaj do ulubionych'}
</button>
<button onClick={onUsun}>Usuń</button>
</article>
);
}
export default Sentencja;