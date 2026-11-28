// https://leetcode.com/problems/zigzag-conversion/

var convert = function(s, numRows) {
    if (numRows == 1 || numRows >= s.length) {
        return s;
    }

    var rows = new Array(numRows).fill("");
    var down = true;
    var row = 0;

    for (var i=0; i<s.length; i++) {
        rows[row] += s[i];

        if (row == numRows-1) {
            down = false;
        }
        else if (row == 0) {
            down = true;
        }

        if (down) {
            row++;
        }
        else {
            row--;
        }
    }

    return rows.join("");
};