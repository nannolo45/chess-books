// Choosing the piece when a pawn reaches the last rank: four pieces in a column over its square.
// The rules and the layout follow FolioChess (https://github.com/lbadessi/foliochess-org, GPL-3.0-or-later).
import { Chess } from '../lib/chess.js';

const PIECES = [['q', 'queen'], ['n', 'knight'], ['r', 'rook'], ['b', 'bishop']];

export function isPromotion(fen, from, to) {
  try { return new Chess(fen).moves({ square: from, verbose: true }).some(m => m.to === to && m.promotion); } catch { return false; }
}
// Where the four pieces go, as the board shows them: from the pawn's square towards the middle
export function cells(to, orient) {
  const file = to.charCodeAt(0) - 97, rank = +to[1], white = orient === 'white';
  const col = white ? file : 7 - file, edge = white ? 8 - rank : rank - 1;
  return PIECES.map((_, i) => ({ col, row: edge + (edge ? -i : i) }));
}

let open = null;
export const choosing = () => !!open;
// Takes the move back; true if there was something to choose
export function cancelChoice() { if (!open) return false; open(null); return true; }

// board: the element chessground draws in. -> 'q', 'n', 'r' or 'b'; undefined if the move is no promotion; null if it was taken back
export async function askPromotion(board, fen, from, to, orient) {
  cancelChoice();
  if (!isPromotion(fen, from, to)) return undefined;
  const color = fen.split(' ')[1] === 'w' ? 'white' : 'black', at = cells(to, orient);
  const box = document.createElement('div');
  box.className = 'promo cg-wrap'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Choose a piece');
  box.innerHTML = PIECES.map(([p, name], i) => `<button type="button" data-p="${p}" aria-label="${name}" style="left:${at[i].col * 12.5}%;top:${at[i].row * 12.5}%"><piece class="${name} ${color}"></piece></button>`).join('');
  // beside the board, not in it: chessground listens to every touch in its own element
  const outer = board.parentElement, o = outer.getBoundingClientRect(), r = (board.querySelector('cg-board') || board).getBoundingClientRect();
  // the squares leave room for the coordinates
  Object.assign(box.style, { left: r.left - o.left + 'px', top: r.top - o.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  outer.append(box);
  return new Promise(done => {
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); open?.(null); } };
    const outside = e => { if (!box.contains(e.target)) open?.(null); };
    open = p => { open = null; box.remove(); removeEventListener('keydown', key, true); removeEventListener('pointerdown', outside, true); done(p); };
    addEventListener('keydown', key, true); addEventListener('pointerdown', outside, true);
    box.addEventListener('click', e => open?.(e.target.closest('[data-p]')?.dataset.p || null));
  });
}
