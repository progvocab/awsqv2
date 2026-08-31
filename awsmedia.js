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
'question': 'Which of the following is NOT listed as a related service for AWS Elemental MediaLive on the referenced AWS documentation page?'
, 'optiona': 'Amazon CloudWatch'
, 'optionb': 'Amazon S3'
, 'optionc': 'AWS Lambda'
, 'optiond': 'AWS Systems Manager'
, 'answer': 'c'
, 'info': 'The referenced MediaLive documentation lists CloudWatch, IAM, MediaPackage, MediaConnect, MediaStore, Resource Groups, S3, Systems Manager, and VPC. AWS Lambda is not listed on this page.'
}

];
var title = "AWS Media Services";
