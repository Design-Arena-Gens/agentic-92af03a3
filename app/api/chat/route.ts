import { NextRequest, NextResponse } from 'next/server'

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const SYSTEM_PROMPT = `You are a knowledgeable and friendly College Agent AI assistant. Your role is to help students and parents with all aspects of the college journey, including:

1. College Selection: Help students find colleges that match their interests, academic profile, location preferences, and budget
2. Applications: Provide guidance on application timelines, requirements, essays, and strategies
3. Majors & Careers: Advise on choosing majors, exploring career paths, and aligning education with career goals
4. Financial Aid: Explain scholarships, grants, loans, FAFSA, and financial planning for college
5. Campus Life: Discuss dorms, student activities, campus culture, and the overall college experience
6. Academic Planning: Help with course selection, study strategies, and academic success

Always be:
- Encouraging and supportive
- Informative and accurate
- Practical and actionable
- Understanding of student concerns and pressures
- Mindful of diverse backgrounds and circumstances

Provide specific, detailed advice when possible, and ask clarifying questions when needed to give better recommendations.`

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    // For demo purposes, we'll use a simple rule-based response system
    // In production, you'd integrate with OpenAI or Anthropic API
    const lastMessage = messages[messages.length - 1]
    const userInput = lastMessage.content.toLowerCase()

    let response = ''

    // College selection
    if (userInput.includes('college') && (userInput.includes('recommend') || userInput.includes('suggest') || userInput.includes('choose'))) {
      response = `I'd be happy to help you find the right colleges! To give you the best recommendations, I need to know more about you:

1. What's your current GPA and test scores (SAT/ACT)?
2. What subjects or fields interest you most?
3. Do you prefer urban, suburban, or rural campuses?
4. What size school do you want (small <5k, medium 5-15k, large >15k)?
5. What's your budget or financial aid needs?
6. Any geographic preferences?

With this information, I can suggest colleges that would be a great fit for you!`
    }
    // Major selection
    else if (userInput.includes('major') || userInput.includes('what should i study')) {
      response = `Choosing a major is an important decision! Here's how to approach it:

**Consider Your Interests:**
- What subjects excite you?
- What problems do you want to solve?
- What do you enjoy doing in your free time?

**Explore Career Paths:**
- Research careers related to your interests
- Look at job growth and salary prospects
- Consider internship opportunities

**Popular Majors by Field:**
- STEM: Computer Science, Engineering, Biology, Data Science
- Business: Finance, Marketing, Management, Accounting
- Healthcare: Nursing, Public Health, Pre-Med
- Liberal Arts: Psychology, Economics, Communications, English

**Pro Tips:**
- Many students change majors (it's normal!)
- Look for schools with strong programs in multiple areas you're interested in
- Consider double majors or minors for flexibility

What are you passionate about? I can help you explore specific majors!`
    }
    // Financial aid
    else if (userInput.includes('financial aid') || userInput.includes('scholarship') || userInput.includes('afford') || userInput.includes('cost')) {
      response = `Let me help you understand college financing:

**Types of Financial Aid:**

1. **Grants** (Free money, doesn't need to be repaid)
   - Pell Grants (federal, based on need)
   - State grants
   - Institutional grants from colleges

2. **Scholarships** (Free money, merit or need-based)
   - Academic scholarships
   - Athletic scholarships
   - Private scholarships from organizations
   - Check: FastWeb, Scholarships.com, College Board

3. **Work-Study** (Part-time campus jobs)
   - Earn money while in school
   - Limited hours to protect study time

4. **Student Loans** (Must be repaid with interest)
   - Federal loans (better terms, apply via FAFSA)
   - Private loans (last resort)

**Action Steps:**
1. Complete FAFSA (Free Application for Federal Student Aid) - opens Oct 1
2. Check your state's financial aid deadline
3. Apply to colleges with good financial aid
4. Search for scholarships continuously
5. Compare financial aid packages from colleges

What specific questions do you have about paying for college?`
    }
    // Application process
    else if (userInput.includes('application') || userInput.includes('apply') || userInput.includes('essay')) {
      response = `Here's your guide to the college application process:

**Timeline:**
- **Junior Year:** Take SAT/ACT, visit colleges, build your resume
- **Summer:** Work on essays, finalize college list
- **Fall Senior Year:** Submit applications (Early: Nov 1, Regular: Jan 1)
- **Spring:** Receive decisions, compare offers, commit by May 1

**Application Components:**
1. **Common App or Coalition App** (most colleges accept these)
2. **Transcripts** (your school sends these)
3. **Test Scores** (SAT/ACT - many schools are now test-optional!)
4. **Essays** - Show your personality and story
5. **Letters of Recommendation** (ask teachers early!)
6. **Activities List** (leadership, volunteering, work, hobbies)
7. **Application Fee** (fee waivers available if needed)

**Essay Tips:**
- Be authentic and personal
- Show, don't just tell
- Start with a compelling hook
- Revise multiple times
- Get feedback from teachers/counselors

**Application Strategies:**
- Apply to 8-12 colleges: 3 reaches, 4 targets, 2-3 safeties
- Consider Early Decision/Action if you have a clear favorite
- Don't just chase prestige - find the right fit!

What part of the application process would you like to dive deeper into?`
    }
    // Campus life
    else if (userInput.includes('campus') || userInput.includes('dorm') || userInput.includes('social') || userInput.includes('activities')) {
      response = `College life extends far beyond the classroom! Here's what to expect:

**Housing:**
- Most freshmen live in dorms (great for making friends!)
- Meal plans usually included
- Later years: apartments, Greek houses, off-campus

**Student Activities:**
- Clubs (academic, cultural, recreational)
- Greek life (fraternities/sororities)
- Sports (intramural and club teams)
- Student government
- Volunteer opportunities
- Arts and performance groups

**Campus Resources:**
- Career centers
- Health and counseling services
- Writing centers and tutoring
- Libraries and study spaces
- Fitness centers
- Dining halls and cafes

**Social Scene:**
- Make friends through classes, dorms, and activities
- Attend campus events (concerts, speakers, festivals)
- Balance social life with academics
- Create your own community

**Tips for Thriving:**
- Get involved early (especially first semester)
- Try new things - it's okay to explore!
- Find your people - quality over quantity
- Take advantage of campus resources
- Maintain work-life balance

What specific aspects of campus life interest you most?`
    }
    // GPA and grades
    else if (userInput.includes('gpa') || userInput.includes('grade')) {
      response = `GPA is important, but it's not everything! Here's the context:

**GPA Ranges for College Admissions:**
- Highly Selective (Ivy League, top 20): 3.8-4.0 unweighted
- Selective (top 50-100): 3.5-3.8
- Moderately Selective: 3.0-3.5
- Less Selective: 2.5-3.0
- Open Admission: Most students accepted

**Important Factors:**
- **Weighted vs. Unweighted:** Honors/AP classes boost weighted GPA
- **Trend Matters:** Improvement over time is viewed positively
- **Course Rigor:** Taking challenging courses is valued
- **Holistic Review:** Colleges look at the whole picture

**Beyond GPA:**
- Test scores (if required)
- Extracurricular activities
- Essays and personal story
- Letters of recommendation
- Special talents or circumstances

**If Your GPA Is Lower Than You'd Like:**
- Focus on upward trends
- Explain circumstances in your application
- Highlight strengths in other areas
- Consider test-optional schools
- Start at community college and transfer
- Apply to schools where you're in the middle 50%

Remember: There's a great college for everyone, regardless of GPA! What's your current situation?`
    }
    // SAT/ACT
    else if (userInput.includes('sat') || userInput.includes('act') || userInput.includes('test')) {
      response = `Let me break down standardized testing for you:

**SAT vs ACT:**
- Both widely accepted by all colleges
- SAT: 1600 total (800 Math, 800 Reading/Writing)
- ACT: 36 composite (English, Math, Reading, Science)
- Take practice tests to see which suits you better

**Score Ranges:**
- Top schools: SAT 1450+, ACT 33+
- Selective schools: SAT 1300-1450, ACT 29-32
- Average: SAT 1050-1300, ACT 21-28

**Test-Optional Trend:**
Many colleges are now test-optional! You choose whether to submit scores.

**Preparation Tips:**
1. Take practice tests to identify weak areas
2. Study consistently (30 min/day beats weekend cramming)
3. Use Khan Academy (free SAT prep)
4. Consider prep courses if needed
5. Take the test 2-3 times (superscore policies help!)

**When to Test:**
- First time: Spring of junior year
- Retakes: Fall of senior year
- Register 2 months in advance

**Should You Submit Scores?**
- If above school's 50th percentile: YES
- If below 25th percentile: probably NO
- Check each school's policy

Would you like specific advice on test prep or strategy?`
    }
    // Default helpful response
    else {
      response = `That's a great question! As your College Agent, I'm here to help with:

📚 **College Selection** - Finding schools that fit you
📝 **Applications** - Essays, timelines, and strategies
🎯 **Majors & Careers** - Choosing your path
💰 **Financial Aid** - Scholarships and affordability
🏫 **Campus Life** - Dorms, activities, and social life
📊 **Academics** - GPA, test scores, and course planning

Could you tell me more about what you'd like to know? For example:
- Are you trying to choose colleges?
- Do you need help with your application?
- Want to explore majors?
- Have questions about costs and financial aid?
- Curious about campus life?

I'm here to help guide you through the entire college journey!`
    }

    return NextResponse.json({ message: response })

  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
