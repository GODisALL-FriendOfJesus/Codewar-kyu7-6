function get2x2Permutations(matrix) {
  const flat = [];
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      flat.push(matrix[r][c]);
    }
  }

  const permute = (arr) => {
    if (arr.length <= 1) return [arr.slice()];
    const result = [];

    for (let i = 0; i < arr.length; i++) {
      const current = arr[i];
      const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
      const subPerms = permute(remaining);

      for (let j = 0; j < subPerms.length; j++) {
        result.push([current].concat(subPerms[j]));
      }
    }
    return result;
  };

  const allFlatPerms = permute(flat);
  const matrices = [];

  for (let i = 0; i < allFlatPerms.length; i++) {
    const p = allFlatPerms[i];
    matrices.push([
      [p[0], p[1]],
      [p[2], p[3]],
    ]);
  }

  return matrices;
}

// Example:
const sample = [
  ['a', 'b'],
  ['c', 'd'],
];
const perms = get2x2Permutations(sample);
console.log(perms.length); // 24