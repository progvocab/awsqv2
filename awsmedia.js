var req = [

{
'question': 'Which AWS service can be used to monitor MediaLive events and view metrics about MediaLive resources?'
, 'optiona': 'Amazon CloudWatch'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS Systems Manager'
, 'optiond': 'AWS Resource Groups'
, 'answer': 'a'
, 'info': 'Amazon CloudWatch can be used to track MediaLive events about the progress of running channels and to view metrics about MediaLive resources.'
},

{
'question': 'Which AWS service is used with MediaLive to control authentication and authorization?'
, 'optiona': 'AWS Elemental MediaPackage'
, 'optionb': 'AWS Identity and Access Management (IAM)'
, 'optionc': 'Amazon CloudWatch'
, 'optiond': 'Amazon S3'
, 'answer': 'b'
, 'info': 'IAM controls who can use AWS resources and what resources users can use and in which ways.'
},

{
'question': 'Which AWS service can package content that has been encoded by MediaLive?'
, 'optiona': 'AWS Elemental MediaConnect'
, 'optionb': 'AWS Elemental MediaStore'
, 'optionc': 'AWS Elemental MediaPackage'
, 'optiond': 'AWS Systems Manager'
, 'answer': 'c'
, 'info': 'AWS Elemental MediaPackage is a just-in-time video packaging and origination service that can package content encoded by MediaLive.'
},

{
'question': 'Which AWS service is a transport service for live video and can be used as a source for video to transcode?'
, 'optiona': 'AWS Elemental MediaConnect'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS Resource Groups'
, 'optiond': 'Amazon CloudWatch'
, 'answer': 'a'
, 'info': 'AWS Elemental MediaConnect is a transport service for live video and can be used as a source for video to transcode.'
},

{
'question': 'Which AWS service can MediaLive use to store assets and as a destination for MediaLive output?'
, 'optiona': 'AWS IAM'
, 'optionb': 'AWS Elemental MediaStore'
, 'optionc': 'Amazon CloudWatch'
, 'optiond': 'AWS VPC'
, 'answer': 'b'
, 'info': 'AWS Elemental MediaStore provides video origination and storage and can store assets retrieved by MediaLive and serve as a destination for MediaLive output.'
},

{
'question': 'Which AWS service includes a tagging editor that can assign metadata to MediaLive channels?'
, 'optiona': 'AWS Resource Groups'
, 'optionb': 'AWS Systems Manager'
, 'optionc': 'AWS Elemental MediaPackage'
, 'optiond': 'Amazon S3'
, 'answer': 'a'
, 'info': 'AWS Resource Groups includes Tag Editor, which can be used to assign metadata to MediaLive channels and other resources.'
},

{
'question': 'Which AWS service can MediaLive use to store assets that it retrieves and uses when transcoding?'
, 'optiona': 'Amazon S3'
, 'optionb': 'Amazon CloudWatch'
, 'optionc': 'AWS IAM'
, 'optiond': 'AWS VPC'
, 'answer': 'a'
, 'info': 'Amazon S3 can store assets that MediaLive retrieves and uses when transcoding, and it can also be a destination for MediaLive output.'
},

{
'question': 'Which AWS service can securely store passwords used by MediaLive instead of storing them as plaintext?'
, 'optiona': 'Amazon S3'
, 'optionb': 'AWS Systems Manager'
, 'optionc': 'AWS Resource Groups'
, 'optiond': 'AWS Elemental MediaStore'
, 'answer': 'b'
, 'info': 'AWS Systems Manager lets you store passwords securely in MediaLive rather than storing them as plaintext.'
},

{
'question': 'Which AWS service can be used as the location for an upstream system so source content transfer occurs within a private cloud?'
, 'optiona': 'Amazon CloudWatch'
, 'optionb': 'AWS Elemental MediaConnect'
, 'optionc': 'Amazon VPC'
, 'optiond': 'Amazon S3'
, 'answer': 'c'
, 'info': 'Amazon VPC can be used as the location for an upstream system so that transfer of source content is within a private cloud.'
},

{
'question': 'Which three systems are involved in a typical live streaming workflow that includes AWS Elemental MediaLive?'
, 'optiona': 'MediaLive channel, upstream systems, and downstream systems'
, 'optionb': 'S3, Lambda, and CloudFront'
, 'optionc': 'MediaPackage, DynamoDB, and IAM'
, 'optiond': 'CloudWatch, VPC, and MediaConnect'
, 'answer': 'a'
, 'info': 'A MediaLive workflow involves a MediaLive channel, one or more upstream systems providing source content, and one or more downstream systems receiving MediaLive output.'
},

{
'question': 'What is the primary function of a MediaLive channel?'
, 'optiona': 'Only store source video'
, 'optionb': 'Ingest and transcode source content'
, 'optionc': 'Distribute content to end users'
, 'optiond': 'Only package video into HLS'
, 'answer': 'b'
, 'info': 'A MediaLive channel ingests source content, transcodes it, and creates outputs for downstream systems.'
},

{
'question': 'What is the purpose of a MediaLive input?'
, 'optiona': 'To define how the upstream system and MediaLive channel connect'
, 'optionb': 'To define how users play the video'
, 'optionc': 'To store transcoded video'
, 'optiond': 'To distribute video through a CDN'
, 'answer': 'a'
, 'info': 'A MediaLive input contains information about how the upstream system and the MediaLive channel connect.'
},

{
'question': 'How can an upstream system provide content to a MediaLive input?'
, 'optiona': 'Only through push'
, 'optionb': 'Only through pull'
, 'optionc': 'Through either push or pull'
, 'optiond': 'Only through Amazon S3'
, 'answer': 'c'
, 'info': 'The connection between an input and the upstream system can be a push, where the upstream system pushes content, or a pull, where MediaLive pulls content.'
},

{
'question': 'If a MediaLive channel has several inputs attached, how many inputs does it ingest from at one time?'
, 'optiona': 'All inputs simultaneously'
, 'optionb': 'Two inputs simultaneously'
, 'optionc': 'One input at a time'
, 'optiond': 'No inputs until the schedule is deleted'
, 'answer': 'c'
, 'info': 'A channel can have several inputs attached, but it only ingests source content from one input at a time. The schedule can be used to switch between inputs.'
},

{
'question': 'What does a MediaLive channel do with the source content it ingests?'
, 'optiona': 'Only forwards it unchanged'
, 'optionb': 'Decodes, encodes, and packages it into output groups'
, 'optionc': 'Stores it permanently in S3'
, 'optiond': 'Sends it directly to CloudFront without processing'
, 'answer': 'b'
, 'info': 'The channel ingests source content, transcodes it by decoding and encoding it, and packages it into output groups.'
},

{
'question': 'What does a MediaLive channel contain for handling different downstream requirements?'
, 'optiona': 'One or more output groups'
, 'optionb': 'Only one output'
, 'optionc': 'Only one input group'
, 'optiond': 'One CDN'
, 'answer': 'a'
, 'info': 'A MediaLive channel contains one or more output groups. Different output group types handle the requirements of different downstream systems.'
},

{
'question': 'What does an output group consist of?'
, 'optiona': 'One or more outputs'
, 'optionb': 'Only video encodes'
, 'optionc': 'One or more MediaLive inputs'
, 'optiond': 'One or more downstream CDNs'
, 'answer': 'a'
, 'info': 'An output group consists of one or more outputs.'
},

{
'question': 'What is an encode in AWS Elemental MediaLive?'
, 'optiona': 'A complete output group'
, 'optionb': 'One video stream, one audio stream, or one captions track'
, 'optionc': 'A MediaLive input'
, 'optiond': 'A downstream system'
, 'answer': 'b'
, 'info': 'Each encode represents one video stream, one audio stream, or one captions track.'
},

{
'question': 'A MediaLive channel can contain an HLS output group and an RTMP output group. What can an HLS output group contain?'
, 'optiona': 'Only one output'
, 'optionb': 'Multiple outputs with different video resolutions'
, 'optionc': 'Only audio outputs'
, 'optiond': 'Only captions outputs'
, 'answer': 'b'
, 'info': 'The AWS example shows an HLS output group containing two outputs: one high-resolution video with audio and captions, and another low-resolution video with audio but no captions.'
},

{
'question': 'How many processing pipelines can MediaLive use for processing?'
, 'optiona': 'Exactly one'
, 'optionb': 'Exactly two'
, 'optionc': 'One or two'
, 'optiond': 'Three or more'
, 'answer': 'c'
, 'info': 'MediaLive processing occurs within one or two pipelines.'
},

{
'question': 'What is the main benefit of configuring a MediaLive channel with two pipelines?'
, 'optiona': 'Lower storage cost'
, 'optionb': 'Higher video resolution'
, 'optionc': 'Resiliency within MediaLive'
, 'optiond': 'Automatic CDN distribution'
, 'answer': 'c'
, 'info': 'With two pipelines, both pipelines work independently while performing identical processing, providing resiliency within MediaLive.'
},

{
'question': 'When using two MediaLive pipelines, what must the upstream system provide?'
, 'optiona': 'One source'
, 'optionb': 'Two sources'
, 'optionc': 'Three sources'
, 'optiond': 'No source'
, 'answer': 'b'
, 'info': 'When two pipelines are used, the upstream system must be configured to provide two sources.'
},

{
'question': 'When using two MediaLive pipelines, what must the downstream system be able to receive?'
, 'optiona': 'One output'
, 'optionb': 'Two outputs'
, 'optionc': 'Three outputs'
, 'optiond': 'No outputs'
, 'answer': 'b'
, 'info': 'With two pipelines, the downstream system must be configured to receive two outputs.'
},

{
'question': 'How many schedules are associated with each MediaLive channel?'
, 'optiona': 'One'
, 'optionb': 'Two'
, 'optionc': 'One per input'
, 'optiond': 'One per output group'
, 'answer': 'a'
, 'info': 'Each MediaLive channel has one schedule associated with it.'
},

{
'question': 'Which of the following is an example of a MediaLive schedule action?'
, 'optiona': 'Create an S3 bucket'
, 'optionb': 'Switch input'
, 'optionc': 'Create a CloudFront distribution'
, 'optiond': 'Create an IAM user'
, 'answer': 'b'
, 'info': 'MediaLive schedules can contain actions such as switching to a different input.'
},

{
'question': 'Which MediaLive schedule action can overlay an image onto the video?'
, 'optiona': 'Switch input'
, 'optionb': 'Insert image overlay'
, 'optionc': 'Create output group'
, 'optiond': 'Change pipeline'
, 'answer': 'b'
, 'info': 'Insert image overlay is a MediaLive schedule action that overlays a specified image onto the video.'
},

{
'question': 'When can actions be added to a MediaLive channel schedule?'
, 'optiona': 'Only before the channel starts'
, 'optionb': 'Only after the channel starts'
, 'optionc': 'Both when the channel is running and when it is not running'
, 'optiond': 'Only when the channel is stopped permanently'
, 'answer': 'c'
, 'info': 'Schedule actions can be added when the channel is not running or while it is running.'
},

{
'question': 'What happens when a scheduled MediaLive action reaches its specified time?'
, 'optiona': 'MediaLive ignores the action'
, 'optionb': 'MediaLive sends the action to the channel and the channel performs it'
, 'optionc': 'The channel automatically stops'
, 'optiond': 'The input is permanently deleted'
, 'answer': 'b'
, 'info': 'MediaLive sends the scheduled action to the channel at the specified time, and the channel performs the action.'
},

{
'question': 'Which component is an example of a downstream CDN in a typical MediaLive workflow?'
, 'optiona': 'Amazon CloudFront'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS IAM'
, 'optiond': 'AWS Systems Manager'
, 'answer': 'a'
, 'info': 'The AWS documentation identifies Amazon CloudFront as an example of a CDN downstream of the origin service or packager.'
},



{
'question': 'What is the primary purpose of the Live Streaming on AWS solution?'
, 'optiona': 'To build highly available live video streaming using AWS Media Services and Amazon CloudFront'
, 'optionb': 'To store recorded videos in Amazon S3'
, 'optionc': 'To build a video conferencing application'
, 'optiond': 'To replace Amazon CloudFront with MediaLive'
, 'answer': 'a'
, 'info': 'The Live Streaming on AWS solution helps build highly available, resilient, and secure live video streaming using AWS Media Services and Amazon CloudFront.'
},

{
'question': 'Which AWS services are automatically configured to encode and package content for adaptive bitrate streaming?'
, 'optiona': 'Amazon S3 and CloudFront'
, 'optionb': 'AWS Elemental MediaLive and AWS Elemental MediaPackage'
, 'optionc': 'AWS Lambda and DynamoDB'
, 'optiond': 'MediaConnect and Secrets Manager'
, 'answer': 'b'
, 'info': 'MediaLive encodes the content and MediaPackage packages it for delivery in supported streaming formats.'
},

{
'question': 'Which streaming formats are supported by the Live Streaming on AWS solution?'
, 'optiona': 'Only HLS'
, 'optionb': 'HLS, DASH, and CMAF'
, 'optionc': 'Only DASH and RTMP'
, 'optiond': 'RTMP, RTP, and MPEG-TS only'
, 'answer': 'b'
, 'info': 'The solution supports HLS, DASH, and CMAF for adaptive bitrate streaming and playback across multiple devices.'
},

{
'question': 'What is the role of Amazon CloudFront in the Live Streaming on AWS solution?'
, 'optiona': 'It transcodes the source video'
, 'optionb': 'It packages video into HLS'
, 'optionc': 'It provides global content delivery for the live stream'
, 'optiond': 'It stores the MediaLive configuration'
, 'answer': 'c'
, 'info': 'CloudFront provides an elastic, highly available global CDN for delivering the live video stream to viewers.'
},

{
'question': 'How many input feeds does the default MediaLive architecture ingest for redundancy?'
, 'optiona': 'One'
, 'optionb': 'Two'
, 'optionc': 'Three'
, 'optiond': 'Four'
, 'answer': 'b'
, 'info': 'The architecture uses two input feeds so that MediaLive can provide redundancy for the live stream.'
},

{
'question': 'What does AWS Elemental MediaLive produce from the two input feeds in the reference architecture?'
, 'optiona': 'Two ABR HLS streams'
, 'optionb': 'Three DASH streams'
, 'optionc': 'One CMAF stream'
, 'optiond': 'One RTMP stream'
, 'answer': 'a'
, 'info': 'MediaLive ingests two input feeds and transcodes the content into two adaptive bitrate HLS streams.'
},

{
'question': 'Why are two input feeds used in the MediaLive architecture?'
, 'optiona': 'To increase storage capacity'
, 'optionb': 'To provide MediaLive redundancy'
, 'optionc': 'To support two different CDNs'
, 'optiond': 'To reduce encoding quality'
, 'answer': 'b'
, 'info': 'Two feeds are ingested to provide redundancy for MediaLive.'
},

{
'question': 'What is the role of AWS Elemental MediaPackage in the architecture?'
, 'optiona': 'It delivers video directly to viewers'
, 'optionb': 'It ingests MediaLive ABR output and packages it into streaming formats'
, 'optionc': 'It stores the source video'
, 'optiond': 'It manages IAM permissions'
, 'answer': 'b'
, 'info': 'MediaPackage ingests the ABR output from MediaLive and packages it into HLS, DASH, and CMAF.'
},

{
'question': 'How many MediaPackage custom endpoints are used in the default architecture?'
, 'optiona': 'One'
, 'optionb': 'Two'
, 'optionc': 'Three'
, 'optiond': 'Four'
, 'answer': 'c'
, 'info': 'MediaPackage delivers the packaged HLS, DASH, and CMAF formats through three custom endpoints.'
},

{
'question': 'What is the role of MediaPackage in relation to CloudFront?'
, 'optiona': 'MediaPackage acts as the origin for CloudFront'
, 'optionb': 'MediaPackage acts as the CDN'
, 'optionc': 'MediaPackage replaces CloudFront'
, 'optiond': 'MediaPackage stores CloudFront logs'
, 'answer': 'a'
, 'info': 'The CloudFront distribution is configured to use the MediaPackage custom endpoints as its origin.'
},

{
'question': 'How does CloudFront authenticate requests to MediaPackage in this solution?'
, 'optiona': 'Using an IAM username'
, 'optionb': 'Using a CDN Identifier custom HTTP header'
, 'optionc': 'Using an S3 access key'
, 'optiond': 'Using a MediaLive channel ID'
, 'answer': 'b'
, 'info': 'CloudFront includes a CDN Identifier custom HTTP header, which MediaPackage uses to authorize playback requests.'
},

{
'question': 'Where is the CDN Identifier securely stored?'
, 'optiona': 'Amazon S3'
, 'optionb': 'Amazon DynamoDB'
, 'optionc': 'AWS Secrets Manager'
, 'optiond': 'AWS Systems Manager Parameter Store'
, 'answer': 'c'
, 'info': 'The CDN Identifier is created during CloudFormation deployment and securely stored in AWS Secrets Manager.'
},

{
'question': 'What is the primary role of Amazon CloudFront after MediaPackage packages the live stream?'
, 'optiona': 'Transcode the stream'
, 'optionb': 'Deliver the live stream to viewers'
, 'optionc': 'Create ABR profiles'
, 'optiond': 'Generate MediaLive inputs'
, 'answer': 'b'
, 'info': 'CloudFront delivers the live stream to viewers with low latency and high transfer speeds.'
},

{
'question': 'Where is the demo HTML preview player hosted?'
, 'optiona': 'Amazon EC2'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS Lambda'
, 'optiond': 'Amazon MediaPackage'
, 'answer': 'b'
, 'info': 'The demo HTML preview player is a static website hosted in an Amazon S3 bucket.'
},

{
'question': 'What service is used to restrict access to the demo website bucket contents?'
, 'optiona': 'Amazon CloudFront'
, 'optionb': 'MediaLive'
, 'optionc': 'MediaConnect'
, 'optiond': 'IAM only'
, 'answer': 'a'
, 'info': 'Amazon CloudFront is used to restrict access to the solution website bucket contents.'
},

{
'question': 'Which input protocols can the solution be configured to ingest?'
, 'optiona': 'Only HLS and RTMP'
, 'optionb': 'RTP, RTMP, HLS, and AWS Elemental MediaConnect'
, 'optionc': 'Only RTP'
, 'optiond': 'Only MediaConnect'
, 'answer': 'b'
, 'info': 'The solution can ingest RTP, RTMP, HLS, or AWS Elemental MediaConnect flows.'
},

{
'question': 'What does URL_PULL provide in the Live Streaming on AWS solution?'
, 'optiona': 'The ability to ingest an HLS stream over HTTP or HTTPS'
, 'optionb': 'The ability to push RTMP into CloudFront'
, 'optionc': 'The ability to store HLS in S3'
, 'optiond': 'The ability to package DASH content'
, 'answer': 'a'
, 'info': 'URL_PULL allows the solution to ingest an HLS stream over HTTP or HTTPS.'
},

{
'question': 'Which parameter identifies the HLS stream when using URL_PULL?'
, 'optiona': 'Primary Source URL'
, 'optionb': 'MediaPackage Endpoint'
, 'optionc': 'CloudFront Origin ID'
, 'optiond': 'CDN Identifier'
, 'answer': 'a'
, 'info': 'The Primary Source URL specifies the HTTP or HTTPS link to the HLS stream manifest file.'
},

{
'question': 'When is a Primary Source Username required for a URL_PULL HLS input?'
, 'optiona': 'Always'
, 'optionb': 'Only when basic authentication is configured on the source HLS stream'
, 'optionc': 'Only when CloudFront is enabled'
, 'optiond': 'Only when MediaConnect is used'
, 'answer': 'b'
, 'info': 'The Primary Source Username is required only if basic authentication is configured on the source HLS stream.'
},

{
'question': 'What does RTMP_PULL allow the solution to do?'
, 'optiona': 'Ingest an RTMP stream'
, 'optionb': 'Package an RTMP stream'
, 'optionc': 'Deliver RTMP through CloudFront'
, 'optiond': 'Store RTMP in Secrets Manager'
, 'answer': 'a'
, 'info': 'RTMP_PULL provides the option to ingest an RTMP stream.'
},

{
'question': 'What is required for RTMP_PULL input configuration?'
, 'optiona': 'Primary and secondary source URLs'
, 'optionb': 'Only a CloudFront distribution'
, 'optionc': 'Only an S3 bucket'
, 'optiond': 'Only a MediaPackage endpoint'
, 'answer': 'a'
, 'info': 'RTMP_PULL configuration includes primary and secondary source URLs, along with optional credentials when basic authentication is used.'
},

{
'question': 'What do RTMP_PUSH and RTP_PUSH provide?'
, 'optiona': 'The ability to push a transport stream to MediaLive'
, 'optionb': 'The ability to pull HLS from MediaPackage'
, 'optionc': 'The ability to deliver video through CloudFront'
, 'optiond': 'The ability to package video using S3'
, 'answer': 'a'
, 'info': 'RTMP_PUSH and RTP_PUSH allow a transport stream to be pushed to AWS Elemental MediaLive.'
},

{
'question': 'What is required to configure security for an RTMP_PUSH or RTP_PUSH input?'
, 'optiona': 'A valid CIDR block'
, 'optionb': 'A CloudFront signed URL'
, 'optionc': 'A MediaPackage endpoint'
, 'optiond': 'An S3 bucket policy'
, 'answer': 'a'
, 'info': 'The configuration requires an Input Security Group CIDR Block used to restrict access to the MediaLive input.'
},

{
'question': 'What does a MEDIACONNECT input allow the solution to ingest?'
, 'optiona': 'A stream from AWS Elemental MediaConnect'
, 'optionb': 'A stream from Amazon S3'
, 'optionc': 'A stream from CloudFront'
, 'optiond': 'A stream from Secrets Manager'
, 'answer': 'a'
, 'info': 'MEDIACONNECT allows the solution to ingest a stream from AWS Elemental MediaConnect.'
},

{
'question': 'In the MEDIACONNECT configuration, what is required for the primary and secondary flows?'
, 'optiona': 'They must be in the same Availability Zone'
, 'optionb': 'They must be in different Availability Zones'
, 'optionc': 'They must use the same ARN'
, 'optiond': 'Only the primary flow is required'
, 'answer': 'b'
, 'info': 'The primary and secondary MediaConnect flows must be configured in different Availability Zones for redundancy.'
},

{
'question': 'Which AWS service stores the CDN Identifier used by the solution?'
, 'optiona': 'Amazon S3'
, 'optionb': 'AWS Secrets Manager'
, 'optionc': 'Amazon CloudFront'
, 'optiond': 'AWS Systems Manager'
, 'answer': 'b'
, 'info': 'AWS Secrets Manager securely stores the CDN Identifier used for MediaPackage authorization.'
},

{
'question': 'What is the role of AWS Systems Manager in this solution?'
, 'optiona': 'Video transcoding'
, 'optionb': 'Application-level resource monitoring and visualization of resource operations and cost data'
, 'optionc': 'Video packaging'
, 'optiond': 'Global video delivery'
, 'answer': 'b'
, 'info': 'AWS Systems Manager provides application-level resource monitoring and visualization of resource operations and cost data.'
},

{
'question': 'Which AWS service is the core transcoding component of the solution?'
, 'optiona': 'Amazon CloudFront'
, 'optionb': 'AWS Elemental MediaPackage'
, 'optionc': 'AWS Elemental MediaLive'
, 'optiond': 'Amazon S3'
, 'answer': 'c'
, 'info': 'MediaLive is the core service responsible for ingesting the input feeds and transcoding them into ABR outputs.'
},

{
'question': 'Which AWS service is the core packaging component of the solution?'
, 'optiona': 'AWS Elemental MediaPackage'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS Secrets Manager'
, 'optiond': 'AWS Systems Manager'
, 'answer': 'a'
, 'info': 'MediaPackage is responsible for ingesting MediaLive ABR output and packaging it into HLS, DASH, and CMAF.'
},

{
'question': 'Which AWS service is the core content delivery component?'
, 'optiona': 'AWS Elemental MediaLive'
, 'optionb': 'AWS Elemental MediaPackage'
, 'optionc': 'Amazon CloudFront'
, 'optiond': 'Amazon S3'
, 'answer': 'c'
, 'info': 'CloudFront provides the global CDN functionality and delivers the live stream to viewers.'
},

{
'question': 'Which AWS service is classified as a supporting service for resource monitoring in this solution?'
, 'optiona': 'AWS Systems Manager'
, 'optionb': 'Amazon CloudFront'
, 'optionc': 'MediaLive'
, 'optiond': 'MediaPackage'
, 'answer': 'a'
, 'info': 'AWS Systems Manager is identified as a supporting service and provides application-level resource monitoring and visualization.'
},

{
'question': 'Which AWS service is used to store the demo HTML preview player?'
, 'optiona': 'Amazon S3'
, 'optionb': 'AWS Secrets Manager'
, 'optionc': 'MediaPackage'
, 'optiond': 'MediaLive'
, 'answer': 'a'
, 'info': 'Amazon S3 stores the static HTML preview player used for testing the solution.'
},

{
'question': 'Which AWS service provides high-quality transport for live video and can be used as an input to the solution?'
, 'optiona': 'AWS Elemental MediaConnect'
, 'optionb': 'Amazon S3'
, 'optionc': 'Amazon CloudFront'
, 'optiond': 'AWS Secrets Manager'
, 'answer': 'a'
, 'info': 'The solution supports MediaConnect inputs, and MediaConnect provides high-quality transport for live video.'
},

{
'question': 'Which DRM technologies are supported by the solution for content protection?'
, 'optiona': 'FairPlay, Widevine, and PlayReady'
, 'optionb': 'Kerberos, OAuth, and SAML'
, 'optionc': 'TLS, SSH, and IPsec'
, 'optiond': 'HLS, DASH, and CMAF'
, 'answer': 'a'
, 'info': 'The solution supports standards-based content protection using Apple FairPlay, Widevine, and Microsoft PlayReady with AES-128 encryption.'
},

{
'question': 'What is the purpose of adaptive bitrate (ABR) streaming?'
, 'optiona': 'To encrypt the video'
, 'optionb': 'To adjust video quality based on network conditions'
, 'optionc': 'To store video permanently'
, 'optiond': 'To authenticate CloudFront requests'
, 'answer': 'b'
, 'info': 'ABR adjusts video quality based on network conditions to improve streaming over HTTP networks.'
},

{
'question': 'Which component acts as the origin server that prepares content for different playback devices?'
, 'optiona': 'Amazon CloudFront'
, 'optionb': 'AWS Elemental MediaLive'
, 'optionc': 'AWS Elemental MediaPackage'
, 'optiond': 'Amazon S3'
, 'answer': 'c'
, 'info': 'MediaPackage acts as an origin server that prepares packaged content for phones, tablets, smart TVs, and other devices.'
},

{
'question': 'Which service provides the global CDN layer between MediaPackage and viewers?'
, 'optiona': 'AWS Elemental MediaLive'
, 'optionb': 'AWS Elemental MediaPackage'
, 'optionc': 'Amazon CloudFront'
, 'optiond': 'AWS Systems Manager'
, 'answer': 'c'
, 'info': 'CloudFront provides the global CDN layer and delivers the packaged stream to viewers.'
},

{
'question': 'What is the purpose of the two MediaLive pipelines/streams in the solution architecture?'
, 'optiona': 'To provide input redundancy'
, 'optionb': 'To reduce the number of viewers'
, 'optionc': 'To eliminate MediaPackage'
, 'optiond': 'To store two copies in S3'
, 'answer': 'a'
, 'info': 'The architecture uses primary and secondary live streams through MediaLive and MediaPackage to provide redundancy for critical live events.'
},

{
'question': 'Which service is used as the infrastructure deployment mechanism for the solution?'
, 'optiona': 'AWS CloudFormation'
, 'optionb': 'Amazon DynamoDB'
, 'optionc': 'Amazon Kinesis'
, 'optiond': 'AWS Lambda'
, 'answer': 'a'
, 'info': 'The solution provides an AWS CloudFormation template that launches and configures the required AWS resources.'
},

{
'question': 'What technology are the CloudFormation resources in the solution created from?'
, 'optiona': 'AWS CDK constructs'
, 'optionb': 'Terraform modules'
, 'optionc': 'Docker containers'
, 'optiond': 'Kubernetes manifests'
, 'answer': 'a'
, 'info': 'The architecture documentation states that the CloudFormation resources are created from AWS Cloud Development Kit constructs.'
},

{
'question': 'Which Well-Architected principle is supported by using primary and secondary live streams throughout MediaLive and MediaPackage?'
, 'optiona': 'Reliability'
, 'optionb': 'Cost optimization'
, 'optionc': 'Sustainability'
, 'optiond': 'Operational excellence'
, 'answer': 'a'
, 'info': 'Primary and secondary live streams provide redundancy, which supports the reliability pillar.'
},

{
'question': 'Which service is used to track assets and provide logs for observability in the solution?'
, 'optiona': 'AWS CloudTrail'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS Secrets Manager'
, 'optiond': 'AWS MediaPackage'
, 'answer': 'a'
, 'info': 'The solution tracks assets through AWS CloudTrail, while MediaLive, MediaPackage, and CloudFront logs provide additional observability.'
},

{
'question': 'What happens if MediaConnect is used as an input to this solution?'
, 'optiona': 'The solution must be deployed in the same Region as the MediaConnect flows'
, 'optionb': 'The solution must be deployed globally'
, 'optionc': 'MediaConnect must be replaced by S3'
, 'optiond': 'CloudFront must be disabled'
, 'answer': 'a'
, 'info': 'If MediaConnect is used as an input, the solution must be deployed in the same AWS Region as the MediaConnect flows.'
},

{
'question': 'Which factors influence the cost of running the Live Streaming on AWS solution?'
, 'optiona': 'Only the number of S3 objects'
, 'optionb': 'Encoded profile, live stream bitrate, and number of viewers'
, 'optionc': 'Only the number of IAM users'
, 'optiond': 'Only the number of CloudFormation stacks'
, 'answer': 'b'
, 'info': 'The cost varies based on factors such as the selected encoding profile, live stream bitrate, and number of viewers.'
},

{
'question': 'Why can the solution be deleted after a live event?'
, 'optiona': 'To reduce the infrastructure costs when the event is no longer running'
, 'optionb': 'Because MediaLive cannot run continuously'
, 'optionc': 'Because CloudFront automatically deletes itself'
, 'optiond': 'Because MediaPackage only supports one event'
, 'answer': 'a'
, 'info': 'The solution can be run only during a live event and its CloudFormation stack can be deleted afterward so you pay only for infrastructure used.'
},

{
'question': 'Which formats are delivered by the MediaPackage endpoints in the default architecture?'
, 'optiona': 'HLS, DASH, and CMAF'
, 'optionb': 'RTMP, RTP, and MPEG-TS'
, 'optionc': 'MP4, AVI, and MOV'
, 'optiond': 'WebRTC, RTSP, and FTP'
, 'answer': 'a'
, 'info': 'MediaPackage packages the MediaLive ABR output into HLS, DASH, and CMAF and delivers them through custom endpoints.'
},

{
'question': 'What is the overall data flow in the default Live Streaming on AWS architecture?'
, 'optiona': 'CloudFront → MediaPackage → MediaLive → S3'
, 'optionb': 'Input feeds → MediaLive → MediaPackage → CloudFront → Viewers'
, 'optionc': 'S3 → CloudFront → MediaLive → MediaPackage'
, 'optiond': 'MediaPackage → MediaLive → CloudFront → Input feeds'
, 'answer': 'b'
, 'info': 'The primary workflow is input feeds into MediaLive for transcoding, MediaPackage for packaging, CloudFront for global delivery, and finally viewers.'
}
 
 

];
var title = "AWS Media Services";
