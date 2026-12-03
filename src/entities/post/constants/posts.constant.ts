import type { Post } from '../types/post.type';

import post1Img from "../assets/post1.png";
import post2Img from "../assets/post2.png";
import post3Img from "../assets/post3.jpg";
import post4Img from "../assets/post4.png";
import post5Img from "../assets/post5.png";
import post6Img from "../assets/post6.png";
import post7Img from "../assets/post7.png";
import post8Img from "../assets/post8.png";
import post9Img from "../assets/post9.png";

export const POSTS: Post[] = [
  {
    thumbnailSrc: post1Img.src,
    title: "[NestJs] DTO (with class-validator)",
    category: "server",
    description: "DTO(Data Transfer Object) DTO는 말 그대로 계층 간 데이터 교환을 위한 객체이다. 클라이언트가 보낸 요청 데이터가 Controller를 거쳐 Service로 들어올 떄, 이 데이터의 모양과 규격을 정의하는 역할을 한다. 보통 class-validator 패키지를 사용하여 정의한다.",
    url: "https://dog-foot.tistory.com/136",
  },
  {
    thumbnailSrc: post2Img.src,
    title: "[Network] TCP/IP",
    category: "network",
    description: "TCP/IP는 인터넷을 포함한 오늘날의 컴퓨터 네트워크에서 데이터가 성공적으로 오고 갈 수 있도록 규정된 표준 통신 규약(Protocol)이다. 4계층 모델 TCP/IP는 4계층으로 구성된다. 각 계층은 독립적인 역할을 수행하며, 데이터를 전송할 떄 아래 계층으로 캡슐화 된다",
    url: "https://dog-foot.tistory.com/127",
  },
  {
    thumbnailSrc: post3Img.src,
    title: "[NestJs] NestJs + Swagger",
    category: "server",
    description: `Swaager 개발자가 만든 백엔드 API가 어떻게 생겼는지 한눈에 볼 수 있도록 시각적인 웹 문서(API 명세서)를 자동으로 만들어주는 도구. Npm npm i @nestjs/swagger 기본 설정 main.ts 설정 import  from '@nestjs/core'; import  from '@nestjs/swagger'; import  from './app.module'; async function bootstrap()`,
    url: "https://dog-foot.tistory.com/132",
  },
  {
    thumbnailSrc: post4Img.src,
    title: "[Java] Interface",
    category: "language",
    description: `Interface 인터페이스(Interface)는 클래스가 반드시 구현해야 할 메서드의 목록을 정의하는 일종의 계약이다. 어떻게 구현할지는 관심 없고, 무엇을 할 수 있는지만 규정한다. --- ## 기본 문법과 구현 typescript public interface RemoteControl { // 1. 상수 (자동으로 public static final이 붙는다) int MAX_VOLUME = 10; int MIN_VOLUME = 0; // 2. 추상 메서드 (자동으로 public abstract이 붙는다) void turnOn(); void turnOff(); void setVolume(int volume); }  java public class Television implements RemoteControl { private int volume; @Override public void turnOn() { System.out.println("TV를 켭니다."); } @Override public void turnOff() { System.out.println("TV를 끕니다."); } @Override`,
    url: "https://dog-foot.tistory.com/129",
  },
  {
    thumbnailSrc: post5Img.src,
    title: "[ODM] mongoose",
    category: "ODM",
    description: "Mongoose Node.js 환경에서 mongoDB를 다루는 ODM 라이브러리 Npm Mongoose 핵심 엔진 npm install mongoose .env 파일 설정 // .env DATABASE_URL= mongodb+srv://<mongoDB atlas id>:<password>@cluster0.tavhtgr.mongodb.net/?ret",
    url: "https://dog-foot.tistory.com/99",
  },
    {
    thumbnailSrc: post6Img.src,
    title: "[React] Tiptap",
    category: "wyswyg",
    description: "WYSIWYG 에디터 라이브러리. Npm 에디터 핵심 엔진 npm install @tiptap/core 에디터 React 바인딩 npm install @tiptap/react 에디터 기본 Node(heading, paragraph, image..),Mark(bold, italic..) extension",
    url: "https://dog-foot.tistory.com/113",
  },
  {
    thumbnailSrc: post7Img.src,
    title: "[React] Tanstack Query",
    category: "fetching lib",
    description: 'Tanstack Query 서버 상태를 관리하기 위한 데이터 패칭 라이브러리 --- ### Npm shell npm install @tanstack/react-query  --- ### new QueryClient() 캐싱 데이터와 상호작용할 수 있게 해주는 객체를 제공하는 생성자 함수. javascript import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; const queryClient = new QueryClient(); const App = ({ Component, pageProps }) => { return ( <QueryClientProvider client={queryClient}> <Component {...pageProps} /> </QueryClientProvider> ); }; export default App;  image console.log(queryClient) ○ QueryClient() 생성자함수로 생성된 queryClient 객체는 쿼리 관리, 캐싱, 오류 처리, 인터셉터 등, 여러 기능을 제공하는 객체이다. ○ 생성한 queryClient 객체를 자식 컴포넌트에서 사용할 수 있게 queryClientProvider로 감싼 후, client prop에 생성한 queryClient 객체를 넘겨준다. ### queryClient Option',
    url: "https://dog-foot.tistory.com/66",
  },
  {
    thumbnailSrc: post8Img.src,
    title: "[Network] OAuth 2.0",
    category: "network",
    description: 'OAuth 2.0 OAuth 2.0(Open Authorization 2.0)은 인터넷 사용자들이 비밀번호를 노출하지 않고, 다른 웹사이트나 애플리케이션에 자신들의 데이터(프로필, 이메일 등)에 접근할 수 있는 권한을 부여하기 위한 글로벌 표준 인증·인가 프로토콜이다. OAuth 2.0의 4가지 역할 ### 1. 리소스 소유자(Resource Owner) OAuth 2.0 프로토콜을 사용하여 보호되는 리소스에 대한 액세스 권한을 부여하는 사용자(엔티티). 클라이언트를 인증(Authorize)하는 역할을 수행한다. 예를 들어 네이버 로그인에서 네이버 아이디를 소유하고 third-party 애플리케이션(클라이언트)에 네이버 아이디로 소셜 로그인 인증을 하는 사용자를 의미한다. ### 2. 클라이언트(Client) OAuth 2.0을 사용하여 리소스에 접근하려는 third-party 애플리케이션이나 서비스. ### 3. 권한 서버(Authorization Server) 권한 서버는 클라이언트가 리소스 소유자의 권한을 얻을 수 있도록 도와주는 서버다, 권한 서버는 사용자 인증, 인가 및 토큰 발급을 관리한다. ### 4. 리소스 서버(Resource Server) 리소스 서버는 보호되는 리소스를 호스팅하는 서버로, 액세스를 허용하거나 거부한다. 이 서버는 OAuth 2.0 토큰을 사용하여 클라이언트에게 리소스에 액세스할 권한을 부여하고 실제 데이터를 제공한다.',
    url: "https://dog-foot.tistory.com/137",
  },
  {
    thumbnailSrc: post9Img.src,
    title: "[Javescript] Set",
    category: "language",
    description: `Set 객체는 중복되지 않는 유일한 값들의 집합인 이터러블 객체이다. Set 객체는 배열과 유사하지만 다음과 같은 차이가 있다. 동일한 값을 중복하여 포함할 수 있다 : 배열(O), Set 객체(X) 요소 순서에 의미가 있다 : 배열(O), Set 객체(X) 인덱스로 요소에 접근할 수 있다 : 배열(O), Set 객체(X) ## 1. Set 객체의 생성 Set 객체는 Set 생성자 함수로 생성한다. Set 생성자 함수는 이터러블을 인수로 전달받아 Set 객체를 생성한다. 이때 이터러블의 중복된 값은 Set 객체에 저장되지 않는다. Set 생성자 함수에 인수를 전달하지 않으면 빈 Set 객체가 생성된다. javascript const setOne = new Set([1,2,3,3]); console.log(setOne); //{1,2,3} const setTwo = new Set(); console.log(setTwo); //{}  ## 2. 요소 개수 확인 Set 객체의 요소 개수를 확인할 때는 Set.prototype.size 프로퍼티를 사용한다. size 프로퍼티는 setter 함수 없이 getter 함수만 존재하는 접근자 프로퍼티다. 따라서 size 프로퍼티에 숫자를 할당하여 Set 객체의 요소 개수를 변경할 수 없다. javascript const set = new Set([1,2,3]); console.log(Object.getOwnPropertyDescriptor(Set.prototype,'size')); // {set : undefined, enumerable : false, configurable : true, get : f} set.size = 10; console.log(set.size) //3`,
    url: "https://dog-foot.tistory.com/8",
  },
];