function ipToNumber(ip) {
  const parts = ip.split(".").map(Number);

  return (
    parts[0] * 256 ** 3 +
    parts[1] * 256 ** 2 +
    parts[2] * 256 +
    parts[3]
  );
}

function numberToIp(num) {
  return [
    Math.floor(num / 256 ** 3) % 256,
    Math.floor(num / 256 ** 2) % 256,
    Math.floor(num / 256) % 256,
    num % 256
  ].join(".");
}

function calculateSubnet() {
  const input = document.getElementById("cidrInput").value.trim();
  const result = document.getElementById("result");

  const [ip, prefixText] = input.split("/");
  const prefix = Number(prefixText);

  if (!ip || isNaN(prefix) || prefix < 0 || prefix > 32) {
    result.innerHTML = "올바른 CIDR을 입력하세요. 예: 192.168.1.0/24";
    return;
  }

  const ipNum = ipToNumber(ip);
  const hostBits = 32 - prefix;
  const totalIpCount = 2 ** hostBits;

  const networkNum = Math.floor(ipNum / totalIpCount) * totalIpCount;
  const broadcastNum = networkNum + totalIpCount - 1;

  const usableHostCount = totalIpCount <= 2 ? 0 : totalIpCount - 2;

  result.innerHTML = `
    <strong>Network Address:</strong> ${numberToIp(networkNum)}<br>
    <strong>Broadcast Address:</strong> ${numberToIp(broadcastNum)}<br>
    <strong>Total IP Count:</strong> ${totalIpCount}<br>
    <strong>Usable Host Count:</strong> ${usableHostCount}<br>
    <strong>First Usable IP:</strong> ${usableHostCount > 0 ? numberToIp(networkNum + 1) : "-"}<br>
    <strong>Last Usable IP:</strong> ${usableHostCount > 0 ? numberToIp(broadcastNum - 1) : "-"}
  `;
}
  document.getElementById("cidrInput").addEventListener("keypress", function(event) {

  if (event.key === "Enter") {
    calculateSubnet();
  }

});
