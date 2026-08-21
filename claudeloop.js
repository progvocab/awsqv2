var req = [

{
'question': 'What is the basic execution cycle of the Claude Agent SDK agent loop?'
, 'optiona': 'Claude receives a prompt, evaluates it, calls tools when required, receives results, and repeats until the task is complete'
, 'optionb': 'Claude only generates a single response without using tools'
, 'optionc': 'The SDK continuously executes tools without Claude evaluating their results'
, 'optiond': 'Claude executes all available tools before receiving the prompt'
, 'answer': 'a'
, 'info': 'The agent loop repeatedly evaluates the current state, executes requested tools, processes their results, and continues until Claude produces a response without tool calls.'
},

{
'question': 'Which message does the SDK yield when a new agent session is initialized?'
, 'optiona': 'AssistantMessage'
, 'optionb': 'UserMessage'
, 'optionc': 'SystemMessage'
, 'optiond': 'ResultMessage'
, 'answer': 'c'
, 'info': 'The SDK yields a SystemMessage with subtype init containing session metadata.'
},

{
'question': 'Which message contains Claude response text and tool call requests?'
, 'optiona': 'SystemMessage'
, 'optionb': 'AssistantMessage'
, 'optionc': 'UserMessage'
, 'optiond': 'ResultMessage'
, 'answer': 'b'
, 'info': 'AssistantMessage contains Claude output, including text and requested tool calls.'
},

{
'question': 'What happens after Claude requests a tool call?'
, 'optiona': 'The agent loop immediately terminates'
, 'optionb': 'The SDK executes the requested tool and sends the result back to Claude'
, 'optionc': 'The user must manually execute the tool'
, 'optiond': 'Claude receives a new unrelated prompt'
, 'answer': 'b'
, 'info': 'The SDK executes requested tools, collects their results, and feeds those results back into the agent loop.'
},

{
'question': 'What is a turn in the Claude Agent SDK?'
, 'optiona': 'A single user message'
, 'optionb': 'One complete round of tool execution and returning the results to Claude'
, 'optionc': 'Only the final response from Claude'
, 'optiond': 'A single API request without tool execution'
, 'answer': 'b'
, 'info': 'A turn represents a round trip where Claude produces tool calls, the SDK executes them, and the results feed back to Claude.'
},

{
'question': 'When does the agent loop normally terminate?'
, 'optiona': 'After exactly one turn'
, 'optionb': 'After all available tools have been executed'
, 'optionc': 'When Claude produces a response with no tool calls'
, 'optiond': 'When the first tool call fails'
, 'answer': 'c'
, 'info': 'The loop continues until Claude produces output that does not contain any tool calls.'
},

{
'question': 'Which message represents the result of a tool execution being returned to Claude?'
, 'optiona': 'SystemMessage'
, 'optionb': 'AssistantMessage'
, 'optionc': 'UserMessage'
, 'optiond': 'ResultMessage'
, 'answer': 'c'
, 'info': 'Tool results are returned to Claude through UserMessage events.'
},

{
'question': 'Which message marks the end of the agent loop?'
, 'optiona': 'SystemMessage'
, 'optionb': 'AssistantMessage'
, 'optionc': 'UserMessage'
, 'optiond': 'ResultMessage'
, 'answer': 'd'
, 'info': 'The SDK yields a final ResultMessage containing information such as the result, usage, cost, and session ID.'
},

{
'question': 'Which of the following is included in a ResultMessage?'
, 'optiona': 'Final result'
, 'optionb': 'Token usage'
, 'optionc': 'Cost and session ID'
, 'optiond': 'All'
, 'answer': 'd'
, 'info': 'ResultMessage provides final execution information including result, usage, cost, and session ID.'
},

{
'question': 'Which option can be used to limit the number of tool-use turns?'
, 'optiona': 'maxTurns'
, 'optionb': 'maxTools'
, 'optionc': 'toolLimit'
, 'optiond': 'turnTimeout'
, 'answer': 'a'
, 'info': 'maxTurns limits the number of tool-use turns that the agent can perform.'
},

{
'question': 'What happens when the maxTurns limit is reached?'
, 'optiona': 'The agent automatically increases the limit'
, 'optionb': 'The agent loop terminates with an error_max_turns result'
, 'optionc': 'The agent starts a new session automatically'
, 'optiond': 'All previous tool results are deleted'
, 'answer': 'b'
, 'info': 'When the maximum number of tool-use turns is reached, the result subtype is error_max_turns.'
},

{
'question': 'Which option limits agent execution based on spending?'
, 'optiona': 'maxCost'
, 'optionb': 'maxBudgetUsd'
, 'optionc': 'budgetLimit'
, 'optiond': 'costThreshold'
, 'answer': 'b'
, 'info': 'maxBudgetUsd can be used to limit how much the agent spends during execution.'
},

{
'question': 'Why is setting a budget useful for production agents?'
, 'optiona': 'It prevents the agent from using tools'
, 'optionb': 'It prevents unnecessarily long or expensive agent execution'
, 'optionc': 'It disables context management'
, 'optiond': 'It disables Claude reasoning'
, 'answer': 'b'
, 'info': 'A budget provides a safety boundary for potentially long-running or expensive agent tasks.'
},

{
'question': 'Which of the following is a built-in tool available to Claude Code agents?'
, 'optiona': 'Read'
, 'optionb': 'Edit'
, 'optionc': 'Bash'
, 'optiond': 'All'
, 'answer': 'd'
, 'info': 'The Agent SDK supports built-in tools including Read, Edit, Write, Glob, Grep, Bash and others.'
},

{
'question': 'Which tool is primarily used to find files based on patterns?'
, 'optiona': 'Glob'
, 'optionb': 'Edit'
, 'optionc': 'Bash'
, 'optiond': 'Write'
, 'answer': 'a'
, 'info': 'Glob is used for file pattern matching and discovery.'
},

{
'question': 'Which tool is primarily used to search file contents?'
, 'optiona': 'Write'
, 'optionb': 'Grep'
, 'optionc': 'Edit'
, 'optiond': 'Glob'
, 'answer': 'b'
, 'info': 'Grep searches file contents for matching text or patterns.'
},

{
'question': 'What does the permission configuration control?'
, 'optiona': 'Whether requested tools can execute'
, 'optionb': 'The model training process'
, 'optionc': 'The number of tokens in Claude responses'
, 'optiond': 'The context window size'
, 'answer': 'a'
, 'info': 'Tool permissions determine whether Claude is allowed to execute requested tools.'
},

{
'question': 'Which permission mode automatically approves common file editing operations?'
, 'optiona': 'default'
, 'optionb': 'plan'
, 'optionc': 'acceptEdits'
, 'optiond': 'dontAsk'
, 'answer': 'c'
, 'info': 'acceptEdits automatically approves file editing operations while retaining restrictions for other operations.'
},

{
'question': 'Which permission mode is intended for planning without automatically making edits?'
, 'optiona': 'acceptEdits'
, 'optionb': 'plan'
, 'optionc': 'bypassPermissions'
, 'optiond': 'dontAsk'
, 'answer': 'b'
, 'info': 'The plan permission mode allows exploration and planning without automatically approving edits.'
},

{
'question': 'What is the purpose of bypassPermissions?'
, 'optiona': 'Prevent all tool execution'
, 'optionb': 'Allow tools to execute without interactive permission checks'
, 'optionc': 'Disable Claude'
, 'optiond': 'Limit Claude to read-only operations'
, 'answer': 'b'
, 'info': 'bypassPermissions allows tool execution without interactive permission checks and should be used only in controlled environments.'
},

{
'question': 'Can multiple tools execute in parallel in the Agent SDK?'
, 'optiona': 'No, tools are always sequential'
, 'optionb': 'Yes, supported read-only operations can execute concurrently'
, 'optionc': 'Only Bash can execute in parallel'
, 'optiond': 'Only Write can execute in parallel'
, 'answer': 'b'
, 'info': 'Read-only operations can execute concurrently, while state-changing operations are handled sequentially to reduce conflicts.'
},

{
'question': 'What happens to conversation context across agent turns?'
, 'optiona': 'It is reset after every tool call'
, 'optionb': 'It accumulates across turns'
, 'optionc': 'Only the last tool result is retained'
, 'optiond': 'Only the original prompt is retained'
, 'answer': 'b'
, 'info': 'Conversation history, tool calls, tool outputs, and responses accumulate across turns.'
},

{
'question': 'What can consume significant context in a long-running agent?'
, 'optiona': 'Large tool outputs'
, 'optionb': 'Reading large files'
, 'optionc': 'Verbose command output'
, 'optiond': 'All'
, 'answer': 'd'
, 'info': 'Large files and verbose tool outputs can consume significant portions of the context window.'
},

{
'question': 'What happens when the context approaches its limit?'
, 'optiona': 'The agent always crashes'
, 'optionb': 'The SDK can automatically compact older conversation history'
, 'optionc': 'All tool results are permanently deleted'
, 'optiond': 'A new unrelated session starts'
, 'answer': 'b'
, 'info': 'The SDK can automatically compact older conversation history to free context space.'
},

{
'question': 'Which SystemMessage subtype indicates that context compaction occurred?'
, 'optiona': 'init'
, 'optionb': 'compact_boundary'
, 'optionc': 'compacted'
, 'optiond': 'context_reset'
, 'answer': 'b'
, 'info': 'compact_boundary indicates that context compaction has occurred.'
},

{
'question': 'Why are subagents useful for context management?'
, 'optiona': 'They share the entire parent conversation'
, 'optionb': 'They use a fresh conversation and return their result to the parent'
, 'optionc': 'They disable tool execution'
, 'optiond': 'They permanently increase the context window'
, 'answer': 'b'
, 'info': 'Subagents get fresh context, and only their final response needs to be returned to the parent agent.'
},

{
'question': 'What does effort control?'
, 'optiona': 'The number of available tools'
, 'optionb': 'The amount of reasoning Claude applies'
, 'optionc': 'The maximum number of turns'
, 'optiond': 'The permission mode'
, 'answer': 'b'
, 'info': 'The effort setting controls how much reasoning Claude applies to a response.'
},

{
'question': 'Which of the following is an effort level supported by the Agent SDK?'
, 'optiona': 'low'
, 'optionb': 'medium'
, 'optionc': 'high'
, 'optiond': 'All'
, 'answer': 'd'
, 'info': 'The documentation supports effort levels including low, medium, high, xhigh, and max depending on model support.'
},

{
'question': 'What is the purpose of a session ID?'
, 'optiona': 'Identify and continue an agent session'
, 'optionb': 'Identify a tool'
, 'optionc': 'Identify a model parameter'
, 'optiond': 'Identify a permission mode'
, 'answer': 'a'
, 'info': 'The session ID identifies the agent session and can be used for session continuity.'
},

{
'question': 'What is session forking used for?'
, 'optiona': 'Deleting a session'
, 'optionb': 'Creating a branch from an existing session'
, 'optionc': 'Increasing the agent budget'
, 'optiond': 'Disabling tools'
, 'answer': 'b'
, 'info': 'Session forking allows an agent to branch from an existing session and explore another direction.'
},

{
'question': 'Which ResultMessage subtype indicates successful completion?'
, 'optiona': 'success'
, 'optionb': 'completed'
, 'optionc': 'finished'
, 'optiond': 'ok'
, 'answer': 'a'
, 'info': 'A ResultMessage with subtype success indicates that the task completed successfully.'
},

{
'question': 'Which ResultMessage subtype indicates that the maximum number of turns was reached?'
, 'optiona': 'error_budget'
, 'optionb': 'error_max_turns'
, 'optionc': 'error_turn_limit'
, 'optiond': 'max_turns'
, 'answer': 'b'
, 'info': 'error_max_turns indicates that the configured maximum tool-use turns was reached.'
},

{
'question': 'Which ResultMessage subtype indicates that the configured budget was exceeded?'
, 'optiona': 'error_max_budget_usd'
, 'optionb': 'error_budget'
, 'optionc': 'budget_exceeded'
, 'optiond': 'max_cost'
, 'answer': 'a'
, 'info': 'error_max_budget_usd indicates that the maximum configured USD budget was reached.'
},

{
'question': 'Which statement correctly describes the final successful agent response?'
, 'optiona': 'It is only a UserMessage'
, 'optionb': 'It is an AssistantMessage followed by a ResultMessage'
, 'optionc': 'It is only a SystemMessage'
, 'optiond': 'It contains only tool calls'
, 'answer': 'b'
, 'info': 'The final text-only AssistantMessage is followed by a ResultMessage containing final execution information.'
}

];

var title = "Claude Agent SDK - Agent Loop";