// https://leetcode.com/problems/reverse-integer/description/

var reverse = function(x) {
    var isPositive = x > 0;
    var x = Math.abs(x);
    var reversed = 0;
    var limit = isPositive ? 2**31 - 1 : 2**31;

    while (x > 0) {
        var digit = x % 10;

        if (reversed > Math.floor((limit - digit) / 10)) {
            return 0;
        }

        reversed = reversed * 10 + digit;
        x = Math.floor(x/10);
    }

    return isPositive ? reversed : -reversed;
};