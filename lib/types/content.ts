import { Timestamp } from 'firebase/firestore';
export type Role='super-admin'|'admin'|'editor'|'author'|'user';
export type Status='draft'|'published'|'unpublished'|'archived';
export interface UserProfile{uid:string;email:string;username:string;displayName:string;photoURL?:string;role:Role;bio?:string;website?:string;socials?:Record<string,string>;followers:string[];following:string[];createdAt:Timestamp;updatedAt:Timestamp}
export interface ContentBase{id:string;title:string;slug:string;excerpt:string;coverImage?:string;content:string;toc:{id:string;text:string;level:number}[];categories:string[];tags:string[];authorId:string;authorName:string;status:Status;readingTime:number;views:number;likes:number;bookmarks:number;seo:{title:string;description:string;canonical?:string;image?:string};createdAt:Timestamp;updatedAt:Timestamp;publishedAt?:Timestamp}
export interface Article extends ContentBase{kind:'article';references:{label:string;url:string}[];footnotes:string[];internalLinks:string[];relatedArticleIds:string[]}
export interface Blog extends ContentBase{kind:'blog';featuredImage?:string;videoEmbeds:string[];codeLanguage?:string}
export interface Comment{id:string;contentId:string;contentType:'article'|'blog';authorId:string;body:string;parentId?:string;likes:string[];reports:number;createdAt:Timestamp;updatedAt:Timestamp}
