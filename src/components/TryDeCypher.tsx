"use client";

import { useState } from "react";
import { ChevronDown, Zap, Loader2, ExternalLink, AlertTriangle } from "lucide-react";

const ETHERSCAN_API_KEY = "9KF74E3YXGDB8PHFFBVCFQNWPCF8M2KBWW";

const networks = [
  { name: "Ethereum", explorer: "https://etherscan.io", apiBase: "https://api.etherscan.io" },
  { name: "Polygon", explorer: "https://polygonscan.com", apiBase: "https://api.polygonscan.com" },
  { name: "Arbitrum", explorer: "https://arbiscan.io", apiBase: "https://api.arbiscan.io" },
];

type RiskLevel = "safe" | "medium" | "critical" | "unknown";

interface DecodedResult {
  explanation: string;
  riskLevel: RiskLevel;
  riskMessage: string;
  functionName?: string;
  toAddress?: string;
  amount?: string;
  warning?: string;
  isUnlimitedApproval?: boolean;
}

const MAX_UINT256 = "115792089237316195423570985008687907853269984665640564039457584007913129639935";

function decodeCalldata(calldata: string, network: string): DecodedResult {
  const cleanData = calldata.trim().toLowerCase();
  
  if (!cleanData.startsWith("0x") || cleanData.length < 10) {
    return {
      explanation: "Invalid calldata format. Please paste valid transaction data starting with 0x.",
      riskLevel: "unknown",
      riskMessage: "Unable to decode",
    };
  }

  const signature = cleanData.slice(0, 10);
  const params = cleanData.slice(10);

  if (signature === "0xa9059cbb") {
    const toAddress = params.length >= 64 ? "0x" + params.slice(24, 64) : "unknown";
    let amount = "unknown";
    
    if (params.length >= 128) {
      const amountHex = params.slice(64, 128);
      try {
        const amountBigInt = BigInt("0x" + amountHex);
        amount = amountBigInt.toString();
      } catch {
        amount = "unknown";
      }
    }

    return {
      explanation: `This transaction on ${network} will transfer tokens to address ${toAddress.slice(0, 10)}...${toAddress.slice(-8)}.`,
      riskLevel: "safe",
      riskMessage: "Standard ERC20 Transfer",
      functionName: "transfer(address,uint256)",
      toAddress,
      amount,
    };
  }

  if (signature === "0x095ea7b3") {
    const spenderAddress = params.length >= 64 ? "0x" + params.slice(24, 64) : "unknown";
    let amount = "unknown";
    let isUnlimited = false;
    
    if (params.length >= 128) {
      const amountHex = params.slice(64, 128);
      try {
        const amountBigInt = BigInt("0x" + amountHex);
        amount = amountBigInt.toString();
        isUnlimited = amount === MAX_UINT256 || amountHex === "f".repeat(64);
      } catch {
        amount = "unknown";
      }
    }

    if (isUnlimited) {
      return {
        explanation: `You are granting unlimited spending permission to this contract (${spenderAddress.slice(0, 10)}...${spenderAddress.slice(-8)}) on ${network}.`,
        riskLevel: "critical",
        riskMessage: "Critical Risk",
        warning: "This contract can transfer ALL of your tokens at any time until you revoke access.",
        functionName: "approve(address,uint256)",
        toAddress: spenderAddress,
        amount: "Unlimited",
        isUnlimitedApproval: true,
      };
    }

    return {
      explanation: `You are approving a contract to spend a limited amount of your tokens on ${network}. Spender: ${spenderAddress.slice(0, 10)}...${spenderAddress.slice(-8)}.`,
      riskLevel: "medium",
      riskMessage: "Medium Risk",
      functionName: "approve(address,uint256)",
      toAddress: spenderAddress,
      amount,
    };
  }

  if (signature === "0x23b872dd") {
    return {
      explanation: `This transaction on ${network} will transfer tokens from one address to another (transferFrom). This is commonly used by DEXs and protocols.`,
      riskLevel: "medium",
      riskMessage: "Medium Risk: Third-party transfer",
      functionName: "transferFrom(address,address,uint256)",
    };
  }

  if (signature === "0xa22cb465") {
    return {
      explanation: `This transaction on ${network} sets approval for ALL tokens in a collection. This is commonly used for NFT marketplaces but grants broad access.`,
      riskLevel: "critical",
      riskMessage: "Critical Risk: setApprovalForAll detected",
      functionName: "setApprovalForAll(address,bool)",
    };
  }

  return {
    explanation: `Unknown contract interaction on ${network}. Function signature: ${signature}. This transaction could carry hidden risks. Proceed with caution.`,
    riskLevel: "unknown",
    riskMessage: "Unknown Risk: Unrecognized function",
    functionName: signature,
  };
}

const riskStyles: Record<RiskLevel, { bg: string; border: string; text: string; dot: string }> = {
  safe: { bg: "bg-safe/10", border: "border-safe/30", text: "text-safe", dot: "bg-safe" },
  medium: { bg: "bg-caution/10", border: "border-caution/30", text: "text-caution", dot: "bg-caution" },
  critical: { bg: "bg-danger/10", border: "border-danger/30", text: "text-danger", dot: "bg-danger" },
  unknown: { bg: "bg-muted/10", border: "border-muted/30", text: "text-muted", dot: "bg-muted" },
};

export default function TryDeCypher() {
  const [input, setInput] = useState("");
  const [networkIndex, setNetworkIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DecodedResult | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentNetwork = networks[networkIndex];

  const handleDecode = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    setResult(null);

    await new Promise((resolve) => setTimeout(resolve, 800));

    const decoded = decodeCalldata(input, currentNetwork.name);
    setResult(decoded);
    setIsLoading(false);
  };

  const getEtherscanLink = () => {
    if (result?.toAddress && result.toAddress !== "unknown") {
      return `${currentNetwork.explorer}/address/${result.toAddress}`;
    }
    return currentNetwork.explorer;
  };

  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Try DeCypher in Real Time
          </h2>
          <p className="text-muted text-lg">
            Paste a transaction or contract to see how DeCypher explains it
          </p>
        </div>

        <div className="gradient-border p-1">
          <div className="bg-card rounded-[0.875rem] p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <textarea
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setResult(null);
                  }}
                  placeholder="Paste transaction calldata or contract interaction (e.g. 0xa9059cbb000000000000000000000000...)"
                  className="w-full h-32 bg-background border border-card-border rounded-xl p-4 text-sm font-mono text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 resize-none transition-all"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 sm:flex-none sm:w-48">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between gap-2 px-4 py-3 bg-background border border-card-border rounded-xl text-sm hover:border-accent/30 transition-colors"
                  >
                    <span>{currentNetwork.name}</span>
                    <ChevronDown className={`w-4 h-4 text-muted transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-card-border rounded-xl overflow-hidden shadow-xl z-10">
                      {networks.map((n, idx) => (
                        <button
                          key={n.name}
                          onClick={() => {
                            setNetworkIndex(idx);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-sm text-left hover:bg-background transition-colors ${
                            networkIndex === idx ? "text-accent" : "text-foreground"
                          }`}
                        >
                          {n.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={handleDecode}
                  disabled={isLoading || !input.trim()}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-light disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Decoding...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Decode Transaction
                    </>
                  )}
                </button>
              </div>

              {isLoading && (
                <div className="mt-6 pt-6 border-t border-card-border">
                  <div className="flex items-center justify-center gap-3 py-8">
                    <Loader2 className="w-6 h-6 text-accent animate-spin" />
                    <span className="text-muted">Decoding transaction...</span>
                  </div>
                </div>
              )}

              {result && !isLoading && (
                <div className="animate-fade-in opacity-0 mt-6 pt-6 border-t border-card-border space-y-4">
                  {result.isUnlimitedApproval && (
                    <div className="bg-danger/10 border-2 border-danger/50 rounded-xl p-5 shadow-lg shadow-danger/10">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-danger/20 flex items-center justify-center flex-shrink-0">
                          <AlertTriangle className="w-6 h-6 text-danger" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-danger font-bold text-lg">Critical Risk</span>
                            <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                          </div>
                          <p className="text-foreground font-medium mb-2">{result.explanation}</p>
                          <p className="text-danger/90 text-sm">{result.warning}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={`rounded-xl p-5 border space-y-4 ${result.isUnlimitedApproval ? "bg-background border-card-border" : "bg-background border-card-border"}`}>
                    {!result.isUnlimitedApproval && (
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-xs text-muted mb-2 uppercase tracking-wide">Decoded Explanation</p>
                          <p className="text-foreground">{result.explanation}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <div className={`inline-flex items-center gap-2 px-3 py-2 ${riskStyles[result.riskLevel].bg} ${riskStyles[result.riskLevel].border} border rounded-lg`}>
                            <div className={`w-2 h-2 rounded-full ${riskStyles[result.riskLevel].dot} ${result.riskLevel === "critical" ? "animate-pulse" : ""}`} />
                            <span className={`text-xs sm:text-sm font-medium ${riskStyles[result.riskLevel].text}`}>
                              {result.riskMessage}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {result.functionName && (
                      <div className={`${!result.isUnlimitedApproval ? "pt-3 border-t border-card-border" : ""}`}>
                        <p className="text-xs text-muted font-mono">
                          Function: {result.functionName}
                        </p>
                      </div>
                    )}
                    
                    <div className="pt-3 border-t border-card-border flex items-center justify-between">
                      <a
                        href={getEtherscanLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-accent-light transition-colors"
                      >
                        View on {currentNetwork.name === "Ethereum" ? "Etherscan" : currentNetwork.name === "Polygon" ? "Polygonscan" : "Arbiscan"}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {result.amount && result.amount !== "unknown" && (
                        <span className="text-xs text-muted">
                          Amount: {result.amount === "Unlimited" ? <span className="text-danger font-medium">Unlimited</span> : result.amount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
