'use server'

import Groq from 'groq-sdk'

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

// Server Action for Kiro Cloud API
export async function getRefereeVerdict(optionA: string, optionB: string, userConstraints: string): Promise<VerdictData> {
  // Validate required fields
  if (!optionA || !optionB || !userConstraints) {
    throw new Error('Missing required fields: optionA, optionB, and userConstraints are required')
  }

  // Construct the prompt using StackReferee logic
  const systemPrompt = `You are StackReferee. Compare two tech options and return ONLY a JSON object: { "comparisonTable": [], "penalties": [], "finalVerdict": "" }`

  const userPrompt = `Compare these two options with the given constraints:

**Option A**: ${optionA}

**Option B**: ${optionB}

**User Constraints**: ${userConstraints}

Be extremely concise. Use only 2-3 bullet points per section. Do not write a long essay.

Respond with ONLY a JSON object in this exact format:

{
  "comparisonTable": {
    "optionA": {
      "name": "Option A Name",
      "pros": ["Pro 1", "Pro 2"],
      "cons": ["Con 1", "Con 2"],
      "score": 85
    },
    "optionB": {
      "name": "Option B Name", 
      "pros": ["Pro 1", "Pro 2"],
      "cons": ["Con 1", "Con 2"],
      "score": 75
    }
  },
  "penalties": {
    "optionA": [
      {
        "violation": "Violation Type",
        "description": "Brief description",
        "severity": "major" or "minor"
      }
    ],
    "optionB": []
  },
  "tradeOffs": {
    "choosingA": "Brief trade-off for A",
    "choosingB": "Brief trade-off for B"
  },
  "finalVerdict": {
    "recommendation": "A" or "B",
    "confidence": 85,
    "reasoning": "Concise explanation",
    "keyFactors": ["Factor 1", "Factor 2"],
    "nextSteps": ["Action 1", "Action 2"]
  }
}`

  // Call Groq API
  try {
    // Check if API key is available
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      throw new Error('GROQ_API_KEY is missing in .env.local')
    }

    console.log('Making API call to Groq...')
    console.log('API Key present:', apiKey ? 'Yes' : 'No')
    console.log('API Key length:', apiKey?.length || 0)

    // Initialize Groq client
    const groq = new Groq({
      apiKey: apiKey,
    })

    console.log("FETCH STARTING...")

    // Create the completion request
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: userPrompt
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 400,
      top_p: 0.8,
    })

    console.log("FETCH ENDED - Success")

    const aiContent = completion.choices[0]?.message?.content

    if (!aiContent) {
      throw new Error('No content received from Groq API')
    }

    // Extract JSON from the AI response
    try {
      console.log('AI Response Received')
      
      // Sanitize the response by removing markdown backticks and extra formatting
      const cleanText = aiContent.replace(/```json|```/g, "").trim()
      
      console.log('Cleaned AI content:', cleanText.substring(0, 200) + '...')
      
      // Find JSON object in the cleaned content
      const jsonMatch = cleanText.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error('No JSON object found in AI response')
      }

      const aiResponse = JSON.parse(jsonMatch[0])
      
      // Validate required structure
      if (!aiResponse.comparisonTable || !aiResponse.finalVerdict || !aiResponse.penalties || !aiResponse.tradeOffs) {
        throw new Error('AI response missing required fields')
      }

      return aiResponse

    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      console.log('Raw AI content:', aiContent)
      
      throw new Error(`Failed to parse AI response: ${parseError instanceof Error ? parseError.message : 'Unknown parse error'}`)
    }

  } catch (apiError: any) {
    console.error('Groq API error:', apiError)
    console.error('Exact error details:', {
      message: apiError.message,
      name: apiError.name,
      stack: apiError.stack,
      status: apiError.status,
      error: apiError.error
    })
    
    // Handle specific Groq API errors
    if (apiError.status === 401 || apiError.message?.includes('401')) {
      throw new Error('GROQ_API_KEY is invalid. Please check your API key.')
    }
    
    if (apiError.status === 403 || apiError.message?.includes('403')) {
      throw new Error('Access denied. Please verify your Groq API key permissions.')
    }
    
    if (apiError.status === 429 || apiError.message?.includes('rate limit')) {
      throw new Error('Rate limit exceeded. Please try again in a moment.')
    }
    
    if (apiError.message?.includes('GROQ_API_KEY')) {
      throw new Error('GROQ_API_KEY is missing in .env.local')
    }
    
    throw new Error(`Failed to get AI analysis: ${apiError.message}`)
  }
}