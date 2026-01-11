'use client'

import { useState } from 'react'
import { Scale, Sparkles, CheckCircle, AlertTriangle, TrendingUp, TrendingDown, Flag } from 'lucide-react'
import { getRefereeVerdict } from './actions'

export const maxDuration = 60

interface Penalty {
  violation: string
  description: string
  severity: 'major' | 'minor'
}

interface VerdictData {
  comparisonTable: {
    optionA: {
      name: string
      pros: string[]
      cons: string[]
      score: number
    }
    optionB: {
      name: string
      pros: string[]
      cons: string[]
      score: number
    }
  }
  penalties: {
    optionA: Penalty[]
    optionB: Penalty[]
  }
  tradeOffs: {
    choosingA: string
    choosingB: string
  }
  finalVerdict: {
    recommendation: 'A' | 'B'
    confidence: number
    reasoning: string
    keyFactors: string[]
    nextSteps: string[]
  }
}

export default function Home() {
  const [option1, setOption1] = useState('')
  const [option2, setOption2] = useState('')
  const [constraints, setConstraints] = useState('')
  const [verdict, setVerdict] = useState<VerdictData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Clear verdict when inputs change to ensure fresh state
  const handleInputChange = (setter: (value: string) => void) => (value: string) => {
    setter(value)
    if (verdict) {
      setVerdict(null) // Clear previous verdict when user changes inputs
    }
  }

  const handleConsultReferee = async () => {
    // Validate fields before making the call
    if (!option1.trim() || !option2.trim() || !constraints.trim()) {
      alert('Please fill in all fields: Option 1, Option 2, and your constraints.')
      return
    }

    setIsLoading(true)
    
    // Set a timeout to reset loading state after 30 seconds
    const timeoutId = setTimeout(() => {
      setIsLoading(false)
      alert('Request is taking longer than expected. Please try again.')
    }, 30000)
    
    try {
      const result = await getRefereeVerdict(option1.trim(), option2.trim(), constraints.trim())
      clearTimeout(timeoutId) // Clear timeout if request completes successfully
      setVerdict(result)
    } catch (error: any) {
      clearTimeout(timeoutId) // Clear timeout on error
      console.error('Error consulting referee:', error)
      
      // Show user-friendly error message
      alert(`Error: ${error.message}`)
      
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/20">
              <Scale className="h-6 w-6 text-yellow-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">The Referee AI</h1>
              <p className="text-slate-400 text-sm">Impartial decision-making consultant</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Options Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Option 1 */}
            <div className="group">
              <label className="block text-lg font-semibold text-slate-200 mb-4">
                Option 1
              </label>
              <div className="relative">
                <textarea
                  value={option1}
                  onChange={(e) => handleInputChange(setOption1)(e.target.value)}
                  placeholder="e.g., Python - Great for data science, extensive libraries, slower execution..."
                  className="w-full h-48 p-6 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-200 group-hover:border-slate-500"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
              </div>
            </div>

            {/* Option 2 */}
            <div className="group">
              <label className="block text-lg font-semibold text-slate-200 mb-4">
                Option 2
              </label>
              <div className="relative">
                <textarea
                  value={option2}
                  onChange={(e) => handleInputChange(setOption2)(e.target.value)}
                  placeholder="e.g., JavaScript - Versatile, fast development, large ecosystem, can be inconsistent..."
                  className="w-full h-48 p-6 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-200 group-hover:border-slate-500"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Constraints Section */}
          <div className="group">
            <label className="block text-lg font-semibold text-slate-200 mb-4">
              Your Situation & Constraints
            </label>
            <div className="relative">
              <textarea
                value={constraints}
                onChange={(e) => handleInputChange(setConstraints)(e.target.value)}
                placeholder="Describe your specific situation, priorities, timeline, budget constraints, team expertise, or any other factors that should influence this decision..."
                className="w-full h-32 p-6 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-200 group-hover:border-slate-500"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
            </div>
          </div>

          {/* Consult Button */}
          <div className="flex justify-center pt-8">
            <button
              onClick={handleConsultReferee}
              className="group relative px-12 py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-lg rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/25 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:bg-yellow-400"
              disabled={!option1.trim() || !option2.trim() || !constraints.trim() || isLoading}
            >
              <div className="flex items-center gap-3">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-slate-900 border-t-transparent" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
                <span>{isLoading ? 'Analyzing...' : 'Consult the Referee'}</span>
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-0 group-hover:opacity-20 transition-opacity duration-200 blur-xl" />
            </button>
          </div>

          {/* Status indicator */}
          <div className="text-center">
            <p className="text-slate-400 text-sm">
              {!option1.trim() || !option2.trim() || !constraints.trim()
                ? 'Please fill in all fields to consult the referee' 
                : isLoading
                ? 'The Referee is analyzing your options...'
                : 'Ready to analyze your decision'
              }
            </p>
          </div>

          {/* Verdict Card */}
          {verdict && (
            <div className="mt-12 bg-slate-800 border border-slate-600 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/20">
                  <Scale className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">The Referee&apos;s Verdict</h2>
                  <p className="text-slate-400">Impartial analysis and recommendation</p>
                </div>
              </div>

              {/* Comparison Table */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Option A */}
                <div className="bg-slate-700/50 rounded-xl p-6 border border-slate-600 relative">
                  {/* Penalty Flags */}
                  {verdict.penalties.optionA.length > 0 && (
                    <div className="absolute -top-2 -right-2 flex gap-1">
                      {verdict.penalties.optionA.map((penalty, index) => (
                        <div
                          key={index}
                          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                            penalty.severity === 'major' 
                              ? 'bg-red-500 text-white' 
                              : 'bg-yellow-400 text-slate-900'
                          }`}
                          title={penalty.description}
                        >
                          <Flag className="h-3 w-3" />
                          {penalty.severity.toUpperCase()}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">{verdict.comparisonTable.optionA.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold text-yellow-400">{verdict.comparisonTable.optionA.score}</div>
                      <div className="text-slate-400 text-sm">/100</div>
                    </div>
                  </div>
                  
                  {/* Penalties Section */}
                  {verdict.penalties.optionA.length > 0 && (
                    <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
                      <h4 className="flex items-center gap-2 text-red-400 font-medium mb-2">
                        <Flag className="h-4 w-4" />
                        Constraint Violations
                      </h4>
                      <ul className="space-y-2">
                        {verdict.penalties.optionA.map((penalty, index) => (
                          <li key={index} className="text-red-300 text-sm">
                            <div className="font-medium">{penalty.violation}</div>
                            <div className="text-red-400 text-xs mt-1">{penalty.description}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="flex items-center gap-2 text-green-400 font-medium mb-2">
                        <TrendingUp className="h-4 w-4" />
                        Pros
                      </h4>
                      <ul className="space-y-1">
                        {verdict.comparisonTable.optionA.pros.map((pro, index) => (
                          <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="flex items-center gap-2 text-red-400 font-medium mb-2">
                        <TrendingDown className="h-4 w-4" />
                        Cons
                      </h4>
                      <ul className="space-y-1">
                        {verdict.comparisonTable.optionA.cons.map((con, index) => (
                          <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                            <AlertTriangle className="h-3 w-3 text-red-400 mt-0.5 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Option B */}
                <div className="bg-slate-700/50 rounded-xl p-6 border border-slate-600 relative">
                  {/* Penalty Flags */}
                  {verdict.penalties.optionB.length > 0 && (
                    <div className="absolute -top-2 -right-2 flex gap-1">
                      {verdict.penalties.optionB.map((penalty, index) => (
                        <div
                          key={index}
                          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                            penalty.severity === 'major' 
                              ? 'bg-red-500 text-white' 
                              : 'bg-yellow-400 text-slate-900'
                          }`}
                          title={penalty.description}
                        >
                          <Flag className="h-3 w-3" />
                          {penalty.severity.toUpperCase()}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">{verdict.comparisonTable.optionB.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold text-yellow-400">{verdict.comparisonTable.optionB.score}</div>
                      <div className="text-slate-400 text-sm">/100</div>
                    </div>
                  </div>
                  
                  {/* Penalties Section */}
                  {verdict.penalties.optionB.length > 0 && (
                    <div className="mb-4 p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
                      <h4 className="flex items-center gap-2 text-red-400 font-medium mb-2">
                        <Flag className="h-4 w-4" />
                        Constraint Violations
                      </h4>
                      <ul className="space-y-2">
                        {verdict.penalties.optionB.map((penalty, index) => (
                          <li key={index} className="text-red-300 text-sm">
                            <div className="font-medium">{penalty.violation}</div>
                            <div className="text-red-400 text-xs mt-1">{penalty.description}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="flex items-center gap-2 text-green-400 font-medium mb-2">
                        <TrendingUp className="h-4 w-4" />
                        Pros
                      </h4>
                      <ul className="space-y-1">
                        {verdict.comparisonTable.optionB.pros.map((pro, index) => (
                          <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="flex items-center gap-2 text-red-400 font-medium mb-2">
                        <TrendingDown className="h-4 w-4" />
                        Cons
                      </h4>
                      <ul className="space-y-1">
                        {verdict.comparisonTable.optionB.cons.map((con, index) => (
                          <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                            <AlertTriangle className="h-3 w-3 text-red-400 mt-0.5 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trade-offs */}
              <div className="bg-slate-700/30 rounded-xl p-6 mb-8 border border-slate-600">
                <h3 className="text-lg font-semibold text-white mb-4">Trade-offs Analysis</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-yellow-400 font-medium mb-2">Choosing {verdict.comparisonTable.optionA.name}</h4>
                    <p className="text-slate-300 text-sm">{verdict.tradeOffs.choosingA}</p>
                  </div>
                  <div>
                    <h4 className="text-yellow-400 font-medium mb-2">Choosing {verdict.comparisonTable.optionB.name}</h4>
                    <p className="text-slate-300 text-sm">{verdict.tradeOffs.choosingB}</p>
                  </div>
                </div>
              </div>

              {/* Final Verdict */}
              <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-300/10 rounded-xl p-6 border border-yellow-400/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">Final Recommendation</h3>
                  <div className="flex items-center gap-2">
                    <div className="text-yellow-400 font-bold">
                      {verdict.finalVerdict.recommendation === 'A' ? verdict.comparisonTable.optionA.name : verdict.comparisonTable.optionB.name}
                    </div>
                    <div className="bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-sm font-bold">
                      {verdict.finalVerdict.confidence}% confident
                    </div>
                  </div>
                </div>
                
                <p className="text-slate-300 mb-6">{verdict.finalVerdict.reasoning}</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-yellow-400 font-medium mb-3">Key Factors</h4>
                    <ul className="space-y-2">
                      {verdict.finalVerdict.keyFactors.map((factor, index) => (
                        <li key={index} className="text-slate-300 text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-yellow-400 font-medium mb-3">Next Steps</h4>
                    <ul className="space-y-2">
                      {verdict.finalVerdict.nextSteps.map((step, index) => (
                        <li key={index} className="text-slate-300 text-sm flex items-center gap-2">
                          <div className="w-4 h-4 bg-yellow-400/20 rounded text-yellow-400 text-xs flex items-center justify-center font-bold">
                            {index + 1}
                          </div>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}