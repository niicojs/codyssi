const SIZE = 3;
const cube = {
  faces: Array.from({ length: 6 }, () => Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => 1))),
  rotateFace(faceIndex, direction) {
    const face = this.faces[faceIndex];
    const newFace = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => 1));
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (direction === 'right') {
          newFace[c][SIZE - 1 - r] = face[r][c];
        } else {
          newFace[SIZE - 1 - c][r] = face[r][c];
        }
      }
    }
    this.faces[faceIndex] = newFace;
  },
  rotate(faceIndex, direction) {
    this.rotateFace(faceIndex, direction);
    // Note: In a full implementation, adjacent face rotations would be handled here.
  },
};
