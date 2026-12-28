// Tạo tự động bởi tools/import-puzzles.js từ kho câu đố mở của Lichess (CC0): https://database.lichess.org/#puzzles
// Mỗi dòng: mã | thế cờ | các nước UCI, nước đầu là của đối phương | điểm | chủ đề (mỗi chữ cái là một vị trí trong KEYS).
export const KEYS = ["mate1","mate2","mate3","backrank","smothered","hanging","fork","pin","skewer","discovered","removal","trapped","sacrifice","promotion","deflection","attraction","clearance","intermezzo","interference","xray","quiet","defense","zugzwang","f7","kingside","pawnend","rookend","minorend","queenend"];
export const CODES = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const PUZZLES = `1dRPB|4r1k1/p3Q1pp/4P3/5p2/3p4/P7/1q3PPP/2R1R1K1 b - -|e8e7 c1c8 e7e8 c8e8|400|bC
1M63I|6k1/6p1/4R3/3p3p/P2Pp1p1/4P1P1/4q2P/2Q2r1K w - -|c1f1 e2f1|400|af
1BFDR|3r3k/1R4pp/1pr1p3/p3P3/6P1/5p1K/P4P1P/8 b - -|d8d2 b7b8 c6c8 b8c8 d2d8 c8d8|400|cdA
0DmcV|1k1r4/ppp1b1pp/8/n7/5Q2/4BN2/P4PPP/2q3K1 w - -|e3c1 d8d1 f3e1 d1e1|400|bd
1kz6I|6k1/5ppp/1R3b2/2Bb4/1P6/6PK/5P1P/3r4 b - -|d1b1 b6b8 f6d8 b8d8|400|bd
17CLN|2Q3k1/5ppp/4bq2/8/8/7P/PP3PP1/4RBK1 b - -|e6c8 e1e8|400|ad
1i0kV|r2q1r1k/2p3pp/1p1p4/pP1Pp3/P1P2R2/3Q3P/2BR1PP1/6K1 b - -|f8f4 d3h7|400|ay
1glYF|3bQ2k/p4rpp/8/4Pp2/2P2P2/8/4qPPP/R5K1 b - -|f7f8 e8f8|400|af
0Z5vT|2rq1rk1/1p1bbppp/4p3/4P3/1pPP2P1/3Q1N2/5P1P/RB3R1K b - -|d7c6 d3h7|400|ay
088yl|1rk1q3/1p1n3p/p2Prnp1/2p5/P4B2/1Q3B1P/1P3PP1/R4RK1 w - -|f1e1 e6e1 a1e1 e8e1|400|y
1Wq1N|2k1r2r/pppn1ppp/3p4/8/8/2PP4/PP3PPP/R1B1R1K1 w - -|d3d4 e8e1|400|adf
06FnM|R2r2k1/5ppp/4r3/8/1P3P2/5KP1/3p1P1P/8 b - -|d8b8 a8b8 e6e8 b8e8|400|bdfA
1js8a|2k2r2/ppp2R2/3p1N2/6R1/8/5K2/Pr4P1/8 b - -|f8f7 g5g8 f7f8 g8f8|400|b
0IyEM|3kr3/1pp2p1R/p4qp1/3P2P1/1n6/P1N2P2/1PP5/1K6 w - -|g5f6 e8e1 c3d1 e1d1|400|b
1I20Z|2r3k1/qB3ppp/4p3/8/8/6P1/P2Q1P1P/3R2K1 b - -|a7b7 d2d8 c8d8 d1d8|401|bdm
1KCjk|3r2k1/1b3ppp/p3pn2/1pb5/8/1P2PN2/PB2NPPP/2R3K1 w - -|c1c5 d8d1 f3e1 d1e1|401|by
0tnKj|2Q4k/1p4pp/3r4/p7/P4P2/6P1/1q5P/3R2K1 b - -|d6d8 d1d8|402|adf
15Fdq|1k4r1/ppp1n3/7r/3P4/5p2/8/PBP1RKP1/4R3 b - -|e7d5 e2e8 g8e8 e1e8|403|bd
0zk4D|r1b1k1nr/ppP1pp1p/6p1/1q6/8/2P2N2/P4PPP/R1BQK2R b KQkq -|b5c6 d1d8|403|a
1iOyA|r2q1rk1/1b3ppp/2p1pn2/p2N4/3P4/3Q1N2/PPB2PPP/3R1RK1 b - -|f6d5 d3h7|403|ay
1eJsQ|r1bq1rk1/ppp2pb1/4pN1p/2n3NP/3P2P1/3Q4/PPP2P2/2KR1B1R b - -|d8f6 d3h7|403|a
0Fb5d|1Q2kb1r/p1prpppp/6b1/4q3/6P1/2N4P/PPn3K1/R1BR4 b k -|d7d8 d1d8|404|a
1JVnc|5k2/5p1p/5p2/5N1b/8/3r2P1/6PP/2R3K1 b - -|h5g6 c1c8 d3d8 c8d8|405|b
1LS5d|1brR2k1/5ppp/1Q3p2/8/2P2qP1/5b1P/PP6/2R2BK1 b - -|c8d8 b6d8|406|ad
1C1oS|r4rk1/p1p1b1p1/2p1p2p/3pP3/8/2NQ4/PPP1R1PP/R4q1K w - -|a1f1 f8f1|406|ad
1TZMS|3Qr1k1/p1p2ppp/1p6/4P3/P4P2/1qP3P1/1P4BP/3R3K b - -|e8d8 d1d8|406|ad
1WnJK|8/pp3pk1/2p3r1/2P1R3/6r1/8/P3RPB1/5K2 w - -|g2f3 g4g1|407|a
1Sx8Z|7r/1n2k1b1/Q3p2p/1N3p2/3Nq3/8/5PPP/5RK1 w - -|f1e1 e4e1|407|af
08CSo|6k1/p7/1pp1r3/6P1/2n1BP2/2P5/P1P4R/2K5 w - -|e4d3 e6e1|408|a
1FgNr|3r4/p4pkp/1pn3p1/2p5/P1P5/6Q1/3r1PPP/1q3RK1 w - -|f1b1 d2d1 b1d1 d8d1|409|bd
1Ffke|4r1k1/6pp/p4q2/1p1p1R2/1P5P/2P1r3/P4QP1/5R1K b - -|f6e6 f5f8 e8f8 f2f8|409|b
1ZzIu|5r1k/1Q2n1pp/5q2/4p3/2B1p3/2PR1P1P/5P2/1N3K2 w - -|f3e4 f6f2|410|a
0rk05|5k1r/1p2r3/p4p2/8/P1B3RP/1PP2K2/5P2/8 b - -|h8h6 g4g8|411|a
00QOp|4r3/pp2rkp1/2p5/P2p2pP/R4bP1/2NQ4/1PP2P2/3Kq2R w - -|h1e1 e7e1|411|a
1QYF8|6k1/p4pp1/1b5p/8/4n3/PB6/1PPr2PP/4R2K w - -|e1e4 d2d1 e4e1 d1e1|413|bd
11eDp|rn2r1k1/pp2q1b1/6Q1/3p4/3p4/8/PPP1NP2/R1B1K2R w KQ -|h1h7 e7e2|415|a
0DSKt|rn2r1k1/ppp2ppp/8/4R1B1/8/2N5/PPP2PPP/3R1K2 b - -|e8e5 d1d8 e5e8 d8e8|415|bd
1ICb7|1n2k2r/rb2qpp1/2p1p2p/1p6/3P4/P2QPN2/5PPP/RB3RK1 b k -|e8g8 d3h7|416|a
1XoNJ|2r2rk1/2p2pqp/np1p2p1/pN1P4/P4P2/5NP1/2P1Q2P/4RK2 b - -|f8e8 e2e8 c8e8 e1e8 g7f8 e8f8|417|y
0QSZn|4B3/2p3pp/p3q3/2k2p2/1R1R1b2/2P4P/P4PP1/6K1 w - -|e8a4 e6e1|418|a
0L7ju|1r4k1/2R2p1p/2p2Pp1/p7/3p4/3P3P/P1P3PK/8 b - -|b8b6 c7c8|418|aA
1hKyt|1r5k/6pp/6p1/8/1Q6/2p1P2P/5PP1/R5K1 b - -|b8b4 a1a8 b4b8 a8b8|418|bdA
1G5xd|1k3b1r/ppB1q1pp/5p2/1N3Q2/2p5/2P5/PP3PPP/3rn1K1 b - -|b8a8 f5c8|419|a
1Wb7S|8/8/2p5/4p1pk/r3P3/p4K2/R7/8 b - -|h5h4 a2h2|419|aA
1bmWy|2r3k1/3ppp1p/p5p1/8/1p1Nn2P/1P6/PN2R1B1/K1q1R3 w - -|e1c1 c8c1|419|ad
08FDm|4r1k1/2p2ppp/3pq3/1Q6/2r5/2P5/P4PPP/R4RK1 w - -|f1e1 e6e1 a1e1 e8e1|422|bd
1iJ9u|6k1/1p1r1ppp/p7/5r2/PP3B2/4b3/2Rp2PP/3R3K b - -|e3f4 c2c8 d7d8 c8d8|423|bd
01ivK|1nkr1b1r/pppb4/4p1p1/PP3p1q/2PP2p1/6P1/5PBP/RNBQ1RK1 w - -|c1f4 h5h2|423|ay
1IWa0|3r4/1p3k1p/p3p3/2b1B3/P7/8/1PP3PP/4R2K w - -|e1e2 d8d1 e2e1 d1e1|424|bd
1mY1X|6k1/6pp/1R6/3p2N1/2bP4/2P1K3/5rPP/8 b - -|f2g2 b6b8|425|a
0bG3Z|r1n1kb1r/p2q2pb/2pp3p/4N3/B7/2N5/PPPQ1PPP/2KR3R b kq -|d6e5 d2d7|426|a
0Sa0f|3r1rk1/p2nqppp/1p2p3/4P3/3pQ3/8/PP3PPP/1BR2RK1 b - -|e7g5 e4h7|426|ay
1DkCB|r5k1/p1q2ppp/2p5/2pr4/8/1NPbQ3/PP3PPP/R3R1K1 b - -|c5c4 e3e8 a8e8 e1e8|427|bdm
0FxWD|2r2rk1/pp1b1pp1/5q1p/3pp3/1Pn5/P2QPP2/1PB1N1PP/2R2RK1 b - -|c4b2 d3h7|427|a
1CsrV|8/2kP3r/p3K3/1pR5/2p3P1/P1P2p1b/1P3P2/8 b - -|c7d8 c5c8|427|a
0OA2V|r4rk1/ppp3p1/3p3p/1P2p3/P3P2R/2BP4/2P3NP/R4q1K w - -|a1f1 f8f1|428|ad
02jRN|8/1R3pk1/6p1/1p1N2Kp/7P/5P2/1r4P1/8 w - -|f3f4 b2g2|428|a
1OKO0|4r2k/1p4pp/p3Qb2/3p4/8/PP4PP/2R4K/8 b - -|e8e6 c2c8 f6d8 c8d8 e6e8 d8e8|428|cd
01ei6|r3kbnr/pp3ppp/4q3/2p1P3/8/1PB5/2PQ1PPP/2KRR3 b kq -|a8d8 d2d8|428|a
0URgB|3r3k/pq4pp/4Qr2/3R4/2p1p3/8/P1P2PPP/3R2K1 b - -|f6e6 d5d8 e6e8 d8e8|429|bdfC
16QIW|r2r2k1/1pb2ppp/2p5/1P6/p1R5/P4P2/1B4PP/3R3K w - -|b5c6 d8d1|429|af
03QVV|2r3k1/p2p1ppp/b3p3/3pP3/8/1P4R1/q4PPP/Q5K1 w - -|a1a2 c8c1|430|ad
0YOsU|1r1q1rk1/4bppp/2n1pB2/pp1p4/3P4/2PQ3P/PPBN1PP1/R4RK1 b - -|e7f6 d3h7|430|ay
1IQoV|2r3k1/1p3ppb/pB5p/3p4/8/1P1P1P1P/1PP3P1/4R1K1 b - -|c8c2 e1e8|431|ad
05Jkf|8/3R4/6pP/5pP1/5P2/4r1k1/8/6K1 w - -|h6h7 e3e1|431|aA
1YTr7|3rR3/3P1pkp/pp1q2p1/2p5/2P5/1P2Q3/P4PPP/6K1 w - -|e8d8 d6d1 e3e1 d1e1|431|b
0zHNC|2r1r1k1/1p3p1p/6pP/pQ2P3/5R2/8/PP6/K1q1R3 w - -|e1c1 c8c1|432|adC
1ISXF|4r1k1/5ppp/8/pp2P3/3p4/3P3P/1PR2PP1/6K1 b - -|e8e5 c2c8 e5e8 c8e8|433|bdA
06IuL|1r4k1/p1p2ppp/3p4/2pRR3/8/1P6/PqP2PPP/3Q2K1 b - -|d6e5 d5d8 b8d8 d1d8|433|bd
1EtGB|r6k/R4Rpp/p5r1/1p1p4/3Pn3/4P3/P5PP/4B1K1 b - -|a8a7 f7f8|433|ad
0b6iA|8/8/8/3K1k2/Pp2p3/1P6/8/8 w - -|a4a5 e4e3 a5a6 e3e2 a6a7 e2e1q|434|nz
0YtJI|2R3k1/p4ppp/4rb2/1r1p4/8/PP2P2P/5PP1/4RK2 b - -|e6e8 c8e8|434|adf
0blzA|rn1r1Q1k/pp4pp/2p1P3/8/3P4/2b3P1/PPqB3P/R3KR2 b Q -|d8f8 f1f8|435|ad
1GXfn|8/8/5kp1/2R4p/P7/1r1p1P1P/5PP1/6K1 w - -|g1f1 b3b1 c5c1 b1c1|435|bA
08uwL|4Rq1k/nr4p1/pp1p3p/2pP1BbQ/1PP5/P7/5P1P/6K1 b - -|f8e8 h5e8|435|afy
18Nh2|4r1k1/ppp1q3/6np/8/5P2/1Pbb2Q1/P5RN/5KR1 w - -|g3d3 e7e1|435|a
05dW6|r2k1Q1r/ppp1n1p1/4P2p/4n3/1qB1P3/8/PP1N2PP/R1B2RK1 b - -|h8f8 f1f8|435|a
1Bc1v|3r1rk1/1bp2pbp/1p4p1/pP3p2/P1BPq3/1Q2PN2/5PPP/2R2RK1 w - -|f3d2 e4g2|435|ay
0Nfqv|r2kr3/1pp3p1/p4b1p/5Q2/2B5/1P6/P1P2PPP/6K1 w - -|c4f7 e8e1|436|ad
1a92K|8/5k2/4p3/P2pQ3/4nP2/6q1/1PP5/2K1R3 w - -|a5a6 g3e1|436|af
03c9m|r3Q2k/q6p/7B/3P4/P7/1P3P2/KPb3P1/4R3 b - -|a8e8 e1e8|437|a
0WL2F|5r2/ppb2rk1/2n3pp/P7/3pp3/1Q5P/1PPB2P1/R3Rq1K w - -|e1f1 f7f1 a1f1 f8f1|438|by
0ybvs|3r2rk/1p4q1/4PR1n/1N1P4/2P1Q2p/7P/1P4P1/5RK1 w - -|e4h4 g7g2|438|a
0vSU3|r3r1k1/pb3pbp/2q1p1p1/2p5/2N2P2/2P4P/PP4P1/R1BQR1K1 w - -|c1e3 c6g2|439|ay
1Q92z|6k1/p4pp1/1p2p2p/6b1/4B3/P4P2/1P1r1P1P/2R4K b - -|d2f2 c1c8 g5d8 c8d8|440|b
0jWQq|3k4/2pn2p1/q2b2Q1/4p1p1/3P4/2P2P1P/1P3P2/4R1K1 b - -|e5d4 g6e8|442|a
1h2Td|3rk2r/p1p2ppp/8/4Pb2/1b6/P1n5/1P2PPPP/R1B1KB1R w KQk -|a3b4 d8d1|443|a
0pb81|r4rk1/1bqp1ppp/ppn1p1n1/8/2P1P3/P4N2/1Q2BPPP/B1R2RK1 b - -|c6d8 b2g7|443|ay
041Bo|8/3b3p/3p2pQ/8/2P2P2/3P1Bk1/P6p/1r5K w - -|f3d1 b1d1|444|af
1DPDI|4rbk1/5p1R/p2p2p1/1p3N2/8/P1q4Q/1PP1r1PP/2R4K w - -|b2c3 e2e1 c1e1 e8e1|444|bd
1b2AC|r2r2k1/pp3pp1/4p2p/2p1b3/8/2P5/PP3PPP/RN2R1K1 w - -|e1e5 d8d1 e5e1 d1e1|445|bd
1e31F|5rk1/p4ppp/2pP4/1p6/8/4RPq1/PP2R3/5K2 b - -|f8d8 e3e8 d8e8 e2e8|447|bdC
1lMaT|4r2k/pQ1n2pp/2p1r3/8/3P4/2P5/P4PPP/1R4K1 w - -|b7d7 e6e1 b1e1 e8e1|448|bdC
0XO97|r1b2rk1/pp3pb1/1qn3p1/2pp1n2/3P4/4BN2/PPPQNPP1/2KR1B1R w - -|d4c5 b6b2|448|a
1braH|1k1Q3r/ppp2b2/5p1p/4p3/1bP1P3/qP2BP2/P5PP/1K1R3R b - -|h8d8 d1d8|449|a
0zTmA|8/pp3kpp/8/5p2/1PP5/P7/3rrPPP/3RR1K1 w - -|e1e2 d2d1 e2e1 d1e1|450|bdfA
0nrFC|r1bq1rk1/ppp1bppp/5n2/4p3/7Q/1P1BP3/P1PN1PPP/3RK1NR b K -|f6d5 h4h7|450|ay
0YPDM|k5r1/pp3Q2/1p6/1q6/1P6/8/Pb2RPP1/5KNr b - -|g8e8 f7e8 b5e8 e2e8|450|bd
0dyyS|r3Q1k1/p1p2r1p/1p4pB/2p5/2P3Pq/8/P3RPK1/8 b - -|a8e8 e2e8 f7f8 e8f8|450|b
1cP6D|R7/8/5Kpk/5p1p/P6P/6r1/8/8 b - -|g3c3 a8h8|451|aA
0rELk|5rk1/1p3pb1/2pr4/p4pPR/8/3B4/PPP3P1/1K1R4 w - -|d3f5 d6d1|454|af
1F34l|4r1k1/1RR2p1p/3B2p1/8/3b4/n6P/4KpP1/8 w - -|e2f1 e8e1|454|a
0vE3P|6k1/6pp/r1p5/2P1N3/3P1p2/2R2PbP/6P1/6K1 w - -|c3b3 a6a1 b3b1 a1b1|454|b
0x3Vh|3r1r1k/p4ppp/1p6/6PN/b6P/4RP2/PP3Q2/2Kq2R1 w - -|g1d1 d8d1|454|a
1Hto2|2r2rk1/pp3ppp/1q2p3/3pP3/3P2P1/bP1QP2R/P6P/R5K1 b - -|b6b4 d3h7|455|ay
0iMU5|1k2R2r/pp4bp/1B2Q1p1/2pn4/P2r4/5P2/2P2P1P/6K1 b - -|h8e8 e6e8|455|a
0ggsR|r3k2r/p1p1b1p1/1qp2N2/7p/6n1/2P3P1/PP1PQP1P/R1B1R1K1 b kq -|g4f6 e2e7|455|a
15IbT|3r1Rk1/pp5p/1bp4B/8/7P/2P3P1/r5PK/5R2 b - -|d8f8 f1f8|455|a
0kCWT|N2k1b1r/Rb1p1ppp/1p2p3/3q4/3p1P2/3B4/2P2PPP/3Q1RK1 w - -|a8b6 d5g2|456|ay
0a73M|7k/1p4pp/pb3p2/3p4/5P2/P2r1q2/1P1B4/1KQ5 b - -|f3e4 c1c8 b6d8 c8d8 e4e8 d8e8|457|cd
1hr5l|r1bq1rk1/3nbppp/pp2p3/8/3PQ3/3B1N2/PP3PPP/R1B1R1K1 b - -|a8b8 e4h7|458|ay
0tHKI|8/8/6k1/5p1p/1P4pK/P5P1/3r3r/7Q w - -|h1h2 d2h2|458|af
0twCe|6k1/p4ppp/8/8/2N5/8/PP2r1rP/1K1R4 b - -|g2h2 d1d8 e2e8 d8e8|459|bd
0iQ57|3r2k1/p1p2ppp/b1p5/8/1RP1P3/8/P2R1PPP/6K1 b - -|d8d2 b4b8 a6c8 b8c8 d2d8 c8d8|459|cd
0eR0D|r4rk1/1b2bp2/p6p/3qN1p1/Pp1P4/2P3P1/NP3PP1/R2QR1K1 w - -|d1h5 d5g2|459|ay
15v6B|r1bq1rk1/4nppp/p3p3/npp1P3/3P4/2PQ1NP1/P1B2P1P/R1B1K2R b KQ -|c5c4 d3h7|460|ay
11YAo|r5k1/R4ppp/2q1p3/4P3/2n5/4P1P1/3Q1PP1/R5K1 b - -|a8a7 d2d8 c6e8 d8e8|460|b
10uK1|1r4k1/5pp1/7p/p7/8/4B3/5PPP/R5K1 w - -|a1a5 b8b1 e3c1 b1c1|460|bd
1hvvo|3kRr2/p1p3pp/1pB5/1P6/2r5/P2n2P1/5P1P/4R1K1 b - -|f8e8 e1e8|461|a
1Wsno|1r2kr2/b1p3p1/p5p1/1q4P1/8/2nPP2N/1B1RQP2/3K3R w - -|b2c3 b5b1|461|a
12uZ4|8/1R6/p1p2k2/8/4pp1r/5b2/PP3P2/4R1K1 w - -|b7b3 h4h1|461|a
1Yrrz|1R3k2/p3rpb1/2p3p1/q1n5/2B5/6P1/P4P1P/4R1K1 b - -|e7e8 e1e8|462|a
1UscK|8/8/1p2R2p/6pk/r5P1/5P1P/7K/8 b - -|h5h4 e6h6|462|aA
1fIJO|5k2/5pp1/3P3p/1p6/3n4/7P/3r1PK1/1BR5 b - -|d4b3 c1c8|463|a
0My1q|2r2k2/6p1/2p2p1p/b3p3/4Q3/1qPP4/1P3PPP/R5K1 w - -|a1a5 b3d1 e4e1 d1e1|463|b
0AVZV|1brq1rk1/1p2nppp/p3p3/2Pp1b2/1P1Q4/P3PN1P/1B2BPP1/2R1K2R b K -|e7c6 d4g7|463|ay
06UR6|2R3k1/1R4pr/3rp2p/p1p4n/P3P3/2P5/5KPP/8 b - -|d6d8 c8d8|463|af
1ExyX|6k1/p1p1qppp/8/1p6/1Pb1N3/P3P3/1B3PPP/3Q2K1 b - -|e7e4 d1d8 e4e8 d8e8|464|b
1VrV0|r1b2rk1/pppp2pp/2n2q2/8/2PN4/2P5/P3PPPP/R2QKB1R w KQ -|e2e3 f6f2|464|ax
0FMJF|R4k2/5n1p/5K2/8/1P6/2n5/p6P/8 b - -|f7d8 a8d8|464|af
0ADtg|1k4nr/p1q3pp/B1pR1p2/4pQ2/4P3/2N5/PPP3PP/2K5 b - -|c7d6 f5c8|465|a
1X6u7|rn2kb1r/pb3ppp/5q2/1Pp3B1/4p3/5N2/PP3PPP/R2QKB1R b KQkq -|f6b2 d1d8|465|a
1Sc4f|rn2k2r/pp3ppp/2p2n2/4q1B1/4P3/2N5/PP3QPP/R4RK1 b kq -|f6g4 f2f7|466|ax
0xgZS|6k1/2R2ppp/3Np3/4P3/7b/3n1PPb/1P5P/r1B3K1 b - -|d3c1 c7c8 h4d8 c8d8|466|b
0zSWq|4r1k1/ppp2pp1/5n1p/3P4/2P3b1/8/PPP3PP/1K2qQNR w - -|f1e1 e8e1|466|ad
0YTQU|3r1k2/1p3pp1/p2P1np1/2q5/P7/1B5Q/1P4PP/3R3K b - -|f6e4 h3h8|466|a
1ZKGK|r3k2r/pQp2ppp/2n5/4P3/5Pb1/8/PPP2RPP/RNBq3K w kq -|f2f1 d1f1|467|afy
1KFsP|8/1RQ3pk/6p1/p5q1/4Pp1p/4bP1P/6K1/5B2 w - -|g2h1 g5g1|467|a
1CZc0|r1b2rk1/4qppp/p3p3/1ppn4/3P4/4PN2/PPQ2PPP/RB1R2K1 b - -|c5c4 c2h7|467|ay
1bBqD|r2q3k/pp4pp/5r2/5p2/4pb2/2Q5/PPP2PPP/2KR1B1R w - -|c1b1 d8d1|467|af
0SwfN|6k1/pp3pp1/5r1p/8/5B2/2N5/PPP2RPP/4r2K w - -|f2f1 e1f1|467|adf
05EXk|5r1k/pp4pp/2p3q1/8/1Q4n1/2P1P1P1/PP4BP/R5K1 b - -|g4e3 b4f8|467|af
1SgND|r6r/pp2kpp1/1n1qpnp1/3p4/B1pP4/2P1P3/PP1N1PPP/R2Q1RK1 w - -|a4c2 d6h2|468|ay
174Mr|r4rk1/ppp1qppp/4b3/3np1N1/2BnQ3/3P4/PPP2PPP/R1B2RK1 b - -|c7c6 e4h7|468|ay
06Ql3|4r1k1/5pbp/2r2NpB/p5P1/Pp1p3P/2p2K2/2P5/3RR3 b - -|g7f6 e1e8|469|af
0CjII|4rrk1/2qn1ppp/1ppp1R1B/p7/P2PP1Q1/2N5/1PP3PP/R5K1 b - -|d7f6 g4g7|470|ay
14Up3|R2Q4/3p2pk/2b1p1q1/2P2p1p/7P/4P3/5Pr1/5BK1 w - -|f1g2 g6g2|471|a
1DTV8|rn3k2/1p1q1p1p/5Q2/pP6/Pb6/5b1P/1B1P1PP1/R3KB1R w KQ -|f6f3 d7d2|471|a
0OidU|5k2/1r3pbp/p2N4/PbpN1p2/1p6/1P4P1/1PK4P/4R3 b - -|b7d7 e1e8|472|a
0RUcM|6rk/6p1/p2Q3R/2p5/8/1P1P3P/q5P1/7K b - -|g7h6 d6h6|473|a
0kNVp|5rk1/5ppp/p3p3/3pP3/1B1b1P1q/8/P5PP/2R4K b - -|f8c8 c1c8 h4d8 c8d8|473|bdf
01uI5|rn1Br1k1/pp3ppp/2p5/3p3b/3P4/5B1P/PPP2PP1/RN2R1K1 b - -|h5f3 e1e8|474|adf
0khdh|5rk1/p4rpp/Q1R5/3p4/3Pp3/4P1Pb/PP1N3P/2RN1qK1 w - -|d2f1 f7f1 a6f1 f8f1|474|by
0l7TR|8/8/1p4P1/p4k1K/P3p3/8/1P2R3/5r2 w - -|e2g2 f1h1 g2h2 h1h2|475|bA
1j3Et|1k1r3r/ppp2qp1/3p4/1P2p1Q1/2P1B3/P2P2P1/2R2P2/4K3 b - -|h8h2 g5d8|476|af
1ARvc|r3kb1r/2pp1ppp/p7/1p1bN1q1/8/P7/1PPP1PPP/R1BQ1RK1 w kq -|f1e1 g5g2|476|ay
0Zeeo|r2qr1k1/1p3ppp/p1p5/8/4R3/P3Q2P/1P3PP1/4R1K1 b - -|d8d7 e4e8 a8e8 e3e8 d7e8 e1e8|476|cd
0V7tX|B2qr1k1/p1p2ppp/8/1pbbB3/1n3P2/3P2P1/P1P1N2P/R2Q1R1K w - -|a8d5 d8d5 f1f3 d5f3|476|by
1IPSc|8/5k2/8/p7/3p2K1/8/PP6/8 w - -|g4f5 d4d3 f5f4 d3d2|477|nz
1I08H|1k1r3r/ppp2ppp/2nb1n2/4q3/QP2P3/2P1BP1P/P4PB1/RN3RK1 w - -|b4b5 e5h2|478|a
02nLE|r3k2r/1bp2ppp/p3pn2/1p1qN3/3P4/3QP3/PPB2PPP/R4RK1 w kq -|a1c1 d5g2|478|ay
1hwY4|4r2k/6pp/p7/1p1p4/8/PB1KR2P/1PP1nq2/3N4 b - -|f2f1 e3e8 f1f8 e8f8|478|bdf
1VrsW|4Q1rk/6pp/p7/6q1/3P4/P4RP1/1PP3P1/5RK1 b - -|g8e8 f3f8 e8f8 f1f8|479|bdC
1ckdI|r4rk1/pp2qppp/2pp2n1/8/2PN1Pb1/6Q1/PPnNB1PP/R3K2R w KQ -|d4c2 e7e2|479|a
1bVjN|1R6/2pQ2pp/2P2pk1/1bq1p3/4p3/4P3/5PPP/6K1 w - -|b8g8 c5c1 d7d1 c1d1|479|bd
1Zf8E|3r2k1/5p2/1Q2p1pK/PB5p/4P1q1/4P3/8/8 b - -|g4e4 b6d8|479|af
0xRMd|6r1/1R2R1pk/p1p2r1p/P1Pp4/2b5/2P2N2/6PP/6K1 w - -|f3e5 f6f1|480|a
01ZHj|r2q1rk1/1ppbbpp1/2np1n1p/1B6/4N3/2Q1PN2/PBP2PPP/R3K2R b KQ -|f6e4 c3g7|480|ay
1A4ov|2krr3/1p5p/p1nP1Qp1/6B1/8/8/PP3PRP/R3q1K1 w - -|a1e1 e8e1|480|ad
0rKPx|8/8/p1p3p1/1p3k1p/1P1BqPn1/P1P3P1/4Q1P1/6K1 w - -|e2a2 e4e1|481|a
13hE4|3r4/5p1k/p4Qpp/1p2P3/2qP4/8/PP4PP/5R1K w - -|f6d8 c4f1|481|af
1TSYh|3r1rk1/pp3pp1/1b2bq1p/2p1N3/3PQp2/2P4P/PPB2PP1/R4RK1 b - -|c5d4 e4h7|481|a
1Dgoa|1q4k1/4pn1p/2QpNbp1/p2P4/1p3P2/1R5P/6P1/7K b - -|f7d8 c6e8|481|a
10yXs|rn1q2k1/pp2p3/2p1R1B1/3p4/3b4/2P4Q/P1P2rPP/R1B3K1 w - -|g1h1 f2f1|482|ad
1Gkol|r4rk1/ppqb1ppp/2nbp3/8/2pPQ3/2P2N1P/PPB2PP1/R1B2RK1 b - -|c6e7 e4h7|482|ay
0lzdL|r3kb2/1b3p2/p3p1N1/1p5Q/5P2/4B1n1/PPq3PP/R4R1K w q -|h2g3 c2g2|482|ay
1UfWZ|r1b1k2r/pp3ppp/2p1p3/q3P1B1/2P1p3/2P1P3/P4PPP/R2Q1RK1 b kq -|a5e5 d1d8|482|a
0OGV5|3r2k1/p2n1pbp/1p1p2p1/8/1P6/2q2B1P/P4PPB/3RQ1K1 w - -|d1d6 c3e1|482|afy
0aVe7|r2q3k/ppp2Qpp/3r4/4n3/7P/P3B3/1P3PP1/R4K1R w - -|f7f4 d6d1 a1d1 d8d1|483|b
1kv96|1k4nr/ppp2p1q/2n5/6BB/2N5/2P3p1/PP4P1/R3R1K1 b - -|h7h5 e1e8 c6d8 e8d8|483|bd
0O3c9|8/1pp5/p7/2P5/1P3pR1/r4k2/5N2/5K2 w - -|g4g7 a3a1 f2d1 a1d1|483|b
0SM6C|r2q1rk1/1ppbbppn/3p3p/8/pNPQP3/5N1P/1B3PP1/R4RK1 b - -|h7g5 d4g7|484|ay
0Dekd|7r/p6p/5R2/6pk/6P1/2Nr1P2/PP5P/6K1 b - -|h5h4 f6h6|485|a
0uAqp|5k2/4p2p/R4b1P/8/2B5/1K2p3/3r4/6r1 b - -|e3e2 a6a8 d2d8 a8d8|486|b
0qJOH|6k1/2r1q1pp/8/3pP3/3Pb2P/1R3RP1/1P3PK1/8 b - -|e7f7 b3b8 c7c8 b8c8 f7e8 c8e8|486|c
0UdRc|8/1p3kpQ/2p2r2/3p4/5P1R/8/5RPP/4q2K w - -|f2f1 e1f1|486|af
0b6N0|3q2k1/rr4p1/2p1p2p/p1ppBp1b/P4P2/1P1PP1QP/2P2RP1/R5K1 b - -|h5f7 g3g7|487|ay
03PJo|5bkr/pb4pp/1p1qR3/2p5/2B5/2PP4/P1P2PPP/1RBK4 b - -|d6e6 c4e6|488|afy
0JRoE|2kr1bnr/pp1qp1p1/2p5/3pQ2p/3P1B1P/6P1/PPP2P2/RN2K2R b KQ -|d7c7 e5c7|488|a
0nqQk|6k1/R3R1p1/5p1p/8/1n6/8/PP3PrP/1K6 w - -|a2a3 g2g1 e7e1 g1e1|489|b
0Ks4u|r2qk2r/pp1b1ppp/1n3b2/2p1N3/3P4/1Q6/PP3PPP/RNB2RK1 b kq -|c5d4 b3f7|489|ax
1R429|4k3/8/4K3/3p2P1/pp1P4/8/r7/2R5 b - -|a2g2 c1c8|489|aA
1lnev|r4rk1/1b3p2/p2b2pp/1p1pq3/4p3/1NP1P3/PPQ2PPP/1BR2RK1 w - -|b3d4 e5h2|489|ay
0Jlez|r7/1bpR4/pp4pk/2p2R2/2P3Q1/8/P5PP/4q2K w - -|f5f1 e1f1|489|af
1Kpgq|r3k2r/1b2bppp/p1q1pn2/1p4N1/8/1N2B3/PPP1QPPP/R2R2K1 w kq -|b3a5 c6g2|489|ay
11vKI|5r1k/6p1/5r1p/1p1P4/pP6/P5Pb/1Q2R2P/4R1K1 w - -|d5d6 f6f1 e1f1 f8f1|490|b
0OELt|k1r5/p4p2/q6p/4B3/1R4P1/4P3/5P2/1R4K1 b - -|a6e6 b4b8 c8b8 b1b8|491|b
0fBGe|2k5/pp1r1ppp/8/5b2/3n4/P5P1/NPP2PBP/2KR4 w - -|c2c3 d4b3|491|a
0dvyx|4q1k1/1pN2ppp/8/2bp4/r4P2/2P5/3Q2PP/R6K w - -|c7e8 a4a1 d2c1 a1c1|491|bdf
1UO1f|2r3k1/p2qRpp1/1p1p1B1p/1N6/1P6/P2b1N2/5PPP/6K1 w - -|e7d7 c8c1 f3e1 c1e1|492|bd
0KiBf|5r1k/pp1b3p/2p1pB1b/4P2q/3PB1RP/2P4K/PP4Q1/8 b - -|f8f6 g4g8|492|a
0L6wV|5r1k/R5pp/8/8/4p3/3b3P/5QPK/8 b - -|f8f2 a7a8 f2f8 a8f8|492|bd
1YmH3|r4rk1/ppqnbppp/2n1p3/2ppP1N1/3P3P/2PQB3/PP2NPP1/R4RK1 b - -|h7h6 d3h7|492|a
0vqUu|3rnrk1/p5pp/8/2p1Q3/3p4/1P1P4/PBP3PP/4Rq1K w - -|e1f1 f8f1|492|ad
1TVbg|3r2k1/5ppp/p2Qp3/2p5/3b4/3P2P1/P1P2P1P/1R4K1 b - -|d8d6 b1b8 d6d8 b8d8|493|bd
0M5FA|r4rk1/2q2ppp/p7/3p4/2PQpbb1/1P2N3/PB3PP1/R3R2K b - -|f4e3 d4g7|493|ay
090Nr|6k1/1b3qb1/3p1r2/2pPp3/1pP1P1Q1/5PRP/1P4P1/6K1 b - -|f7e8 g4g7|493|a
10LLH|Rb3rk1/1p1n2pp/1Pp1pqb1/2Pp4/3Pp3/2N1P2P/1B3PP1/1N1QK2R w K -|b1d2 f6f2|494|ax
1hjEc|7k/8/R1n3p1/1pB1p3/2P5/8/1r3PPP/6K1 w - -|a6c6 b2b1|494|ad
0oRWD|rn2kb1r/p2n1ppp/2p5/1p2P1B1/2p1P3/P1N2P1P/1P3P2/3RKB1R b Kkq -|d7e5 d1d8|495|a
0Rx9E|5rk1/pppr1p1p/6p1/2P5/1P3Q2/4P3/3q1PPP/R1R3K1 w - -|c1d1 d2d1 a1d1 d7d1|495|bd
0yX1Z|2R2b1r/1Q1nkpp1/3ppn2/4q1p1/4P3/P3B3/1P3PPP/5RK1 w - -|e3b6 e5h2|495|ay
0zq7G|4r2k/1p4pp/p7/2p3Q1/P3nP2/1P2R3/1P4PP/6K1 b - -|e4g5 e3e8|496|adf
0PRMD|3r1rk1/pp2bppp/4p3/4P3/4q3/2P1pN2/PP4QP/R1K3R1 b - -|e3e2 g2g7|496|ay
1kSGq|6k1/3n1pbp/2Q1p1p1/8/3P4/1P3N2/1r3PPP/6K1 w - -|c6d7 b2b1 f3e1 b1e1|496|bd
0Fu16|8/5p1k/pNp3pp/P1P5/6n1/3Q3P/1P3qP1/5r1K w - -|d3f1 f2f1|496|af
19pSw|4r1k1/p1p2ppp/1bQp4/8/8/2P2NR1/PP3PPP/4q1K1 w - -|f3e1 e8e1|497|a
1iGUa|rnb1kb1r/pp1ppppp/1q6/8/3Pn2B/8/PPQ1PPPP/RN2KBNR b KQkq -|b6d4 c2c8|497|af
1CzRh|k7/p4Rp1/P4n2/3p3p/3P4/6P1/3r1P1P/6K1 b - -|d2d4 f7f8 f6e8 f8e8|497|b
1BREu|r1bqkb1r/2p2ppp/p1np4/1p1Q4/4P3/1B6/PPP2PPP/RNB2RK1 b kq -|c8b7 d5f7|498|ax
0D2vh|2r3rk/1R1Q2Np/p7/4P3/Pn6/1P2p3/6PP/6K1 w - -|g7f5 c8c1 d7d1 c1d1|498|b
1jVhQ|3rR2k/p4Qpp/q7/5p2/8/P7/1P1p1PPP/3R2K1 b - -|d8e8 f7e8|498|ad
0ttbQ|2r3k1/1B3pbp/1Q1pp1p1/p7/P3P3/8/5PPP/1Rq3K1 w - -|b1c1 c8c1|499|ad
0gS9x|8/1p3R2/p3p3/3bBk2/3P4/r7/4K3/8 b - -|f5e4 f7f4|499|a
0hbeR|1Qk5/1pp2p1p/8/4p3/4P3/P1P1Bq1P/5Pr1/R2R1K2 b - -|c8b8 d1d8|500|a
0wuSu|1r2r1k1/1PR4p/6p1/5p2/8/2p5/5PPP/2R3K1 w - -|c1c3 e8e1|500|adA
1LFlv|4r1k1/pp3ppp/8/4p3/8/2q5/Pr3PPP/1R2Q1K1 w - -|e1c3 b2b1 c3c1 b1c1|500|bdfC
0L1PM|r1b2rk1/b3nppp/p3p3/q1ppP3/3P2PP/2NQ1P2/PP6/1BKR2NR b - -|c5d4 d3h7|500|ay
11wM1|r3k2r/p1p4p/1p4p1/4qbb1/3p2nQ/1B1P4/PPP3PP/2K1R1NR w kq -|h4g5 e5e1|500|af
189Hs|r3R2k/pp3Qpp/8/3p4/3q2b1/1p6/P1B3PP/7K b - -|a8e8 f7e8|501|a
1I8DV|2R5/2R5/p3p1kp/6p1/8/6PN/3rr2P/6K1 w - -|g3g4 e2e1|501|a
1NZWF|7k/4b1p1/1n1q1p1B/1rp1pP2/8/1B4P1/P1RQ1P1P/6K1 b - -|g7h6 d2h6|501|a
0rloC|rbb2rk1/p4ppp/3qpn2/3p2B1/8/1NPB1Q1P/PP3PP1/R4RK1 w - -|g5f6 d6h2|501|a
0p2Ln|3R1kr1/5ppp/r1B2b2/p7/5p2/PP5P/2P2P2/1K2R3 b - -|f6d8 e1e8|502|a
0vafG|8/6p1/r1BPR3/2PP1p2/8/5pPk/5P2/6K1 w - -|d6d7 a6a1 e6e1 a1e1|503|b
1XGVy|r4rk1/1b3pp1/p3pb1p/1ppp3q/3P1P2/P1P5/1PQN2PP/RB3RK1 b - -|c5d4 c2h7|504|a
0DUcv|r3k2r/4npp1/p2q2p1/1p1p4/4p3/2P2N2/PP2QPPP/R1B2RK1 w kq -|f3d4 d6h2|504|ay
1Cy4N|2R3k1/4rppb/p6p/1p6/1P1BpPP1/4P3/1P5P/6K1 b - -|e7e8 c8e8|505|af
1QBhA|r1b2rk1/pppp1ppp/2n5/2b4q/2PP2n1/2N3P1/PP2NPBP/R1BQ1RK1 w - -|d4c5 h5h2|505|ay
0o0nU|r1b2rk1/p1q2pp1/2p1p2p/1p1nP3/4Q2P/2PB4/PP1B1PP1/R3K2R b KQ -|c8b7 e4h7|506|a
1Cyy9|6k1/2q2rp1/b4PNp/3Q4/pp1B4/P3P3/1P3RPP/6K1 w - -|f6g7 c7c1 f2f1 c1f1|507|b
0M2Lc|rn1qr1k1/pp3pp1/2p1bb1p/3p4/3P3P/2NB1N2/PPP1QPP1/2K1R2R b - -|e6g4 e2e8 d8e8 e1e8|508|by
0Ka50|rn4k1/1p3ppp/p1p5/3Q4/3P4/4P1qP/PP2K1P1/2R2B1R b - -|c6d5 c1c8|509|ad
0XOZ3|2kr1b1r/1bq1ppp1/p6p/8/B3N1n1/3P1n1P/PPP2PP1/R1BQ1RK1 w - -|d1f3 c7h2|510|a
04ANp|4r3/p5pk/7p/4qn2/2P1Np2/1P3P2/P1Q3PP/3R3K w - -|e4d6 e5e1 d1e1 e8e1|510|bdm
0HZ4M|5R2/8/5Kpk/5p1p/7P/6r1/8/8 b - -|g3g4 f8h8|510|aA
0Mzil|5r2/1b4p1/p2k4/1p4Q1/2p2r1P/4p3/PPP5/2K3R1 w - -|g5g7 f4f1 g1f1 f8f1|511|b
1m8ps|2r1rQ1k/p5pp/4P3/5R2/8/P5qP/1P6/5R1K b - -|e8f8 f5f8 c8f8 f1f8|512|bdC
1AP2r|4r1k1/1R3p1p/p5pP/3r4/P7/8/1P2R1P1/6K1 b - -|e8e2 b7b8 d5d8 b8d8 e2e8 d8e8|512|cA
0fs3w|6q1/p6p/k7/3b4/1ppB1P2/8/P2Q2PP/1R5K w - -|d2b4 g8g2|512|a
1Cwwp|5k2/3KP3/5Pp1/3p2Pp/p1p4P/r7/8/8 b - -|f8f7 e7e8q|512|an
0Jwb7|r6k/3q2p1/7p/4pp2/4N3/1P3N2/2P2PPP/3R2K1 w - -|d1d7 a8a1 d7d1 a1d1 f3e1 d1e1|512|cd
07lbv|5rk1/p2r1ppp/2Q2n2/8/3Pp3/P1P1R3/P4PPP/R1Bq2K1 w - -|e3e1 d1e1|513|afy
0nLyH|6k1/5p1p/5bpB/R7/p1r5/7P/5PP1/6K1 b - -|f6d4 a5a8 c4c8 a8c8|513|b
1TtCs|2k1r3/ppb3r1/7p/7R/3P4/1BP5/PP5P/5R1K w - -|f1f2 e8e1 f2f1 e1f1|513|b
0JfkT|rn2r1k1/pp3ppp/2p3b1/3p4/3PnPPq/2B1Q2P/PPP1B3/2KR3R b - -|e4f2 e3e8|514|afy
1IMzw|r1b1q2r/pp1pkNpp/2p2b2/2QBp3/3n4/8/PPPP1PPP/R1B1K2R b KQ -|d7d6 c5d6|514|a
0iG71|N5k1/3r1ppp/p7/8/4n3/1P4Pb/PB3b1P/2R1R2K b - -|f2e1 c1c8 d7d8 c8d8|515|b
0PH0x|1k1B4/1pp2p2/p7/3b1Q1p/6nN/qP1P2P1/P1P1RP1P/6K1 w - -|f5h5 a3c1 e2e1 c1e1|516|by
10YFm|3r3k/pp4p1/4Bp1p/3npP2/6Q1/5PR1/P4KPq/8 b - -|d5f4 g4g7|516|a
1dGH2|1rbq1rk1/p1bn1pp1/1p2p1np/3pP1NP/3P4/1N4P1/PPQ2PB1/R1B2RK1 b - -|g6h8 c2h7|517|a
0uVXw|r1b2rk1/ppppn1p1/7p/4P3/8/1PN5/P5PP/R1BQ1q1K w - -|d1f1 f8f1|517|ad
0DWfP|1r2q1k1/ppp1rpnp/3p1bpB/4P3/2B2P2/1QP4P/PP4P1/3RR1K1 w - -|e5f6 e7e1 d1e1 e8e1|518|y
0KtKd|r2qkb1r/1p1n1Bpp/2b2n2/1pp5/8/1QN1P3/PP3PPP/R1B2RK1 b kq -|e8e7 b3e6|518|a
1PfFn|b4k1r/3qbppp/pBnp4/1p1Qp3/4n3/1B3N2/PP3PPP/2R2RK1 b - -|e4f6 d5f7|518|a
15Z82|r1bq1rk1/p4ppn/2n4p/1pp1pPbN/3pP1QP/P1PP4/BP4P1/RNB2RK1 b - -|g5h4 g4g7|519|ay
1P6A3|rnb1k2r/ppp4p/3bp3/3pNp2/3PPp1q/7P/PPPNP1P1/R2QKB1R w KQkq -|g2g3 h4g3|519|a
0s9af|5rk1/4pp1p/p2P2p1/1p4P1/4R3/2bR1Q2/2P3PP/q2K4 w - -|d1e2 a1e1|519|a
0FIJv|r5k1/p4p2/5p1B/8/4N2Q/8/PPq3PP/R2r3K w - -|a1d1 c2d1 h4e1 d1e1|520|bd
0LY3P|r4rk1/pp2pp1p/3p2p1/1B4N1/4P3/7Q/5P2/bq3NK1 b - -|b1b5 h3h7|520|a
0W5Ho|r1b2k1r/1pp3b1/3q3p/p2n2pB/2nP1p2/2N2N1P/PPP1QP1B/2KR3R b - -|d6b4 e2e8|521|a
0lgi7|rn2k2r/1b1nbppp/p1q1p3/4P3/PppP4/4BN2/2P1BPPP/RN1Q1RK1 w kq -|f3d2 c6g2|521|ay
1kAYW|5R2/p5pk/7p/2p5/8/4pB2/Pr4PP/6K1 w - -|f8e8 b2b1 f3d1 b1d1|522|b
0Metm|rR2kb1r/p2b1p1p/2p1pp2/2N2q2/3Q4/5P2/P1P2KPP/5B1R b kq -|a8b8 d4d7|522|a
0tGFO|r3rnk1/ppb2ppp/2pq1p2/8/3P2b1/2PBB2P/PPQN1PP1/R4RK1 w - -|h3g4 d6h2|522|a
1SdED|1k6/p6r/PpR1B3/1P5p/8/3Pr1PK/8/8 b - -|h7g7 c6c8|522|a
1ThAb|2r2rk1/pb2ppbp/1pqp1np1/1Nn5/8/2P1P1B1/PPQNBPPP/R4RK1 w - -|b5a7 c6g2|522|ay
14R6q|rnb2rk1/p2p2bp/4pqp1/2p5/1pP5/1P6/P2NPPPP/R2QKBNR w KQ -|a1b1 f6f2|522|ax
0SC9S|r2q1rk1/pp2bppp/5n2/2p1P1N1/3p2b1/2PQ4/PP4PP/RNB2RK1 b - -|f6d5 d3h7|522|ay
0oQL1|r1b2rk1/4qppp/p3p3/1p1n4/2pPQ3/2P2N2/PPB2PPP/R3R1K1 b - -|c8b7 e4h7|522|ay
17fHh|2r3k1/6p1/3p3p/2r2P1P/1p3Q2/pP6/P5R1/K4q2 w - -|f4f1 c5c1 f1c1 c8c1|523|bgC
09LTe|1r3k2/r4pbp/2pNp1p1/q2nP3/8/P4Q2/1B3PPP/R3R1K1 w - -|b2c1 a5e1|523|afy
0b4NO|6k1/R1pr1pp1/6p1/6N1/8/6KP/PPPr1PP1/8 b - -|d2c2 a7a8 d7d8 a8d8|523|b
1h9by|r1bq1rk1/ppp2ppp/2n1p3/3p2N1/5B2/3QP3/PPP2PPP/R3K2R b KQ -|h7h6 d3h7|523|a
1LoDg|1k1r3r/2q2ppp/Q3p3/3pPb2/3n1P2/8/PPP3PP/2KR1B1R w - -|d1d4 c7c2|523|a
03SEl|8/1p3K2/1k6/5N2/2p2P2/6P1/8/8 w - -|f5g7 c4c3 g7e6 c3c2 g3g4 c2c1q|524|nB
05wuR|3r4/2k3b1/2p4p/5Qp1/8/PP6/2P3PP/1K1rR3 w - -|e1d1 d8d1 b1a2 d1a1|524|b
0F71R|8/5R2/p3B1kp/6p1/4R3/3pNPb1/P5PP/1r3K2 w - -|e3d1 b1d1 e4e1 d1e1|524|bf
0DlBb|r6r/p2n1p2/1p1q1k2/6R1/2pP2Q1/2P1P3/P4PPP/5RK1 w - -|e3e4 d6h2|524|ay
11oQG|8/R5pk/6p1/1p5p/1P1r2nP/2n3B1/5PP1/4R1K1 w - -|e1e7 d4d1 e7e1 d1e1|524|b
1FsLH|r4rk1/pb2bppp/1p3n2/2pq2BN/3p4/1P1P3P/1PP2PPN/R2QR1K1 w - -|g5f6 d5g2|525|ay
0wG1R|2R3k1/5r1p/p3p1pB/1p1q1p2/3P4/7P/P5P1/7K b - -|f7f8 c8f8|525|a
01lVf|2r3k1/p4p2/1p4pp/3p4/3Bq3/P6P/5QP1/5RK1 b - -|c8c2 f2f7|525|a
118PH|8/8/4K3/5p2/2P1kB2/8/8/8 b - -|e4f4 c4c5 f4e4 c5c6 f5f4 c6c7 f4f3 c7c8q|526|nuz
1T5aB|6r1/2kP3R/K1P5/1P6/P7/8/7P/8 w - -|a4a5 g8a8|526|aA
00pcf|1k1r3r/ppqn2p1/2p1p1p1/8/1B1PQ3/2P5/PP3PPP/R3K2R w KQ -|e1g1 c7h2|526|ay
0PFc8|8/8/8/kpp5/p7/K1P2N2/PP5r/8 w - -|f3h2 b5b4 c3b4 c5b4|527|bB
1l5DD|r2q1rk1/2p1npp1/pbn4p/1p1pP3/3P2b1/P2Q1N2/1PB2PPP/RNB2RK1 b - -|g4f3 d3h7|527|a
17Uww|1k1r4/ppp2pp1/2b4p/8/4Pb2/5PP1/PPP1NQ1P/1K1q3R w - -|h1d1 d8d1 e2c1 d1c1|527|b
0kTL9|r3r1k1/p6p/bpn3p1/5p2/2NNqn2/PP6/3RBPPP/Q3R1K1 w - -|d4c6 e4g2|528|ay
0zqNj|1rb2rk1/2qnbpp1/p3p2p/2pp4/3P4/1P2PN2/PBQ2PPP/1B1R1RK1 b - -|c5c4 c2h7|529|a
1E3zj|7r/2p1R3/3p1k2/4p3/pp2P3/3P4/PPP2r2/1K5R w - -|h1h8 f2f1|529|adA
1YO5m|8/8/8/5p2/6p1/6Pp/4k2P/7K b - -|f5f4 g3f4 e2f3 f4f5|529|z
19Nks|r2q1rk1/ppp1n1pp/2np4/4p1N1/8/2NQP3/PPP2PPP/R4RK1 b - -|d8e8 d3h7|529|ay
1MQua|8/3pk3/8/4p1q1/2P5/1P3Qp1/P3P1B1/3R1K2 w - -|d1d5 g5c1 d5d1 c1d1|529|b
1dF5D|r1b1k2r/ppB1ppbp/6p1/8/1n4n1/N4N2/1PP2PPP/1K1R1B1R b kq -|g4f2 d1d8|530|a
0oJjS|rn4k1/4qrpp/1npp1b1B/1p3b2/p2P4/5P1P/PPPNN1Q1/2K1RBR1 w - -|e2f4 e7e1|530|af
0DiVz|r1bq1rk1/ppp3pp/2n1pb2/3p2N1/3P3P/3Q1N2/PPP2PP1/R3KB1R b KQ -|c6b4 d3h7|530|ay
00Xn1|3r2k1/5pp1/2p3np/2b5/1p2P1b1/1BN3B1/1PP3PP/4KR2 w - -|c3a4 d8d1|531|a
0WFFR|r3k2r/pp3ppp/2b2n2/3q4/1b1N4/2N1B3/PP3PPP/R2QK2R w KQkq -|e1g1 d5g2|531|ay
1Rd7u|6k1/5pp1/b1p1p3/p1P1P1Nq/5P2/2P3Q1/P3r3/1R4K1 b - -|e2c2 b1b8 a6c8 b8c8|531|b
0SvtB|r2qk2r/npp2pp1/p2p3p/3Q3n/2B1P3/2N2P2/PPP2P1P/R4RK1 b kq -|h5f4 d5f7|532|ax
0UiZ6|1r2r1k1/ppp1qpp1/3b3p/8/3P4/P1P2Q1P/1B3PP1/1R3RK1 w - -|f1e1 e7e1 b1e1 e8e1|532|by
0zHeb|r1b1kb1r/p4ppp/p1N2n2/4p3/4pB2/5P2/PPP3PP/3RK1NR b Kkq -|e5f4 d1d8|532|a
18nX5|r3k2r/pp3ppp/2p5/4N3/Q1Pqn1b1/8/PP1B2PP/RN3BKR w kq -|d2e3 d4e3|532|afy
1b3gv|r4rk1/pp1b1ppp/2n1p1n1/q2pP1NP/3P2P1/2NQ4/PP3PB1/R4RK1 b - -|g6f4 d3h7|532|ay
12ZaZ|7k/6p1/8/2Np1p2/3P3P/1prbPP2/1P1N2R1/K1r4R w - -|h1c1 c3c1 d2b1 c1b1|532|b
0KtU9|rn1qk1nr/1p2ppbp/p2p2p1/8/2B1P3/2N2Q1P/PPP2PP1/R1B1K2R b KQkq -|b8d7 f3f7|533|ax
02cu7|4r1k1/1pb1qpp1/p5p1/2Br4/8/3Q3P/PP3PP1/3R3K w - -|d3d5 e7e1 d1e1 e8e1|534|bm
1Dp7E|1R6/8/5kPK/1Pp5/2r5/8/8/8 w - -|g6g7 c4h4|535|aA
1eMsr|3rr1k1/6pp/p4p2/P7/q1p2P2/3P1R2/1P4PP/3Q3K w - -|d1a4 e8e1 f3f1 e1f1|535|bdC
00jUu|8/5ppk/p1Q4p/2R4P/1q2P3/5P2/1P4P1/1K1n4 w - -|c5c1 b4b2|535|a
0IqFh|r3k1nr/pb2bppp/1p6/2pq4/3n4/3B1N2/PPQ2PPP/RNB1R1K1 w kq -|f3d4 d5g2|535|ay
1UBhz|r1bq1rk1/ppp1bppp/4p3/3n3N/6Q1/1PNP4/1PP2PPP/R1B2RK1 b - -|d5f6 g4g7|536|ay
0SomD|2rR1k2/p4ppp/1pN1p3/1n6/b3p3/P3P3/1KP2PPP/3R4 b - -|c8d8 d1d8|536|a
0yQ5U|4rr2/pp1b1pbk/3p2p1/3n2Pp/3NPPnP/3B4/PPPR4/1K4BR w - -|e4d5 e8e1 d2d1 e1d1|536|bd
0UnBK|2rqk2r/3bbppp/p3pn2/1pp1N3/4N3/5Q1P/PPPP1PP1/R1B1R1K1 b k -|f6e4 f3f7|538|ax
0RHoV|6k1/2p2ppp/1B2b3/8/2P5/6P1/1r1r1P1P/R1R3K1 b - -|c7b6 a1a8 e6c8 a8c8 d2d8 c8d8|538|cd
0vawh|6k1/r4ppp/4p3/3p4/1P1P4/1bp1P3/2R2PPP/1Q4K1 w - -|b1b3 a7a1 c2c1 a1c1 b3d1 c1d1|538|cdC
0SWKo|8/5ppp/R3p3/1pk5/8/2K2BP1/5P1P/5r2 b - -|f1f2 a6c6|539|a
1UmFY|r3r1k1/ppp2pp1/6np/2PpPq2/3P4/P2bPB2/6PP/R2QBRK1 w - -|f3g4 f5f1|539|ay
0boOL|r1b3k1/ppp2ppp/8/b7/3n2P1/1B1Pr1B1/PP6/R2K1Q2 b - -|e3g3 f1f7 g8h8 f7e8|539|bd
07fRV|8/6k1/3p1p2/p2B1Kn1/1p1P2P1/1P2P3/P3R3/2r5 w - -|e3e4 c1f1 e2f2 f1f2|540|b
1GKyZ|5rk1/p3n1pp/1pb1pq2/2Pp1r2/1P1P4/P4N2/3Q2PP/B3RRK1 w - -|f3e5 f5f1 e1f1 f6f1|540|by
0RAjl|5k2/2R3pp/4Kp2/5P2/4P3/8/8/7r b - -|h1d1 c7c8 d1d8 c8d8|540|bA
1Khdz|r2q1rk1/ppp2ppp/2n1b3/3n2N1/2BP4/3Q4/P5PP/R1B2RK1 b - -|d5b4 d3h7|540|ay
15h0s|r1b1kb1r/pp3ppp/2N2n2/2q1p3/2p2B2/2N1P3/PP3PPP/R2QKB1R b KQkq -|e5f4 d1d8|541|a
05R0l|rqb2k1r/1p2nppp/3p4/1B2N3/4P3/8/PP2QPPP/R2R2K1 b - -|d6e5 d1d8|541|ad
1W75q|6k1/1p1Nr1pp/p1p1P1b1/8/8/5R1P/1r3PP1/4R2K b - -|b2d2 f3f8|541|a
1ZUp0|rk2r3/pp3ppp/5nn1/3q4/5B2/1P6/1P2QPPP/2R1R1K1 b - -|g6f4 e2e8 f6e8 e1e8 d5d8 e8d8|542|c
1Lk9R|5r1k/p4Rpp/8/5p2/4P3/8/PP1r2PP/2R3K1 b - -|f8f7 c1c8 d2d8 c8d8 f7f8 d8f8|542|cdA
0ZPPU|r1bq1rk1/1p3ppp/p1n1pB2/8/1b1p3Q/2NB1N2/PPP3PP/R4R1K b - -|d8f6 h4h7|542|ay
1VR4J|rn2r3/pppq2k1/2np3p/3N2p1/8/P7/1P1P1PPP/R1BQR1K1 w - -|d1h5 e8e1|542|adf
12ll5|rnb2rk1/ppp3pp/4pqp1/3p4/3P4/2B1PN2/PPP2PPP/R2QK2R w KQ -|f3e5 f6f2|542|ax
00GoO|r1b2rk1/ppb5/2p4p/2Ppqpp1/1P6/2N1P3/P3BPPP/2RQ1RK1 w - -|e2d3 e5h2|542|ay
0OOS6|r1b1k2r/pppp1ppp/5q2/n1b1p3/2B1P3/2NP4/PPP2PPP/R2QK1NR w KQkq -|c3d5 f6f2|543|ax
0dzBc|r5k1/pp3pp1/n2p1q1p/2pP4/2P3b1/P1NB1N2/1P2QP2/4R1K1 b - -|g4f3 e2e8 a8e8 e1e8|543|bmy
15V82|r1b2Rk1/p3p1n1/1pp3P1/2p3p1/4P3/2NP4/PPP3P1/2K4R b - -|g8f8 h1h8|543|a
02sGZ|2k5/ppp4R/4K2p/4P1rp/4n3/7P/P1P5/8 b - -|g5g3 h7h8 g3g8 h8g8|544|b
0Zfgv|r1b1kb1r/pp1np1pp/2p1p3/2q5/2B2Bn1/2N2N2/PPP2PPP/R2QK2R w KQkq -|c4e6 c5f2|544|ax
0857U|r2qk2r/ppp2p2/3p3p/4p3/1bB1P1n1/2NP1QBb/PPP2P2/R3R1K1 b kq -|b4c5 f3f7|544|ax
0OLQl|3rk2r/ppp1n1pp/5p2/1q6/1B2Q3/4PP2/PP3P1P/R3K2R b KQk -|f6f5 e4e7|545|a
0Tk80|8/8/1pp5/5kRp/5P1P/2Br2P1/PP4K1/3r4 b - -|f5e4 g5e5|546|a
03spI|5r1k/7p/7P/4pN2/1pP2qP1/rP1Q4/5P2/1K1R4 b - -|f8a8 d3d8 a8d8 d1d8|546|bm
0ss3I|r2qr1kb/pp1bpp1p/3p2pB/3Q3n/2B1P3/2N5/PPP2PP1/R4RK1 b - -|d7c6 d5f7|546|ay
0vdKM|rnbqk1nr/pppp1pp1/8/P1b1p3/2B1P2p/5Q2/1PPP1PPP/RNB1K1NR b KQkq -|h4h3 f3f7|547|ax
1Zk6h|4r2k/q5pp/4Q3/p3pP2/8/2P3P1/Pr5P/3RR2K b - -|e8e6 d1d8 e6e8 d8e8|547|bdC
1CKnI|rn1q1rk1/pp3ppp/4pN2/8/3p4/2PQ1NP1/PP3PP1/R3K2R b KQ -|d8f6 d3h7|547|ay
1fujF|8/4k3/8/5KPp/8/8/8/8 w - -|f5g6 h5h4 g6f5 h4h3|548|uz
0OuiZ|r2q1rk1/pb1nb1pp/1pp1Nn2/8/3P4/2P3Q1/PP1N2PP/R1B2RK1 b - -|d8b8 g3g7|548|ay
002vV|8/6k1/2R4p/5p1P/5P1K/6P1/8/r7 w - -|c6b6 a1h1|548|aA
1kT3k|4r3/pR4RB/2p2p2/2k5/2n5/2r3P1/P1P5/2K5 w - -|b7a7 e8e1|548|a
1MdEd|4r1k1/ppR2ppp/8/1P1p4/PQ1b4/6B1/5PPP/4q1K1 w - -|b4e1 e8e1|548|a
0opJy|8/8/2K5/1P3p2/2k1p1p1/6P1/6P1/8 b - -|c4b4 b5b6 e4e3 b6b7 e3e2 b7b8q|548|nz
04R7e|5rk1/P4pp1/7p/8/4P3/6Q1/r3q1PP/R4R1K w - -|a1a2 e2f1|548|af
0jsde|r1b1r1k1/pn3ppp/2Q5/1p6/5N2/P3BPP1/1q4B1/4RK2 b - -|b7a5 c6e8|550|afy
11zas|r2qkb1r/ppp2Bp1/3p1n1p/4p3/4P3/1Q5P/PP3PP1/nNB1R1K1 b kq -|e8e7 b3e6|550|a
1FMu1|4r1k1/p2b1ppp/3P4/2p3n1/6Q1/4r3/PP3PPP/R3R1K1 w - -|g4d7 e3e1 a1e1 e8e1|550|bd
09Qf0|rnbqk2r/ppp1bppp/3p4/3QP1B1/2B5/2P5/PP3PPP/RN2K1NR b KQkq -|e7g5 d5f7|550|ax
0fkOf|2r3k1/6p1/p4pQp/2r2P2/8/1P1R4/4q1PP/4R2K w - -|e1e2 c5c1 d3d1 c1d1 e2e1 d1e1|551|cdC
1AgBV|r3k2r/2pQnpp1/1p6/p3P1p1/4P3/q1b2KP1/P1P2P1P/3R3R b - -|e8f8 d7d8 a8d8 d1d8|551|bdm
1Wahv|r2q1rk1/ppp1bppp/2np4/3n2B1/4Q3/2PB1N2/PP3PPP/R4RK1 b - -|e7g5 e4h7|551|ay
1jhes|7r/q3Pp2/7k/1p4p1/p1p1Q2r/1P3N2/1PPN4/2K3R1 w - -|f3h4 a7g1 d2f1 g1f1|552|f
1O8Xr|1k3r2/1p6/2n1Q3/p2NP3/8/8/5qPP/2b1R2K w - -|e1c1 f2f1 c1f1 f8f1|552|bdm
0dbAZ|1k2rb2/ppp3pp/6q1/4p3/4b3/2PQB3/PPP2PPP/R4RK1 w - -|d3c4 g6g2|552|ay
1AsDR|4Q3/2q2Rpk/1p2p3/p2p4/8/P5bP/1P4PK/8 w - -|h2h1 c7c1 f7f1 c1f1|552|b
1PPPB|2r1k2r/3bppbp/p2p4/qp1P3R/3N4/3BQP2/PPP3P1/2K1R3 b k -|g7d4 e3e7|552|a
0LVez|8/1p4pk/1p1p3p/4p2q/2P1P3/5bPn/PP5P/R4Q1K w - -|f1f3 h5f3|553|af
0xWEh|r2q1rk1/1b1n1pp1/p3p3/1pb1P1N1/2p5/P3B1P1/1PQ2PBP/R4RK1 b - -|c5e3 c2h7|554|a
0DMIm|r3r1Qk/1p1qb1pp/p1np1n2/6N1/8/P1N5/BP3PPP/R1B3K1 b - -|e8g8 g5f7|554|ae
1Weyp|6k1/p4ppp/1b2r3/8/P1pNP3/2P4P/3r2P1/1R5K b - -|b6d4 b1b8 e6e8 b8e8|554|bd
1UXBr|4r1k1/5p1p/2p2qp1/2P5/8/2Q5/P3rPPP/R5K1 w - -|c3f6 e2e1 a1e1 e8e1|555|bdC
1SJrM|5rk1/1b1p2p1/4p3/7Q/8/6R1/P4rPP/R5K1 w - -|a1f1 f2f1|555|a
0virU|8/7k/4KB2/7R/8/4prr1/8/8 b - -|h7g8 h5h8|555|a
0P0w2|r3qrk1/pbpnbpp1/1p2p2p/4P3/2P5/2NQ1N2/PPB2PPP/1K1R3R b - -|a8d8 d3h7|555|a
0d9gC|r4rk1/ppq2p2/2p3p1/7p/2P3nQ/4P3/PB3PPP/R4RK1 w - -|h2h3 c7h2|555|a
1Xl9u|8/5Q2/r3R1pk/7p/8/3q4/5PPP/3R2K1 w - -|d1d3 a6a1 d3d1 a1d1 e6e1 d1e1|556|cdC
0jw8X|r3k2r/p1pp2pp/1p3p2/1P2n3/Pq2P3/5N2/1nQ2PPP/RN2R1K1 w kq -|f3e5 b4e1|556|afy
13P36|6k1/2p3p1/p1Pp2rp/1p1qpr2/PP6/3PB3/4QPP1/R3R1K1 w - -|a4b5 d5g2|556|ay
0z2X3|rn2k2r/ppb2ppp/2pqp3/5b2/3Pn3/PBN1B2P/1PP1NPP1/R2Q1RK1 w kq -|c3e4 d6h2|556|a
0Y3oP|4r1k1/5ppp/Q7/4p3/4b1q1/4P3/P1B3PP/5RK1 w - -|a6a4 g4g2|557|a
13y8q|1r1q1rk1/b1pb1pp1/p1n2N1p/4p3/3P1B2/p2Q1N1P/1PB2PP1/R4RK1 b - -|d8f6 d3h7|557|a
1G3E7|2r1k2r/2qnbpp1/4pnp1/pB3P2/6P1/3P3P/PPPBQ3/2KR3R w k -|f5e6 c7c2|557|a
1Bkiu|8/6pk/p7/5R2/3P4/1P2P1Q1/P5br/3q2K1 w - -|g1h2 d1h1|557|a
1Oo1r|1q1r2k1/3bp1b1/p4pp1/1p5p/1PpBN1nP/P1P2n2/4NPP1/R2Q1RK1 w - -|g2f3 b8h2|558|a
0X4HP|2r2rk1/5p1p/1p1b1Bp1/pP1p3R/P5Q1/8/1P3PPP/R1q3K1 w - -|a1c1 c8c1 g4d1 c1d1|558|b
1jsYl|3r3k/4R1pp/2p2p2/5b2/3r4/1B6/P4PPP/4R1K1 b - -|d4d2 e7e8 d8e8 e1e8|558|bd
1c8JL|1r4rk/4P2n/1p5Q/p1pP1pB1/P1P1p2P/2q5/2B5/1R4RK w - -|b1c1 c3h3|559|a
1ZZli|r1b3k1/ppp2rp1/4p2p/4b3/3nQ3/BP1B4/P1P2qPP/1R2R2K b - -|f2f4 e4h7|559|a
1Q1Wz|rnb1kb1r/pppp2pp/4p3/4Pp2/3P2nq/2N4P/PPP2PP1/R1BQKBNR w KQkq -|g1f3 h4f2|559|ax
0CweW|4R3/pp5k/3p2p1/3P4/P1r2bP1/2r5/P1B5/1KR5 w - -|c2g6 h7g6 c1c3 c4c3|560|f
0Su2h|1bk4r/pp3ppp/3qPp2/2n5/8/3B4/PPQ1NPPP/R4RK1 w - -|e6f7 d6h2|560|ay
0on8M|r5k1/p1r3p1/2bN1p2/Q1Pqp2p/P2p4/6P1/1R3P1P/1R4K1 w - -|a5c7 d5g2|560|a
1D7ZV|r2q1rk1/2p2pp1/p3b2p/1p2P3/3b4/3Q4/P1BB1PPP/3RR1K1 b - -|c7c5 d3h7|560|a
1CXhV|1k1rr3/ppp4p/2nq1p2/5Q2/4pP2/2BP3P/PPP3P1/1K1R3R w - -|d3e4 d6d1 h1d1 d8d1|560|bd
0EFWi|r5k1/1pp2ppp/p1n5/3p4/3P2Qb/2P5/PPB2qPP/R1B2NK1 w - -|g1h1 f2f1|561|afy
1e6Ux|4r1k1/pp3p1p/2p3p1/8/5PPP/8/PPPq4/1K1R3B w - -|d1d2 e8e1 d2d1 e1d1|561|bdg
0CtmN|2k5/Qpp2ppp/3r4/3q1b2/6n1/2N2N2/PPP1r1PP/R1B1K2R w KQ -|c3e2 d5d1|561|a
1Ic6z|r1b2rk1/pp4pp/2nb1q2/3p4/3Np3/P3P3/1PBB1PPP/R2QK2R w KQ -|d2c3 f6f2|561|ax
0e98Q|3r1r1k/p4p1p/b1p1p2p/8/6R1/2b2NQ1/PPP2PPP/6K1 w - -|b2c3 d8d1 f3e1 d1e1|561|bd
0ZsVl|8/5rk1/6p1/7p/3R1K1P/4P1P1/5P2/8 w - -|f4g5 f7f5|561|aA
0Fje7|2q2bk1/5p2/6pQ/8/4p3/pP2P3/r5PP/2R4K w - -|c1c8 a2a1 c8c1 a1c1|562|bd
0pU5W|7k/pp4rp/2p2r1p/5p2/1P1p3q/PB1QR3/6PP/7K b - -|d4e3 d3d8 f6f8 d8f8 g7g8 f8g8|562|c
0cbQr|r1b1k1nr/pppp1ppp/3b4/4q3/8/3BP3/PPP2PPP/RNBQK2R w KQkq -|e1g1 e5h2|562|ay
1BJ3T|r2qr1k1/1ppb1ppp/3bp3/1pn5/1n2P3/2QP1N2/PB2BPPP/RN3RK1 b - -|b4a2 c3g7|562|ay
10JTQ|rn1qk2r/pp2pp2/2p1bp1b/7p/2QN4/1P5P/PB1P1PP1/R3KB1R w KQkq -|d4e6 d8d2|562|a
0ZRD7|r2r2k1/1p3p2/p1b1pPp1/4B1Qp/2pP4/2q5/P1B2RPP/4R2K w - -|g5h6 c3e1 f2f1 e1f1|563|bfg
0pSoY|r3nr1k/1p3p1p/pq6/2p1pQ2/2P5/3B4/PP4PP/4RRK1 b - -|e8g7 f5h7|563|ay
00xiD|r4rk1/4qppp/b3p3/pp1pP3/3P4/3Q4/PPB2PPP/R4RK1 b - -|b5b4 d3h7|563|ay
0GlLG|3r2k1/5ppp/1p6/p7/8/6KP/2RR1PP1/4r3 b - -|d8d2 c2c8 d2d8 c8d8 e1e8 d8e8|564|cdA
1Qs6W|2k2r1r/ppp3p1/2qp4/3B3p/4R1b1/1Q2b3/PP4PP/RN5K w - -|d5c6 f8f1|564|ad
0nHhV|rn1q1rk1/p1p1bpp1/2p2n1B/5p2/8/2NP1BQ1/PPP3PP/R4RK1 b - -|e7d6 g3g7|564|ay
1K12E|8/2q4k/5RBp/8/3p4/6P1/5P1P/6K1 b - -|h7g7 f6f7 c7f7 g6f7|564|g
129vD|1R6/7k/5KP1/p7/5p2/4p3/PP1r4/8 b - -|h7h6 b8h8|564|aA
0URFn|6k1/3n1p1p/3p2p1/2pP4/1p2qP2/8/rPP3PP/4Q2K w - -|e1e4 a2a1 e4e1 a1e1|565|bd
14WFn|4r3/p5kp/1p1qBpp1/2pP4/P1n2PN1/2Q3P1/3R2KP/4r3 b - -|c4d2 c3f6|565|a
12WGs|rn1qk2r/1p2npp1/p3p3/3pN1Pp/3P3P/2B2Q2/PPP2P2/R3K2R b KQkq -|b8c6 f3f7|565|ax
0leRE|6k1/5p1p/4b1p1/R2B4/8/1P1p3P/P1r2PP1/5K2 w - -|d5e4 c2c1|565|a
1faHO|rn1qkb1r/ppp1pp1p/2b2np1/4N3/2Q5/2N5/PP1PPPPP/R1B1KB1R b KQkq -|f8g7 c4f7|565|ax
14fKi|1k1r3r/1Pp1np1p/p6b/3pP3/P2P1pq1/2PQ1p2/2N3PP/R1B2RK1 w - -|d3a6 g4g2|565|ay
1Ty4I|r4bk1/1bpnrp1p/pp2p1p1/4P1q1/1PNP1R2/P2BP3/1BQ3PP/5RK1 w - -|c4d2 g5g2|565|ay
0HPrn|r2qk2r/pp1n1pp1/3bp3/8/3PP3/2P1BQ1b/PP1N2NP/R4RK1 b kq -|h3g2 f3f7|566|ax
1LBXx|8/2Q5/p7/1p1r1p1B/2p5/Pk1q4/1P6/K3R3 w - -|h5d1 d3d1 e1d1 d5d1|566|b
08igm|r5k1/1b2rppp/1p3n2/1B1qp3/3p4/P6P/NPP1QPP1/3R1RK1 w - -|c2c4 d5g2|566|ay
1Ejm6|3k2nr/pbpp2q1/1p2p1Nb/5p2/2PP4/2NQ4/PP3PPP/R4RK1 w - -|g6h8 g7g2|566|ay
19dsz|r1b1k1nr/2q1ppbp/6p1/pBp5/Np2P3/1P3N2/P1PQ1PPP/2KR3R b kq -|e8f8 d2d8 c7d8 d1d8|566|bd
1dNvG|8/8/6pk/8/3Q2K1/2P5/4p3/5q2 b - -|e2e1q d4h8|567|aC
1CfrH|r1br2k1/1p1B1p1p/p3pbp1/4p3/4P3/2P5/PP3PPP/R1BR2K1 w - -|d7c8 d8d1|567|adf
050dT|r1b2rk1/p5qp/2p1p1p1/3p4/7Q/2PB4/P1P2PP1/R2K3R b - -|g7c3 h4h7|567|ay
0SAsQ|2k1r1nr/ppp1n1R1/1b1p3p/5q2/8/1PN5/PKPBQ1PP/R7 b - -|e7d5 e2e8|567|af
0Y9Q3|4r1k1/pp3pp1/2p4p/3p1P2/N2b4/1P5Q/P4PPP/2R1q1K1 w - -|c1e1 e8e1|567|ay
06IWX|r4rk1/ppp2ppp/1B1p2q1/8/4P3/1BP2P1b/PP3P2/R2QR1K1 w - -|g1h2 g6g2|567|a
0oDuo|r6k/pp4p1/2b3Bp/4n1q1/3pQ2b/P4R2/1PP3P1/5RK1 b - -|c6e4 f3f8 a8f8 f1f8|567|b
1DhaZ|r1b1k2r/pppp1pp1/5q1p/n1b1p3/2B1P3/2NP4/PPP2PPP/R2QK1NR w KQkq -|c3d5 f6f2|568|ax
1G01F|3N4/R6p/3p1kp1/2nb1p2/5P2/2K2B1P/6r1/8 b - -|d5f3 a7f7|568|a
1RGlZ|5r2/4p2k/p1R3pp/1p2b3/6PP/4n2K/PP6/3Q4 w - -|d1d3 f8f3|569|a
178dP|1kq5/4RQ2/p2p1p2/1p1P2pp/8/5P2/PPr3PP/1K6 w - -|e7e8 c2c1|569|a
0Q5LE|r5k1/1b2bppp/p7/qp1PQ3/8/PB6/2P2PPP/4R1K1 b - -|e7f6 e5e8 a8e8 e1e8|569|bdm
1VSxW|3rr1k1/1b3ppp/pQ6/3p1P2/3P2n1/2N3q1/PP2R1B1/R5K1 b - -|e8e2 b6d8 e2e8 d8e8|570|bfy
0Bgxf|r1b2rk1/pp3ppp/5b2/2P5/3pQ3/3B1N2/1PPK1PPP/q2R3R b - -|a1b2 e4h7|570|ay
0P1Wt|r3k2r/4bpp1/p1p1p1p1/2Ppq3/6Q1/2P1B3/PP3PPP/1R2K2R w Kkq -|e1g1 e5h2|570|ay
1ZhRy|2kr2r1/ppp1p1b1/4R2p/q5p1/2Q2B2/3P4/PPP2PPP/4R1K1 w - -|f4e5 a5e1|570|afy
0H2XQ|N1b1k2r/1q2ppb1/p1np2p1/8/Q3PP1p/4BN1P/PPP3P1/1K1R2n1 w k -|e3g1 b7b2|571|a
11RJ0|r1bqkbnr/ppp2ppp/3p4/8/3pP3/1B3Q2/PPP2PPP/RNB2RK1 b kq -|c7c5 f3f7|573|ax
0aDmr|3qk2r/p2bnpp1/1p2p2p/4P1N1/3PB3/2r5/P4QPP/1R3RK1 b k -|h6g5 f2f7|573|ax
03Hed|1r3r1k/1b5p/p1qbBnp1/4pNB1/3p4/7Q/PP3PPP/R4RK1 w - -|h3h6 c6g2|573|ay
0bh1x|r4rk1/ppp4p/3b1p2/4q3/4P1p1/8/PPPBQPPP/R4RK1 w - -|d2c3 e5h2|573|ay
0LN5x|r4rk1/p4pb1/1p1Np1p1/1P1bP1qp/8/B7/P3QPPP/2RR2K1 w - -|d1e1 g5g2|573|ay
1kGA0|r1bqkbnr/1pp2pp1/p1np3p/3Q4/2B1P3/2N2N2/PPP2PPP/R1B1K2R b KQkq -|g8f6 d5f7|574|ax
05Kna|r3r1k1/6pp/2p3q1/pp6/4b3/4B2P/1PP2PP1/R2QR1K1 w - -|c2c3 g6g2|574|ay
1BTCm|r3r1k1/pp3ppp/2pb4/3p1q2/5P2/1PB1P1Q1/P2P2PP/R4RK1 b - -|e8e6 g3g7|574|ay
0u4pW|r4rk1/pp3ppp/8/3qp3/Q7/2BP1bP1/PP2nPBP/R4R1K w - -|g2f3 d5f3|574|ay
0f11n|r4rk1/1pq2ppp/p3b3/2b1P1N1/4Q3/8/1BP2PPP/R4RK1 b - -|h7h6 e4h7|574|a
0FiCr|7k/pp3p1p/2q2QnB/2pr4/P4P2/6P1/1PP4P/4R1K1 b - -|c6f6 e1e8 g6f8 e8f8|575|b
1FEC8|8/1kp5/ppn5/8/8/R7/P3K3/8 w - -|a3b3 c6d4 e2e3 d4b3|575|g
0gIo1|r1b1k2r/p4pb1/2p1pqpp/3n4/7P/2NBB3/PPPQ1PP1/2KR3R w kq -|c3d5 f6b2|575|a
0oJYc|r3k2r/ppqn1pp1/2p1pn2/8/NPPP2b1/P3BNb1/4B2P/R2Q1RK1 w kq -|h2g3 c7g3|575|ay
1XCc0|r3k1nr/pbpp1pb1/1p5p/4n1pP/P3q3/1PB2N2/2P1BPP1/RN1Q1RK1 w kq -|f3e5 e4g2|575|ay
116H6|2R5/p4pp1/8/3P1kP1/1P6/P1p3n1/8/6K1 w - -|c8c3 g3e2 g1f2 e2c3|575|g
0stHT|r1bqkb1r/2pp1ppp/p1n5/1p1nN3/8/5Q2/PPPP1PPP/RNB2RK1 b kq -|d5b6 f3f7|575|ax
1jXNc|1k1r3r/pp3pp1/2p3b1/3Pp1QN/4P3/2P4P/PP3qB1/2KR3R b - -|h8h5 g5d8|575|af
1BLbS|6k1/pB2pp2/4b1pB/q3b3/8/2N2Q2/PP3PPP/3r2K1 w - -|c3d1 a5e1|576|a
1kfCR|r1r2k2/p3ppb1/1pR1b2p/8/P2PN2P/4P3/4P1B1/2R3K1 b - -|e6d5 c6c8 a8c8 c1c8|576|bd
1LfDh|r1b1k2r/1pqp1ppp/p1n1p3/8/4P1n1/1NNBQ3/PPP2PPP/R4RK1 w kq -|e3e2 c7h2|576|ay
0sV7W|1r4k1/4N1np/p2r2p1/2p5/2P1p3/5RPP/P4R1K/8 b - -|g8h8 f3f8 b8f8 f2f8|576|bd
04dO2|r1b1kb1r/ppp3pp/2np1p2/4q3/2BNP1nP/8/PPP2PP1/RNBQ1RK1 w kq -|d4c6 e5h2|577|a
0PenU|r1q2rk1/1b3pp1/p1p1p2p/1p1pPn2/1PnP2P1/2PQBN2/5P1P/RB2R1K1 b - -|f5e3 d3h7|577|a
0Q172|5r1k/p3Q1pp/8/8/5q2/1P2N3/P5PP/3R3K w - -|d1d7 f4f1 e3f1 f8f1|578|bdm
1bUDF|1r4k1/1p3ppp/p5b1/P3Q3/1Bp5/2P4P/2q2PP1/4R2K b - -|b8a8 e5e8 a8e8 e1e8|578|bdm
0Uz0H|3r2k1/p5p1/3q1pB1/1p1b4/5P2/1P5P/P3Q1P1/4R2K b - -|d6f4 e2e8 d8e8 e1e8|579|bm
141Kq|6k1/1R3pp1/1p2b2p/1P2p3/2n1B3/6P1/2P2PKP/r7 b - -|a1e1 b7b8 e6c8 b8c8|579|b
0OMrg|k3r3/pp5p/8/3p2p1/8/2P2P2/P1P2qPP/2B2R1K w - -|f1f2 e8e1 f2f1 e1f1|580|bdg
0LDjm|2KQ4/8/2P1k2p/3q1p1P/6p1/8/8/8 b - -|d5d8 c8d8 g4g3 c6c7 g3g2 c7c8q|580|n
1lMe6|2kr1bnr/Bpp2ppp/8/4p3/4P3/2NB1n2/PPP2P1P/2KR3R b - -|b7b6 d3a6|580|a
0lF9z|7R/5p2/4rk2/8/5K2/8/8/8 b - -|e6b6 h8h6 f6e7 h6b6|581|iA
0oKf4|5r1k/6pp/p3p3/1p1pQ3/4r3/2P5/PP3qPP/3RR2K w - -|e1e4 f2f1 d1f1 f8f1|581|bdm
06pu4|2r2rk1/1b1nqpp1/p1p1p2p/1p2P3/3PQ3/3B1N2/PP3PPP/2R2RK1 b - -|d7b6 e4h7|581|a
0SJrq|r1bqr1k1/ppp2ppp/4pn2/8/7Q/B1PB4/P1P2PPP/R4RK1 b - -|f6d5 h4h7|582|ay
01o70|8/8/q7/P7/1K6/1N6/4k3/8 b - -|e2d3 b3c5 d3d4 c5a6|582|g
1c4KH|2R3k1/5p2/p3p1p1/4Q2p/1p6/4Nq1P/PP1r4/6K1 b - -|g8h7 e5h8|582|a
0y5iE|7k/r6p/pq6/5Q2/8/1P2P1PP/P4PK1/8 b - -|b6c7 f5f8|582|a
0xMbK|8/p5k1/6p1/4p1P1/4p1P1/1P2R3/n7/3K4 w - -|e3e4 a2c3 d1c2 c3e4|582|g
1h8be|1b4k1/r3Bpp1/p3b2p/1p6/4BPn1/1P2P3/P5PP/3R2K1 b - -|a7e7 d1d8 e7e8 d8e8|582|bg
0vTu1|r3k2r/ppq2pp1/4p1p1/3p4/6Q1/3BP3/P1P2PPP/1R3RK1 w kq -|c2c4 c7h2|582|ay
1WwsC|1k2r3/3r1p1p/pp6/2b5/5P2/6P1/PPP4P/1K1R1B2 w - -|d1d7 e8e1 d7d1 e1d1|582|bdg
01YDB|8/6p1/4k1N1/5R1P/4n1PK/8/5P2/r7 w - -|f2f3 a1h1|583|a
1hfX7|8/8/8/4q1P1/1p6/k5Q1/P6K/8 b - -|e5g3 h2g3 a3a2 g5g6 b4b3 g6g7 b3b2 g7g8q|583|n
1SklX|4r3/3R1ppp/kp6/8/8/2P5/P2p1PPP/6K1 w - -|g1f1 e8e1|584|aA
0voaB|8/p1p1bkpp/2Q5/5p2/4p1q1/2N1R1Pb/PPP2P1P/R1Br2K1 w - -|c3d1 g4d1 e3e1 d1e1|584|by
1ABYz|r1b1k2r/pp1p3p/4pppb/q7/3nP1Q1/5N2/PPPN1PPP/R3KB1R w KQkq -|f3d4 a5d2|584|a
0sJMR|r2q1rk1/ppp1nppp/1b6/4n3/2B5/2P4R/PPQB2PP/RN5K b - -|e5c4 c2h7|584|ay
1mY2q|8/5p1p/6p1/Pp2p3/1Prk4/1R3P1P/3K2P1/8 b - -|f7f5 b3d3|584|aA
0bFMn|8/8/2kp4/1p2p3/1P3P2/4K3/2P5/8 w - -|f4e5 d6e5 e3e4 c6d6|585|vz
192Ex|r1b2rk1/pp3ppp/1qnpp3/4P1N1/2BPQn2/2N4P/PPP2PP1/R4RK1 b - -|b6d4 e4h7|585|ay
1a7F5|1r3r1k/pq4pp/5b2/3R4/Q7/1P2P3/P4PPP/3R2K1 b - -|f8d8 d5d8 b8d8 d1d8 f6d8 a4e8|585|cd
0z0Ky|4r1k1/1R3p1p/2r3pK/3n4/p5P1/8/P5P1/8 b - -|e8e2 b7b8 c6c8 b8c8 e2e8 c8e8|585|c
0kkAT|r3r2k/p1q2p1P/2bpnPQ1/8/1pp1P2N/7R/PPP3BP/1K5R b - -|f7g6 h4g6|585|ay
0aiC6|4r1k1/ppp2ppp/1q4b1/8/Q2N4/2P2Bn1/PP3PPP/R5K1 b - -|g3e4 a4e8|585|afy
0RSub|r3r1k1/6pp/2p3q1/1pB1p3/pP1p3P/8/P1P2QP1/5RK1 b - -|e8e6 f2f8 a8f8 f1f8|585|bmy
0tQGO|r5k1/pRp1rppp/6q1/2Pp4/3PP2n/P4P1P/2Q3P1/2B2RK1 w - -|c2b1 g6g2|585|ay
0OuUx|6k1/1R4pp/3pK3/1P6/pr3P2/6P1/7P/8 b - -|a4a3 b7b8|585|aA
0A9gt|3r1rk1/1bp1bppp/p7/1p2P3/8/1nP1B3/PP2RPPP/RN4K1 w - -|a2b3 d8d1 e2e1 d1e1|585|by
083nr|3rr1k1/pbq1bppp/1p3B2/2pp4/5N2/1P1P1BP1/P1P1QP1P/R3R1K1 b - -|e7f6 e2e8 d8e8 e1e8|586|bd
0otm9|r2qk2r/ppp1p2p/4Pnp1/3NQ3/3p4/3P4/PP1K2PP/n5NR b kq -|f6d5 e5h8|586|af
0e0Nq|r4knr/1p1Qp1b1/pq2P1pp/2B2p2/5P2/2N5/PP3P1P/2KR3R b - -|b6c5 d7d8 a8d8 d1d8|586|bm
0XMCN|8/5pk1/5npp/1P6/1PBNq3/6Pb/1Q3P1P/6K1 w - -|f2f3 e4e1 c4f1 e1f1|586|b
155Vt|2b5/5N2/5pp1/pk1p1p1p/3P1P1P/2K1P1P1/8/8 b - -|a5a4 f7d6 b5b6 d6c8|586|g
1AiZH|5rk1/pp1b1rp1/2nb3B/3p2QN/4p3/1P6/P5PP/3RRq1K w - -|e1f1 f7f1 d1f1 f8f1|586|by
0WoUZ|8/7p/8/7P/5k1K/1P6/P6R/3r4 w - -|h2c2 d1h1 c2h2 h1h2|586|bA
0kOjZ|Q7/6pk/6p1/8/3bp3/4r1Pp/7P/5RK1 w - -|f1f2 e3e1|586|ah
091Hn|6k1/R5pp/5p2/8/1rpPNn2/7P/5PP1/5K2 w - -|g2g3 b4b1|586|a
0IJeP|6k1/1bR2p2/p4P2/5Bp1/p5P1/4b1K1/PP1r4/8 b - -|b7d5 c7c8|587|a
0kWWY|rn2kb1r/1bqp2p1/p1p1p3/1p2PpN1/2PP2p1/2NB4/PP3PP1/R1BQ1RK1 w kq f6|e5f6 c7h2|587|a
0bZIT|8/5p2/7p/2k5/q1p5/P1R4P/5K2/2R5 b - -|f7f5 c3c4 a4c4 c1c4|587|gC
17VOr|rnbqkb1r/pp1p1ppp/8/2pQP3/2B5/8/PPP2PPP/R1B1K1NR b KQkq -|f8e7 d5f7|588|ax
0wivj|4k3/8/2pp4/Q6p/3PP2r/6pb/PPP2rP1/6RK w - -|g2h3 h4h3|588|aC
0nJ9R|r3r1k1/ppp1qpp1/2N4p/2bp4/3Q1P2/2P1P1R1/P1P3PP/R1B3K1 b - -|b7c6 d4g7|588|ay
1RtHo|3nk3/1p3p1R/p1PBp3/3p4/3P4/r7/2K5/8 b - -|a3a4 h7h8|588|a
0Nhk6|rn3rk1/ppq3pp/2pb1p2/3p4/3Pb1Pn/2P2N1P/PP1NBP2/R2Q1RK1 w - -|f3h4 d6h2|588|a
1kG9Q|r1bqk2r/pppp1pp1/2n4p/4p2Q/2B1n2N/2PP4/PP3bPP/RNB2K1R b kq -|f2h4 h5f7|589|ax
0swB6|2kr3r/ppp2ppp/2nb4/4q1Nb/8/4P2P/PPPBBPP1/R2Q1RK1 w - -|e2h5 e5h2|589|a
1j3Dm|8/6Rp/p4p2/4p3/8/P1RbkP2/r5PP/6K1 w - -|g7f7 a2a1 c3c1 a1c1|589|b
02Lqe|3r2k1/5ppp/R2R4/p3r3/8/1P4P1/5P1P/6K1 b - -|d8d6 a6a8 d6d8 a8d8 e5e8 d8e8|589|cdA
1eyou|r2qkbnr/1p1bpppp/p7/2p1p3/P1B1P3/1QPP4/1P3PPP/RNB1K2R b KQkq -|a8b8 c4f7|589|ax
1Oo8z|5b2/1q3k2/p2B1p2/2p2b2/1PN3pr/2P5/P4P2/R2QR1K1 w - -|d6f8 h4h1|589|a
0GrDt|r1b1k2r/ppqp1ppp/4p3/2b5/2BnP1n1/2N2N1P/PPP1QPP1/R1B2RK1 w kq -|f3d4 c7h2|589|a
0N3t2|5rk1/p3bppp/1p1ppn2/q5P1/3QNP2/1P2P2P/PBr5/R4RK1 b - -|f6e4 d4g7|590|ay
1Wbxl|8/8/p2p4/P1pP2KP/1pP5/1k6/8/8 b - -|b3c3 h5h6 c3c4 h6h7 b4b3 h7h8q|590|nz
00Flp|r2q1rk1/ppp2ppp/2n5/3p2N1/3P4/1B5P/P1Q1bPP1/R1B2RK1 b - -|e2f1 c2h7|590|ay
00Cfq|6k1/ppR2pp1/4p1p1/4P1N1/3r2P1/1P4K1/P6r/8 b - -|h2e2 c7c8 d4d8 c8d8|591|b
09mHi|r4rk1/3qbppp/b1n1p3/pN1pP3/1p1P4/3Q4/P1BB1PPP/2R2RK1 b - -|c6d4 d3h7|591|ay
0zOse|rn5k/5qpp/p2rp3/1p1N4/3PQ3/3B3P/PP3PP1/4R1K1 b - -|d6d5 e4h7|591|ay
1lEW8|r3k2r/ppp2ppp/3b1n2/3pq3/8/1P1BPQ2/P1P2PPP/1RB2RK1 w kq -|c1b2 e5h2|591|ay
0X29P|4r1k1/Q5p1/8/7p/8/1P6/KBP5/5q2 b - -|f1f3 a7g7|591|a
0olj6|r3kb1r/p4ppp/2p5/n5q1/7N/3B3b/PPPP1P1P/RNBQ2KR w kq -|h4g2 g5g2|592|ay
1GMnb|4rrk1/4q1pp/1p3pb1/p1npP3/P2B2P1/2Q4P/1P2BP2/R3K2R w KQ -|e5f6 e7e2|592|a
17mJ2|r2qkb1r/1pp2Bpp/p1np1n2/8/3pP3/1Q3b2/PPP2PPP/RNB1R1K1 b kq -|e8e7 b3e6|593|a
1PK7g|rn2r1k1/pbp1p2p/1p1q2p1/4bp2/8/3P3P/PPPBBPP1/R1Q2RKN w - -|c2c3 e5h2|593|a
0U9aD|8/2b3k1/4ppp1/p2p4/1P1N4/P1P5/5PK1/8 b - -|e6e5 d4e6 g7f7 e6c7|593|g
1JhXD|3r2k1/5pp1/Q6p/3q4/P1p5/4P3/5PPP/5RK1 w - -|f1c1 d5d1 c1d1 d8d1|593|bdm
1WhMc|r3kbnr/pp1n1pp1/4p1p1/3pP3/3P3q/8/PP2BPPP/RNBQ1RK1 w kq -|b1c3 h4h2|593|ay
0kHZf|8/1p6/p7/8/3P1p2/1P4k1/1P6/5K2 b - -|f4f3 d4d5 g3f4 d5d6 f4e5 d6d7|594|nuz
0UXlD|r3k2r/pQ2pp1p/6p1/8/3q4/P7/1P3nPP/RN3R1K w kq -|f1f2 d4d1 f2f1 d1f1|594|b
1Txju|2Q5/5ppk/1B5p/4p3/1P2P3/8/1q3PPP/R5K1 w - -|c8c7 b2a1 c7c1 a1c1|595|bdf
1G0ox|3r4/p1p2pkB/1bp1qn2/3r2B1/8/2P5/PPQ2PPP/4R1K1 w - -|e1e6 d5d1 c2d1 d8d1 e6e1 d1e1|595|cy
1IzB8|2rq1rkb/1b1n1p1p/1p3Pp1/p1ppp1P1/4P1N1/2PPBR1P/PP1NQ3/R5K1 b - -|d5e4 g4h6|595|a
07OpV|3r2k1/pp3ppp/2r2n2/Q4b2/8/KPN5/P1q3PP/R4B1R b - -|c2c3 a5d8 f6e8 d8e8|595|bfy
0bD5B|r2q1rk1/p2nbpp1/1p2p2p/2p1P3/3PQ3/2N3P1/PP3PP1/1BR1R1K1 b - -|c5d4 e4h7|596|a
13Vbp|3r4/2q2pk1/p3rn1p/1p1B2p1/1P6/P2Q2P1/6PP/2R4K w - -|c1c7 e6e1 d3f1 e1f1|596|bd
03eid|r3kb1r/ppp3p1/2nq1np1/3p4/2PPp3/8/PP2BPPP/RNBQ1RK1 w kq -|c4c5 d6h2|596|ay
02qfr|8/4Rpk1/Rp1p1rp1/2p3r1/P1P5/3P4/2P4P/6K1 w - -|g1h1 f6f1|596|aA
1ImWR|rnb2rk1/pp3ppp/8/3P4/4Q3/2qB4/P3KPPP/R5NR b - -|c3a1 e4h7|596|ay
1lXDf|4rrk1/5p1p/p2P4/4n1N1/5R1Q/6PK/PP2q2P/8 b - -|e5g6 h4h7|597|a
0M8lk|r4rk1/p4ppp/1ppb1qn1/3p4/3P4/2PQ1P1P/PPBB1PR1/2KR4 b - -|g6f4 d3h7|597|ay
0Pd4W|2r2r1k/3bR2p/pq4p1/1p1B4/2p4Q/P2n4/1P3PPP/3R2K1 b - -|d3f2 h4h7|597|ay
1WK2C|r2qk1nr/ppp2ppp/2np4/8/2BPPQ1b/8/PPP3P1/RNB2K1R b kq -|c6d4 f4f7|598|ax
0NNR1|r4rk1/p4ppp/b1p1pq2/3n2N1/4Q3/5N2/PPP2PPP/3RR1K1 b - -|h7h6 e4h7|598|a
0hwpS|r4rk1/p4ppp/3b4/1N2pq2/2Ppn3/8/PP1B1PPP/2RQ1K1R w - -|b5d6 f5f2|599|a
0t4qp|r2qkb1r/1p1b2pp/p2PpN2/4B3/8/8/P4PPP/R2Q1RK1 b kq -|g7f6 d1h5|599|a
005Ep|5kr1/ppR3p1/3R3p/8/1r1n4/8/1P3PPP/2K5 b - -|d4b5 d6d8|599|a
0XKS1|r2q1rk1/pp3pp1/2b2n1p/3p2NB/1b1P4/2N1B3/PPQ2PPP/2R1R1K1 b - -|f6h5 c2h7|599|a
0HMqc|6k1/2R2p2/p5p1/3pBq1p/P2PP3/3b3P/3r1PPK/8 b - -|f5f2 c7c8 g8h7 c8h8|599|b
1gp1i|r4rk1/pb2bppp/1p2p3/4P3/2q2P2/5Q2/PP4PP/R1B2R1K w - -|f3b7 c4f1|600|afy
13J8X|r3k2r/1bp1b1p1/ppqp1pp1/4p3/5P2/1P2P1N1/1BPP2PP/R2Q1RK1 w kq -|f4e5 c6g2|600|ay
0FvQ7|3r4/4p3/4k1p1/1p2Pp1p/5P1P/1P1p4/6P1/3R2K1 b - -|e6d5 d1d3 d5e4 d3d8|600|iA
1UU34|r2q1rk1/p3bppp/4p3/np1pN3/2pPnP2/2P1P2Q/PPBNbRPP/R1B3K1 b - -|e4f2 h3h7|601|ay
1ZjCc|r1b2rk1/pp3ppp/2p1p3/4P1q1/8/3Q4/PB3PPP/2RR2K1 b - -|f8d8 d3d8 g5d8 d1d8|601|bd
1U1Cv|1Nq4k/ppr3pp/8/3n1p2/P1QP4/1R2P3/5PPP/1R4K1 w - -|c4d5 c7c1 b1c1 c8c1|602|bd
1a0AD|6k1/p4ppp/2p1p3/2PpP3/3P4/4PQ1P/1rq3P1/5RK1 b - -|a7a5 f3f7 g8h8 f7e8|602|bd
1LIrw|4Br2/5P2/1p5k/5Kp1/8/pr6/R7/8 b - -|h6h5 a2h2 b3h3 h2h3|602|b
1YwBw|8/P4Bk1/4Q3/2b2pp1/7K/2P3rP/1P6/6r1 w - -|h4h5 g3h3|603|a
0ibAq|4R3/kp6/p6r/8/1P5p/3n3P/P5P1/4R2K w - -|e1d1 d3f2 h1h2 f2d1|603|g
17Hs7|8/5p2/R3k1p1/1p2P3/3K1P1p/2P4P/p6r/8 b - -|e6f5 a6f6|603|aA
1hw1K|r1b2rk1/ppp1bppp/2n1p3/7q/3PP1n1/P1NBB3/1P2NPPP/R2Q1RK1 w - -|e2g3 h5h2|604|ay
0iMlo|7K/5kP1/8/8/8/8/6q1/8 w - -|g7g8q g2g8|605|aC
0iDuJ|4rrk1/ppp3pp/8/4n1R1/2P2p2/PPN4P/2P3P1/3R2K1 w - -|d1e1 e5f3 g2f3 e8e1|605|jy
00awK|r5k1/2p2Qpp/p7/4b3/8/8/1PP1KR2/2q5 b - -|g8h8 f7f8 a8f8 f2f8|605|bdm
0MmRt|r1b2r1k/2q3pp/p1n5/1pQ4n/3pp3/1BN5/PPP2PPP/3RNRK1 b - -|d4c3 c5f8|606|afy
0rBzm|6k1/6b1/4r3/p1P3pq/2P5/1P4B1/P4PPP/3RR1K1 w - -|e1e6 h5d1 e6e1 d1e1|607|bf
0A0WE|1r4k1/5ppb/p6p/qp1QP2P/5bP1/P1P2B2/1K6/3R4 b - -|a5a4 d5d8 b8d8 d1d8|607|bdm
0X99s|2r1rnk1/6b1/3pbpP1/qp1p2p1/3P2P1/1PN2PKR/P1B4Q/7R b - -|a5c3 h3h8 g7h8 h2h8|608|bmy
10TDQ|5r1k/1q5p/p2Q2p1/1pp2r2/2Pb1p2/P2P3P/1P1B2P1/1R3R1K b - -|f5h5 d6f8|608|afy
0ZmbC|4k3/R2n2Bp/3bp3/8/7P/1K6/8/8 w - -|a7a6 d7c5 b3c2 c5a6|608|g
0roxk|r2q1b1r/1pp2kpp/2n1bn2/p3p1N1/1P2p3/1QP5/P2P1PPP/RNB1K2R b KQ -|f7e7 b3e6|608|a
0B8Tz|8/1p6/p1p5/2Pp4/1P6/P1P2p1k/2R3pp/7K w - -|c2g2 f3g2|608|an
1NA73|3nk3/5p2/3K1Pp1/3N2P1/8/8/8/8 b - -|d8e6 d5c7 e8f8 c7e6|609|B
0dCxJ|r2r1bk1/p1q2ppp/1n2p3/1P6/P1p1Q3/4PP2/2BB1P1P/3R1RK1 b - -|c4c3 e4h7|609|ay
1X3G4|r5k1/1p3ppp/p7/2rB4/P4P2/8/1PP3PP/3R2K1 b - -|a8d8 d5f7 g8f7 d1d8|610|j
1L3zv|7k/1q3ppp/p1b5/n2nP3/1B1Q4/1P4RP/P1r3BK/8 b - -|d5b4 d4d8 c6e8 d8e8|611|bg
1L3PX|6k1/q4ppb/p7/1p1R3P/5r2/P1P1nB1Q/4K1P1/8 b - -|e3d5 h3c8|611|ad
0jNYY|2k5/1pp2rp1/p6p/8/P2Pp2P/B2b4/P2P2P1/R3Kr1R w KQ -|h1f1 f7f1|611|a
1SxTK|1k1r4/ppp2p2/1b3Q1p/nP4p1/Pq1r4/5B1P/6P1/2R2R1K b - -|d4f4 f6d8|612|af
1YDhj|r1bqkbnr/pp1np1pp/2p2p2/3p4/2PP3B/4P3/PP3PPP/RN1QKBNR b KQkq -|g7g5 d1h5|612|a
0tVTa|3r1rk1/pp2n1p1/5p1p/7P/2P2PR1/6Q1/P2qPPB1/R3K3 w Q -|e1f1 d2d1 a1d1 d8d1|612|bdm
03vYt|1r4k1/3q1pPp/3Pr3/p2B4/P5P1/1p1P3P/1P3Q2/5RK1 b - -|d7d6 f2f7|612|a
1LF8k|8/5Qpk/2Nbp2p/1r1p4/8/P1n1B2P/5PP1/5qK1 w - -|g1f1 b5b1 e3c1 b1c1|613|b
0LSuK|8/4kR2/p3p1p1/3pN1p1/3P2P1/Prr4P/6K1/8 b - -|e7d6 f7d7|613|a
0YWBc|5k2/2r2pQ1/p1P1qP2/1p6/1P6/P5P1/6KP/8 b - -|f8e8 g7h8|613|a
12AwL|5k2/2p4p/p1R1n1p1/1p2N3/3P4/qPP5/P2bRPPP/6K1 w - -|e2d2 a3c1 d2d1 c1d1|613|bdg
1kjGu|6k1/1R3ppp/4p3/1N6/8/2n1PK2/3r2PP/8 b - -|d2b2 b7b8|613|ad
0Slfr|k7/P5p1/5p2/1K5p/2p5/1p1n2P1/1P6/3R4 w - -|b5c4 d3b2 c4c3 b2d1|613|g
0bEJD|r2qkb1r/pp1b1pp1/3p4/1BpQP1p1/4P3/8/PPP3PP/R1B2RK1 b kq -|d7b5 d5f7|613|ax
1QTHQ|r1b1kn1r/ppq1ppb1/2p4p/P2p4/2BPP1nN/2N2Q2/1PP2PP1/R1B2RK1 w kq -|e4d5 c7h2|614|a
1M9t4|rn1qk2r/pp3ppp/5n2/b1p5/2B1P1b1/1NP1BQ2/PP4PP/RN2K2R w KQkq -|f3f2 d8d1|615|a
1CNhF|r2q1rkb/1b1n1p1p/4pPp1/2ppP3/p5N1/P2P1R1P/1BP1B1P1/R1Q3K1 b - -|d5d4 g4h6|615|a
1jFE7|3r2k1/ppp2ppp/4bq2/8/6N1/P1P5/1PP1QPPP/4R1K1 b - -|e6g4 e2e8 d8e8 e1e8|615|bdm
0NMAC|2kr3r/Rbpq1p2/1p1pp1pp/1p1PP3/8/2N5/1PP2PPP/Q3R1K1 b - -|d6e5 a7a8 b7a8 a1a8|615|bm
1ITnp|5k2/5pp1/1p2p2p/3p4/3P4/2n1P2P/5PP1/5RK1 w - -|f1c1 c3e2 g1f1 e2c1|615|g
1lb7I|5r2/5p1k/8/P3ppqp/1Q6/1P2R3/5PPP/2R3K1 w - -|e3g3 g5c1 b4e1 c1e1|616|bf
0s80I|1K6/1P1n2pk/7p/4n2P/3r4/8/P7/1RR5 w - -|b8a7 d4a4|616|a
0KcR3|Q4k2/8/5q1p/8/2B5/P7/KPP2r2/8 b - -|f8g7 a8g8|616|a
0X11e|1k6/p1p5/P2p2p1/1Pp1p1q1/4P3/1QP1bP2/3r4/1K2R3 b - -|g5g2 b3g8|616|a
1bzcd|1R6/pp3p2/2p3k1/3p4/3P1K1b/2P3r1/PP6/8 b - -|g3g2 b8g8 g6f6 g8g2|616|i
0zJoP|2rr2k1/pbp2pp1/1p2pb1p/3qn3/3P1B2/2PB3P/PP3PP1/R2QR1K1 w - -|f4e5 d5g2|616|ay
0YAx3|8/R5p1/7p/5k2/p3n3/8/2P1K1PP/8 w - -|a7a4 e4c3 e2e3 c3a4|616|g
0CwF4|6k1/p4p1p/5Qp1/4p3/3b4/P5P1/2r2PKP/8 w - -|g3g4 c2f2 f6f2 d4f2|617|g
0ZjXS|r2k2n1/8/1q1p4/2pPpQ2/p1P1P1B1/Pp6/1Pn5/1K6 b - -|b6c7 f5f8|618|a
0gyWd|r1b5/pp1k1q1p/3p4/1Np5/8/8/PPPQ1n2/1K2R3 b - -|f2g4 d2d6|618|a
0xkXs|6k1/pp3p1p/8/3n1p2/5P2/P2B3P/1P6/5K2 w - -|d3f5 d5e3 f1f2 e3f5|619|g
1YojF|3r1rk1/1p3pp1/p1nb4/2p3Qp/P5P1/q1P2NP1/4PPB1/2R1K2R w K -|g5h5 a3c1|619|af
0O0C6|r1b2nkQ/1p2r1p1/1q2p1p1/p2pP1N1/3P4/2P5/PP5P/1RB2R1K b - -|g8h8 f1f8|620|afy
0b4UC|rn1qkbnr/pbpp1ppp/1p2p3/8/2P3P1/2N5/PP1PPP1P/R1BQKBNR w KQkq -|f2f3 d8h4|621|a
0zxzU|2b1rR1k/2p4r/p1p4Q/3p3P/3P4/2P5/PP4P1/6K1 b - -|e8f8 h6f8|621|a
1g6qH|7k/p3N2p/1p1p4/2r1nB2/4P3/2P3p1/PP3r2/1K5R b - -|g3g2 h1h7|622|a
02LWp|rr6/Q4Rp1/k3p2q/2Bp4/P6p/7P/2P3P1/6K1 b - -|a8a7 f7a7|622|a
1Ki4P|5b2/1pp4k/p6P/3pn1Q1/8/2P2bP1/PP5K/3B4 w - -|d1f3 e5f3 h2h3 f3g5|622|g
0kzhn|2r2rk1/1p3ppp/p2qp3/5b2/P1Bn2n1/2NP1N1P/1PP1QPP1/R4RK1 w - -|f3d4 d6h2|622|a
0qeqt|8/ppp1ppk1/2q3p1/3NP3/3n1PP1/3Q4/PPP4r/2KR4 w - -|d3d4 c6c2|622|a
1Zvna|3q3k/p1R3bp/1p1pQ1p1/n7/3P4/P1N1P3/1P4PP/6K1 b - -|d8c7 e6e8 g7f8 e8f8|622|b
0zMcv|8/6k1/3b3p/8/N1p4P/5R2/1P1r2P1/2R4K w - -|c1c4 d2d1 f3f1 d1f1|623|b
0pzFJ|5r1k/p1q4p/5b2/5B1Q/8/P5P1/1r3P1P/3R2K1 b - -|c7c5 h5h7|623|a
1dqus|1k1r4/p1p5/1p1b4/3N1b1Q/2P5/1B4P1/PP3PP1/K1qRr3 w - -|d1c1 e1c1|623|ad
1Q7J9|4n1k1/1q3pQp/p1r1p3/1b2B3/4P3/1P3PP1/P6P/2RR2K1 b - -|e8g7 d1d8 g7e8 d8e8|623|b
098RM|rnbqkbnr/ppppp2p/6p1/5P2/8/8/PPPPBPPP/RNBQK1NR b KQkq -|g6f5 e2h5|624|a
0wcYC|4rrk1/ppqn2pp/2pp4/4pnN1/2P1Q1P1/3P4/PP3PBP/R4RK1 b - -|f5h4 e4h7|624|ay
0Ve3f|8/ppb3k1/8/6p1/1P2N1Pp/P4R1K/r6P/8 w - -|e4g5 a2h2|625|a
0KBXr|r2qr1nk/pppbp1bp/2np2p1/5pN1/3P1B2/2P1P2P/PP1NBPP1/2RQR1K1 b - -|e7e5 g5f7|626|ae
1Dlo5|7k/1R6/8/6R1/5p2/7P/6PK/2rr4 w - -|g5a5 d1h1|626|aA
0KQ44|r2q1rk1/ppp1bppp/2n2B2/5Q2/3P4/2NB3P/PPP3P1/R3R1K1 b - -|e7f6 f5h7|626|ay
1jdLn|rnbqk2r/p2pbppp/8/1ppQP2n/6P1/1B3N2/PPP2P1P/RNB1K2R b KQkq -|b8c6 d5f7|626|ax
07wl3|5r2/p3p1kp/3p2p1/2p2r2/1nq5/5PQ1/2BR2PP/5R1K w - -|c2f5 c4f1|626|af
00A9Q|2rq1rk1/1p3p1p/p1pn2p1/P2p4/1P1PnP2/3NP3/5PBP/R1Q3RK w - -|d3c5 e4f2|627|aey
1etPl|8/R7/8/PP6/8/1k6/3r4/K7 w - -|a7c7 d2d1 c7c1 d1c1|627|bA
1FeKG|r1bq1r1k/1pp1bp2/2n1pn1p/6NP/3P4/pPNB2Q1/P1P3P1/2KR3R b - -|f8g8 g5f7|627|ay
1hiKu|3n2k1/ppp4p/4p1pK/5p2/1PP2P2/P5P1/1B2P2P/8 w - -|e2e3 d8f7|627|a
0mNWo|8/8/5pK1/8/4k2P/8/8/5n2 b - -|e4e5 h4h5 e5e6 h5h6 f1g3 h6h7|628|nuB
1BBK5|r1b3rk/ppp2p2/2npq2p/2b1p3/4Pp1B/3P1NPP/PPPQBP1K/R4R2 w - -|g3f4 e6h3|628|a
1Vk3b|3r2k1/5ppp/4pb2/5P2/2qPQ3/2P3P1/1r1B1R1P/4R1K1 b - -|e6f5 e4e8 d8e8 e1e8|629|bdm
1GP2S|2kr3r/pp1nbp1p/2Q1pp2/2P5/3q1B2/3B4/PP3PPP/R3R1K1 b - -|b7c6 d3a6|629|a
04Mpq|r2k3r/p1p1qp1p/1p1p1p2/1B2P3/8/2P2Q2/P1P3PP/1R5K b - -|f6e5 f3a8|629|af
1eo8j|8/8/7k/5K1P/5P2/1r6/1p6/1R6 b - -|h6h5 b1h1 b3h3 h1h3|629|bA
070Zi|8/4q1p1/3k1p1p/5Q1P/4PKP1/8/8/8 b - -|e7e5 f5e5 f6e5 f4f5|630|C
1CCpZ|R7/2pk1p1r/1p1b1Bb1/p6p/2PN4/6P1/P4P1P/6K1 b - -|g6e4 a8d8|630|a
1ZjJY|1n3rk1/1b2ppbp/3p1Pp1/q2P1P2/1p2P3/1Np1BQ2/r1P1N2P/2KR1B1R w - -|b3a5 a2a1|630|a
0gFex|r3r1k1/ppp2pp1/3p1B1p/3P4/1bP5/3Q2NP/PP3PP1/R3qK1R w - -|a1e1 e8e1|630|a
09ZcB|6k1/p1r2pp1/4p2p/3p4/2nP4/3B1PP1/7P/1R4K1 b - -|c4d2 b1b8 c7c8 b8c8|631|b
00pCr|6nk/pRQ4p/6p1/5p2/4p3/2b2nP1/q4PKP/5B2 b - -|c3d4 c7h7|631|a
1N4NJ|r1bqkbnr/pppp1ppp/8/4p2Q/2BnP3/3P4/PPP2PPP/RNB1K1NR b KQkq -|d7d6 h5f7|631|ax
0HzhH|5r2/1bk5/1bpp3p/1P4p1/4P3/8/1P1QRrPP/2R4K w - -|b5c6 f2f1 c1f1 f8f1|632|bd
090Fl|r2r2k1/1pq2ppp/p3b3/5p2/1b1B1P2/2N3Q1/PPP3PP/3R1RK1 b - -|b4c5 g3g7|632|ay
1D9ec|r2qkb1r/pp1n1ppp/2p1pn2/4N1P1/2BP3P/2N2Q2/PPb5/R1B1K2R b KQkq -|f6d5 f3f7|633|ax
1361h|2r4k/5p1p/3NpPp1/2r3P1/5P1P/2B5/PPKQ4/6q1 b - -|c8c7 d6f7 c7f7 d2d8 f7f8 d8f8|633|cmq
0RstI|2r2rk1/p2nnppp/1qb1p3/2b3N1/1p6/1N2P1P1/PPQ2PBP/R1BR2K1 b - -|c6g2 c2h7|633|ay
0Qcj1|8/8/8/2p5/1kn5/4P3/2R1P1K1/8 w - -|e3e4 c4e3 g2f3 e3c2|633|g
1SyLB|6k1/6pp/R3P3/1rp5/8/3p2KP/1P3P2/8 b - -|d3d2 a6a8 b5b8 a8b8|633|bA
1eOHo|2r5/4k1pR/4p1P1/pp1pPpK1/8/P7/5P2/8 b - -|e7f8 h7h8 f8e7 h8c8|634|iA
1dKTk|5r1k/1p2R3/p5Pp/8/P3p1P1/1P6/7K/8 b - -|f8g8 e7h7|634|aA
1V8iA|4r1k1/ppp2pp1/2n4p/3Q4/5q2/8/PPB3r1/1K1R4 b - -|e8d8 d5d8 c6d8 d1d8|634|b
0bOw1|5k2/pp2R2p/5pr1/5N2/5Pn1/2P5/PP1B3P/3R3K w - -|d1e1 g4f2|634|a
1i3cJ|r5k1/p1b2ppp/1rpqp3/3p4/3P4/1P2PB2/P3QPPP/R4RK1 w - -|f1c1 d6h2 g1f1 h2h1|634|by
0wA1a|8/6k1/1R4p1/5p1p/r4K1P/6P1/5P2/8 w - -|f4g5 a4g4|635|aA
0XLZV|5k2/Q1p1b1rp/1r3n2/1p1qN3/1P3P2/P7/2P3PP/RNB2R1K w - -|b1c3 d5g2|635|ay
0Cpkq|r1b1k2N/pppp2pp/2n2n2/2q1p3/2B1P2b/2P5/PP1P2PP/RNBQ1K1R w q -|c4e2 c5f2|636|a
1Ive0|rn2k2r/ppp2ppp/3b1n2/4q3/3Np3/7P/PPPPQPP1/RNB2RK1 w kq -|d4b5 e5h2|636|a
1DWp9|7k/pn4pp/2qb4/2p5/1PN3P1/1BPPB3/P6r/R3Q1K1 w - -|c4d6 c6h1|636|a
0p961|3r1kr1/p1p2p2/1pq1pn1R/8/3P4/2P1Q2P/P1P3P1/4R1K1 w - -|h6f6 c6g2|636|a
0TrCT|r1b2rk1/1pb1qppp/1np1p3/p2nP1N1/3P4/P4NP1/1PQ2PBP/R1B2RK1 b - -|f7f6 c2h7|636|ay
01VEo|r3k2r/pp3pp1/2pqpn2/2N3p1/2P5/8/PPP1QPPP/R4RK1 w kq -|c5b7 d6h2|636|ay
0alCZ|8/1p5p/p4kp1/5q2/PP6/1Q3P1P/7K/8 w - -|b3c3 f5e5 c3e5 f6e5|637|C
0MIU4|1r6/1kp5/3p3Q/1p6/3q4/1P3P2/P4nPP/3R1R1K w - -|f1f2 d4d1 f2f1 d1f1|637|bf
1Bqoq|r3k2r/ppp2pp1/2pq4/2b4p/3PP1n1/2P4P/PP2QPP1/RNB2RK1 w kq -|d4c5 d6h2|637|a
1bsGj|r2q1rk1/p1p2pp1/1p2P1np/2nP4/2PQ4/P7/1B2N1PP/R4RK1 b - -|f7e6 d4g7|638|ay
009bn|2kr2r1/ppb2ppp/3qbn2/2Np2B1/P7/2P2Q1P/1PB2PP1/R4RK1 w - -|c5e6 d6h2|638|a
0fRDo|2r2rk1/pp1q2pp/2nb4/2p3QN/2Ppp3/1P4P1/PB3PKP/R4R2 b - -|d7f5 g5g7|639|ay
1DZzv|r3B1k1/2q2ppp/4bb2/p1NR4/P2n3P/4Q3/1PP3P1/2K4R w - -|c5e6 c7c2|639|a
0PDXb|r2q1rk1/p4ppp/1p2p3/2bn4/3N4/2P1B2R/PPQ2PPP/R5K1 b - -|d5e3 c2h7|639|ay
1E3WS|r2q2rk/pp3p1p/8/2p1p3/4p1P1/3P2K1/PPPQ2B1/5R2 b - -|h7h5 d2h6|639|a
0QF6F|1r3rk1/2pQqp1p/5pp1/2bP4/2p1N3/8/PP3PPP/2KR1BNR b - -|e7d7 e4f6 g8g7 f6d7|639|g
05xaw|r2q1rkQ/pp2ppb1/6p1/5b2/3B2n1/2N2P2/PPP5/2KR1B1R b - -|g7h8 h1h8|639|ay
1i6h1|r1b1r2k/pp3p2/5p1p/q6P/2pn4/2P4P/PPBQ1P1B/1R1K2R1 b - -|d4f3 d2h6|639|ay
1UkQA|8/8/7n/3Pk1KP/8/8/8/8 b - -|h6f7 g5g6 f7d6 h5h6|640|vB
0RHPN|8/pp2kr2/4p3/6P1/8/1P3PK1/P2B4/8 b - -|f7f8 d2b4 e7d7 b4f8|640|i
1da9y|8/6k1/R5Np/7P/1K6/pP6/8/7r w - -|b4a3 h1a1 a3b4 a1a6|640|i
1bA5N|rbb2rk1/pp4pp/1n1q4/3p4/3B2B1/P1N4P/1P3PP1/R2Q1RK1 w - -|g4c8 d6h2|640|a
0Wzzt|8/8/1rp1p3/kn1PP3/2R3R1/p3K1P1/P6r/B7 b - -|e6d5 c4a4|640|a
1gk3N|r1b2rk1/ppqnb1pp/2p1p3/4Pp2/1P1P2n1/P1NB4/2P3PP/R1BQNRK1 w - f6|e5f6 c7h2|641|ay
1IIxW|r5k1/1b2rppp/p7/2p1q3/8/1P6/P1PQ2PP/3RR2K b - -|e5f6 d2d8 a8d8 d1d8 e7e8 e1e8|641|cdm
0WFYT|r1b2rk1/p3p1R1/2p2p2/q3n1p1/1p1p2P1/3B1P2/PPP4Q/1NKR2N1 b - -|g8g7 h2h7|641|a
1UuFK|3r2k1/5ppp/1Q2b3/1R1r4/8/2p4P/5PP1/6K1 b - -|d5b5 b6d8|641|adf
0Qhhk|8/1p6/p1p3k1/3p2P1/PP2nq2/3Q3P/2R5/5K2 w - -|c2f2 f4f2|642|a
0kQoW|1rb3k1/1pNr1ppp/p4n2/8/8/3B4/PPP2PPP/2KR3R w - -|d3f5 d7d1 h1d1 c8f5|642|j
0QSEq|2q4k/pp3Qpp/4p3/3pN3/3Pb3/1P2P2P/P5P1/2r2RK1 b - -|c1c2 f7f8 c8f8 f1f8|642|bd
0E0zJ|r2q1rk1/5ppp/2nbpn2/pp1p2N1/2pP4/2P1P3/PPQBNPPP/R3K2R b KQ -|f6g4 c2h7|642|ay
0ceJw|6k1/1pp2ppp/4b3/5n2/5n2/5N1P/6PK/Q7 b - -|f4d5 a1a8 e6c8 a8c8|642|bd
1BXij|r1b2rk1/pp3ppp/3p2q1/8/3N3Q/3B4/PP3PPP/3R2K1 b - -|g6f6 h4h7|643|ay
0kca6|5rk1/p5pp/1p2p3/2r5/4B3/1P2P2Q/P4qPP/5RK1 w - -|f1f2 c5c1 f2f1 c1f1|643|b
0DTOh|3r1rk1/3R1p2/p2nN1pq/3p3p/P7/5Q2/1P3PPP/2R3K1 w - -|e6d8 h6c1 f3d1 c1d1|644|bdf
1HyYa|r4rk1/2R5/7p/1p2p1p1/4B3/1b2B3/P2R1PPP/6K1 w - -|a2b3 a8a1 e4b1 a1b1 c7c1 b1c1 d2d1 c1d1|644|c
12X7G|4r3/pp4k1/2q4p/2p2ppP/4r3/1P4P1/P1P1RP1Q/R5K1 w - -|e2d2 e4e1 a1e1 e8e1|644|by
12Npe|4Qnk1/ppq1Bp1p/2p3p1/3p4/3P4/3B3P/PPP2PPb/7K b - -|h2d6 e8f8|644|ay
1QzNB|rnbr1nk1/p1q1bppB/1pp1p2p/4P1N1/3P4/P3BN2/1PQ2PPP/R4RK1 b - -|g8h8 g5f7|644|ay
0m7Ck|r4rk1/ppq1bpp1/2p2n1p/3P1N2/8/2Q1PN1P/PP3PP1/R3K2R b KQ -|f6d5 c3g7|645|ay
02ARe|rq3rk1/2p2ppp/4pn2/p2pP3/b7/1PP1P1P1/P1QN1PP1/2KR3R b - -|f6d7 c2h7|645|ay
1PfEr|8/1p2r1k1/p1p5/P2pNp2/1P1P3r/4P1RP/6PK/8 b - -|g7f6 g3g6|645|a
0JjQM|8/K4k2/1p5p/5p1P/1P1P4/P1P5/8/8 w - -|a7a8 f5f4 a8b7 f4f3|646|uz
14G5p|r2qk2r/p1p2p2/2pb4/1p4p1/4P1p1/3P2B1/bPPQNPPP/2KR3R w kq -|b2b3 d6a3|646|a
0qd2i|rnb2rk1/ppp2pbp/6p1/3Pp3/2P1P1nq/2NB3P/PP4P1/R1BQK1NR w KQ -|e1e2 h4f2|646|a
0NUcE|2kr3r/pppq1pp1/2n2n2/2bpp2p/5P2/2NP1BPP/PPPBP3/R2Q1R1K w - -|e2e4 d7h3|646|ay
0dAkl|1rR4k/6bp/4Q1p1/3p4/P2PpP2/1q2P3/1B4PP/6K1 b - -|b8c8 e6c8 g7f8 c8f8|647|b
0clbs|1k1r3r/pp3q2/2p4R/3p1BQ1/3P2P1/P1P5/2P2PP1/6K1 b - -|h8h6 g5d8|647|af
0qJti|7k/7P/6K1/8/8/7r/R7/8 b - -|h3h7 a2a8|647|aA
15lNP|2r4k/ppq3bp/5pp1/8/P7/1BP1Bn1P/1PQ2PPK/R7 w - -|h2h1 c7h2|648|a
1QpTh|3r2k1/5pbp/N1n3p1/8/Q7/8/1P1q1PPP/1R4K1 w - -|a4c6 d2d1 b1d1 d8d1|648|bdm
0iihV|5rk1/1bq2ppp/2N4r/pB6/2Q5/4P3/PP3PP1/2R2RbK w - -|h1g1 c7h2|649|a
1iHpg|3r1rk1/p4pp1/2p1pq2/1pb3pQ/3NR3/2P4R/PP3PPP/6K1 b - -|f6g6 h5h8|649|a
148Tg|4kb1r/p1q1pp2/5n2/2p1N1p1/2Pp3p/3P2PQ/PP1NPP2/R1B3K1 b k -|c7e5 h3c8|649|a
0gJxJ|8/1k1q2p1/p4p2/1pB2Q2/1P2N3/7P/5PP1/r4BK1 b - -|d7f5 e4d6 b7c6 d6f5|650|g
09VqE|r5rk/2p2p1p/p3p3/1p1bR2Q/3P1q2/P1PB3K/1P3P2/6R1 b - -|g8g1 h5h7|650|ay
0mXum|1r3r1k/2p3p1/1nQ4R/p4p2/Pq1P4/1B5P/1PPR1PP1/2K5 b - -|g7h6 c6h6|650|ay
0NZNb|8/r4kpp/2n1pp2/2Nn4/3PP3/1R6/5PPP/6K1 w - -|e4d5 a7a1 b3b1 a1b1|651|bd
0wlzh|1rr3k1/5p1p/4p1p1/2Qb2q1/2B5/1P1R4/P4PPP/3R2K1 w - -|c5a5 g5g2|651|a
0mNsp|r3k2r/p3nppp/1qp5/8/5pbb/2N2N2/PPPPQ1PP/R1B2K1R w kq -|e2e4 b6f2|651|a
1Jhr2|8/6K1/3k4/p1p5/P5Pp/7P/8/8 w - -|g7f6 c5c4 g4g5 c4c3 g5g6 c3c2|652|nuz
1I94t|8/8/8/1p2p1k1/4P3/5PP1/rp6/1R3K2 w - -|f1e1 a2a1 e1d2 a1b1|652|hA
1Tdiy|8/5K2/5RP1/8/1p6/8/1k6/5r2 b - -|f1f6 f7f6 b4b3 g6g7 b2c1 g7g8q|652|n
0nIRg|4rr1k/ppp1NppQ/2p1b3/2q3B1/2n1R3/8/PPP2PPP/3R2K1 b - -|h8h7 e4h4|652|a
12Bl5|r2q1r1k/bp3ppp/pnp5/3p4/1P1Bp1Q1/P3P3/B1P2PPP/R2R2K1 b - -|f7f5 g4g7|652|ay
1bfPO|r4b1r/1p6/pkbRP2p/3nP3/4Bp2/1P3N2/P4PPP/2R3K1 w - -|e4d5 f8d6 e5d6 c6d5|653|k
1BLgo|1r3bk1/p1B3pp/2p1r3/2P5/3Pp3/4NbP1/PPQ2P1q/R3R1K1 w - -|g1h2 e6h6 h2g1 h6h1|653|b
1WOWn|r4Qk1/1pp1r2p/p1q1b1pB/8/8/P1P4P/2P3PK/3R1R2 b - -|a8f8 f1f8|653|a
17M83|1r1q1rk1/pb2bpp1/1p2p3/2p3p1/1nP5/1PQ1P1P1/PB1PN1BP/R4RK1 b - -|b7g2 c3g7|654|ay
1S6PQ|r2q1rBk/1pp1bpp1/2npb3/6N1/7P/3QPNB1/Pp3PP1/1n3RK1 b - -|e7g5 d3h7|654|a
1kQow|2kr1br1/1ppq3p/p7/P7/1P1pbPn1/8/3BB1PP/RN1Q2RK w - -|e2f3 g4f2|655|ae
0mJaU|8/8/8/1p1kpp2/8/1PPK1P2/8/8 b - -|f5f4 c3c4 b5c4 b3c4|655|z
0wqe3|4N1k1/p5P1/6K1/1P6/2r5/8/8/8 b - -|c4c5 e8f6|655|a
0L16J|6b1/k7/1pB5/p2P1p2/2K1rP2/2R1P3/8/8 w - -|c4b5 e4b4|655|a
0yNlf|8/8/3P1R2/4k3/8/6pK/6P1/3r4 w - -|f6h6 d1h1 h3g3 h1h6|655|iA
1TtzJ|rnbqkb1r/pp1p4/2pP1p1p/4B1p1/4n3/4P3/PPP2PPP/RN1QKBNR b KQkq -|f6e5 d1h5|656|a
0ibAJ|r1b2k1r/pp1nnpb1/5q1p/2B1pN2/2P1P3/1PN5/P3BPP1/R2QK2R b KQ -|d7c5 d1d8|656|a
1Ejwz|1r2k2r/2b2ppp/p1pqpn2/3p2B1/3P4/5P1P/PPP1NP2/1R1Q1RK1 w k -|g5f6 d6h2|656|a
0zBr6|3qrk2/5R1p/1p1b4/3P4/p4P1P/P3r3/1B4Q1/1K4R1 b - -|f8f7 g2g7|656|a
0vKLk|r1bqk2r/pp1nn1b1/2p1p2p/3pNppQ/3P4/3BP1B1/PPPN1PPP/R4RK1 b kq -|e8f8 h5f7|657|a
0Zott|2k5/pp1rr2p/2p2p1p/5B2/8/5Q2/PPP3PP/3R3K w - -|d1d7 e7e1 f3f1 e1f1|657|bd
0AOTV|rn1qkbnr/p2ppppp/1p6/3Q4/2B5/5N2/PPP2PPP/R1B1K2R b KQkq -|b8c6 d5f7|658|ax
085AY|8/4k3/8/p5rp/R7/3KP3/P7/8 w - -|d3e4 g5g4 e4f3 g4a4|658|iA
0HdHI|2n3kr/1bq2rp1/p2NQ3/1p3p2/8/3B1PP1/PPP5/3R1RK1 w - -|d6f7 c7g3|659|ay
1BFfD|3r2k1/2p3pp/8/5R2/4p3/7P/2rP1PP1/1R4K1 b - -|d8d2 b1b8 d2d8 b8d8|659|bA
1M1PP|8/8/8/4Bp2/P5r1/6P1/R2p3P/2k2K2 w - -|e5f4 g4f4 g3f4 d2d1q|659|n
0jesL|r1b1k2r/pp1pppbp/1q4p1/4n3/1pBPn3/5P2/PBP1N1PP/RN1QK2R w KQkq -|d4e5 b6f2|659|a
1CIJg|8/3Q4/3p2pk/3Pb3/8/1r4PK/8/8 w - -|d7g4 b3g3 g4g3 e5g3|660|g
0tlld|r6k/pp5r/8/3Pp3/4Pp2/P4Rb1/1P2QNPq/2R3K1 w - -|g1f1 h2h1 f2h1 h7h1|660|bm
1KvP5|3r1r1k/p3R1p1/1p3p1p/8/6QP/6P1/PP1qR2K/8 b - -|d2d5 g4g7|660|a
0rR9j|r5k1/1pR3pp/1n5q/pP5r/3B4/P2PPpP1/5P1P/5QRK w - -|h2h4 h5h4 g3h4 h6h4 f1h3 h4h3|660|cmy
0Qt8X|r2qkb1r/pp1np2p/2ppp1B1/3n3Q/3P4/8/PPP2PPP/RNB1K2R b KQkq -|h7g6 h5g6|661|a
1UqOU|5k2/3q1p2/p2p1Bp1/1p2p3/6r1/P7/1PR5/1KR5 b - -|f8g8 c2c8 d7c8 c1c8 g8h7 c8h8|661|c
1Tok8|r4k2/2R2rpp/5p2/ppR2N2/b7/4P3/5PPP/6K1 b - -|g7g6 c7c8 a8c8 c5c8|662|b
1hE4S|r3r1k1/ppQ2pp1/4q2p/8/3P3B/P7/3n1PPP/R4RK1 w - -|f1e1 e6e1 a1e1 e8e1|662|bd
1YvWc|1r5k/p7/P1Q4p/3p4/2BP4/4PPP1/R1R4q/1r3K2 w - -|c2c1 b1c1|662|af
0kdvM|3bk3/5p2/p1q1p1p1/1pPrP3/1Q3P2/1P6/P1R3PP/2R4K w - -|b4e4 d5d1 c1d1 c6e4|663|jy
1mMtF|8/7p/6p1/1k1p4/1p1P1PP1/1K6/8/8 b - -|b5a5 f4f5 g6f5 g4f5 h7h5 f5f6 h5h4 f6f7|663|nz
1RqrJ|8/8/4k3/1p6/1P1pPp2/5P2/4K3/8 b - -|e6e5 e2d3 e5e6 d3d4|664|wz
1I7Wn|r3q1rk/pppb4/1n6/4Q1Np/7P/2NB4/PPP5/2KR2R1 b - -|e8e5 g5f7|664|a
0gc72|4r1k1/5ppp/b4q2/p2p2B1/6n1/1Q3N2/PPP1rPPP/4R1K1 w - -|g5f6 e2e1 f3e1 e8e1|664|by
0IF19|r3k2r/5pp1/p3p3/1p2qnB1/8/P7/1P3PPP/R2Q1RK1 w kq -|d1d2 e5h2|665|ay
1ccOH|1r2r1k1/4qpp1/p3p2p/1p1pRn2/3P2P1/2PQ3P/PPB2P2/R5K1 b - -|f5h4 d3h7 g8f8 h7h8|666|by
1VdO1|8/8/R5p1/8/5ppk/8/1r4PP/5K2 b - -|g6g5 a6h6|666|aA
0sLnU|r5r1/1bpq1ppk/p4n1B/1p1ppN2/4P3/1P1P3R/1PP2PPP/R2Q2K1 b - -|g7h6 h3h6|666|a
1NauH|2r5/6kP/5p2/3pr3/6P1/1P5Q/PP6/K1q2R2 w - -|f1c1 c8c1|667|adC
1QBEZ|r4rk1/pp3pp1/3pb2p/2p3q1/3pQ3/3B3P/PPP1RPP1/4R1K1 b - -|e6d5 e4h7|667|a
0OZEr|1k2r3/pppRR3/8/5p2/2r3p1/2N5/PP4P1/6K1 b - -|e8e7 d7d8|667|ad
0mvNQ|rn1q2k1/1bp1b1pn/p3prN1/1p2NpBQ/3P4/P7/1PP2PPP/R4RK1 b - -|h7g5 h5h8|668|a
1iXz0|r2r3k/6pp/b3Q3/3p4/1p3P2/pPqNR1P1/P1P4P/1K2R3 b - -|a6d3 e6e8 d8e8 e3e8 a8e8 e1e8|668|cdm
0Wbuq|2r3k1/3bbpp1/pq2p1np/1p1pP3/1P1P1N2/P2QPN1P/6P1/1B2R1K1 b - -|g6f4 d3h7 g8f8 h7h8|668|by
1JwCq|r4rk1/p4ppp/2b5/1p6/4pPQ1/P1B1P1P1/1P4qP/R3KR2 b Q -|a8d8 g4g7|668|ay
0ipBC|8/6PP/5k1K/5P2/8/8/8/2r5 w - -|g7g8q c1h1|668|aC
1gAll|5rk1/5Rpp/7r/6q1/8/6P1/P4Q2/5RK1 b - -|g5d8 f7f8 d8f8 f2f8|669|bg
07M8L|r5k1/3q2p1/np2p1Np/2p1P2P/p2r2P1/Q2B4/PP6/1K3R2 w - -|d3a6 d4d1 f1d1 d7d1|669|b
1HX7U|r2r1k2/pbp2ppQ/1p3q2/n2p4/2P5/5N2/P1P2PPP/R3RBK1 b - -|d5c4 h7h8|669|a
1kpvw|r2q2k1/4rppp/2p1pn2/2PpQ3/p2P4/2N3R1/PP3PPP/R5K1 b - -|f6d7 e5g7|669|ay
18XwX|r4rk1/1bq1npp1/p2bp2p/1p1pN3/3Pn3/2PQ1PB1/PP2N1PP/1BR2RK1 b - -|e4g3 d3h7|670|a
10eiY|5rk1/3Q2pp/R2N4/8/1qP5/8/5PPP/3Rr1K1 w - -|d1e1 b4e1|670|a
0Au3L|r1bqk2r/pp2ppbp/2N3p1/3n4/8/2N1BP2/PPP3PP/R2QKB1R b KQkq -|d5e3 d1d8|671|a
1IQd6|1k1r4/1pp2p2/7Q/R4R2/1q1pP3/3Pn1P1/1P4BP/6K1 w - -|f5b5 b4e1 g2f1 e1f1|671|b
1dCnA|r4b1k/5p1p/3Q2p1/8/8/4p3/6PP/1R4K1 w - -|b1b8 a8a1 b8b1 a1b1 d6d1 b1d1|671|c
0B7rf|2k5/pppn2p1/6n1/8/5p2/3PrPqN/PPP2QBR/R5K1 w - -|a1e1 e3e1 f2e1 g3e1|672|ty
1OIRS|8/8/2k3p1/3pK1Pp/3P4/8/5P2/8 w - -|e5f6 h5h4 f6g6 h4h3 g6f6 h3h2 g5g6 h2h1q|672|nuz
1TTJX|2kr3r/pppb2pp/2nb1p2/4q3/3N4/2B1P3/PPP1BPPP/R2Q1RK1 w - -|d4c6 e5h2|672|ay
1FvEo|4R3/8/5pk1/5p1p/5P2/2r3P1/6P1/6K1 b - -|c3g3 e8g8 g6h6 g8g3|673|iA
1c55s|2rq1rk1/pb2bppp/n3p3/2Pp4/1P2n3/P4N2/1BQN1PPP/1BR2RK1 b - -|e4d2 c2h7|673|ay
06lDi|3rk1nr/p1p2ppp/1p6/8/2Q1P3/4PRP1/PqP3BP/RN5K b k -|b2a1 c4f7|673|ax
0WZrt|2r1r1k1/5pb1/p1b1p1qp/1p6/4PP2/1P1B3P/P5PB/1QR1R1K1 w - -|e4e5 g6g2|673|ay
1UNvC|r4rk1/2q1nppp/p1n1b3/2P1p1N1/2Np4/8/P1QPBPPP/R4RK1 b - -|e6c4 c2h7|673|ay
14Rlq|r4rk1/ppp1qppp/5P2/2b1n2b/4p3/1BP3Q1/PP4PP/RNB2R1K b - -|e7d6 g3g7|673|ay
0tq6W|R7/P7/8/8/6p1/6k1/r7/7K w - -|a8b8 a2a1 b8b1 a1b1|674|bA
06TaJ|1R6/R6p/8/2pB4/3b4/2k5/Pr1r2PP/7K w - -|b8b2 d2d1|674|ad
0baBU|r4rk1/ppp1bppp/3p4/n7/q3bBP1/2P2N1P/PPPQ1PB1/2KRR3 w - -|d2d4 a4c2|674|a
0j6Q1|r3k2r/ppp2ppp/2nb1n2/4qb2/4p3/1NNP4/PPP1BPPP/R1BQ1RK1 w kq -|d3e4 e5h2|674|ay
1QcZi|6k1/5pp1/7p/2PpP3/1Pp4P/6P1/5P2/6K1 w - -|b4b5 c4c3 g1g2 c3c2 b5b6 c2c1q|674|nz
1PaD4|8/1R3Qk1/6p1/2p3q1/2Pp3p/3Pb3/2K5/8 b - -|g7h6 f7h7|674|a
0CRGH|2r3k1/pp1q2pp/3Bp3/3pP3/P2pp3/1Pb1P3/2P2QPP/5RK1 b - -|d4e3 f2f8 c8f8 f1f8|676|bmy
0pYeC|r2q1bkr/ppp1n1pp/2n5/6N1/3p1PQ1/2P5/PP4PP/RNB1R1K1 b - -|h7h6 g4e6|676|a
0w7R8|4rk2/ppp1qpp1/2n2N2/2brp1B1/8/2PP1N1P/PP3P2/R2QK1R1 b Q -|g7f6 g5h6|676|a
0saq3|r1b2rk1/pp2pp1p/2q3pB/8/3Q4/4P3/PP3PPP/R3K2R b KQ -|f8e8 d4g7|677|a
0cMbn|5b2/6kp/5p2/3p1B2/3n1P2/6P1/7P/2R3K1 w - -|f5h3 d4e2 g1f1 e2c1|677|g
12pTy|1r4k1/1bp2pbp/p5p1/3q4/3n1B2/5NP1/P3QPBP/1R4K1 w - -|f3d4 d5g2|678|ay
02O2z|4r1k1/5ppp/2N5/1p1B4/4N1Pn/P7/2P1rP1P/2R3K1 w - -|e4g5 e2e1 c1e1 e8e1|678|b
0Xrl1|3r2k1/ppb3pp/2p2p2/2P5/5q2/1PQ2n1P/PB1rNPP1/4RRK1 w - -|c3f3 f4h2|678|a
157zh|4r3/4P1p1/2N1k2p/8/1p1RP3/pPn5/P5PP/6K1 w - -|e4e5 c3e2 g1f2 e2d4|678|g
1YuXd|8/6p1/3b2p1/1p1kN1P1/1PpP1K2/2P5/8/8 w - -|f4e3 d6e5 d4e5 d5e5|679|w
0UL7A|b3kb1r/4pppp/8/3NP3/1pp1P3/6P1/5PBP/3R2K1 b k -|b4b3 d5c7|679|a
12Xfh|2k4r/1ppnR2p/p5p1/5b2/3b1q2/2N5/PPP1QPPP/R5K1 b - -|h8f8 e7e8 f8e8 e2e8|679|b
0WJaJ|8/8/1RP5/5p2/1P4p1/5kP1/2r5/5K2 w - -|b6b5 c2c1|679|aA
19YiQ|2kr1b1r/pp2ppp1/2n4p/2p3Nq/5Pn1/2NP4/PPP3PP/R1BQ1RK1 w - -|g5f7 h5h2|679|ay
1aJEF|8/p7/1p6/rP5R/1k4K1/7P/8/8 b - -|a5b5 h5b5 b4b5 h3h4 a7a5 h4h5|680|uvA
0q4Uq|r1bqkbnr/pp1np1pp/5pQ1/3P4/5B2/2NB4/PP3PPP/R3K1NR b KQkq -|h7g6 d3g6|680|a
17uUi|r5k1/4rppp/2p5/p1p1P3/3p1Q2/3P2Pq/PPP5/2R2RK1 b - -|e7e6 f4f7 g8h8 f7f8 a8f8 f1f8|680|cdm
0CSiR|8/ppr4k/4p3/3pPr2/2nPbP1P/2P5/P3Q2K/6R1 b - -|f5f4 e2h5|680|a
1RQbc|8/5k1r/8/8/R5K1/8/8/8 w - -|g4f4 h7h4 f4e5 h4a4|681|iA
0XzsM|7k/5q2/7p/7P/3pQ3/1P2bP2/2P3P1/7K w - -|b3b4 f7h5 e4h4 h5h4|681|b
0zGob|r1b2rk1/bpp2ppp/p1np2q1/4p3/P2PPn2/1PP2N1P/1B1NBPP1/R2Q1RK1 w - -|g1h2 g6g2|681|a
1eLgz|5k2/5p1p/3n2p1/1N1P4/2p4P/P7/6K1/8 w - -|b5d6 c4c3 d6e4 c3c2|682|nB
0TQNZ|8/7p/1r3p2/5N2/6P1/5PK1/4k3/8 b - -|b6b3 f5d4 e2e3 d4b3|682|g
07MLW|rnb1k2r/pppp1ppp/8/1Bb1p3/4P2q/8/PPPP2PP/RNBQ1KNR w kq -|g1f3 h4f2|682|a
10fTy|6k1/p1p3pp/4pr2/3p1q2/2pP4/1PPbP3/P2Q1BPP/3R2K1 w - -|f2g3 f5f1 d1f1 f6f1|682|bmy
0ViMl|r4rk1/pbp2p2/1pn2q1p/1B1p2N1/3P4/P3P1P1/1PQ2PP1/R3K2R b KQ -|c6d4 c2h7|682|a
11C70|5k2/1p5P/2p1KP2/2P5/8/8/p7/8 b - -|a2a1q h7h8q|682|anC
0F5Ng|3q2k1/pBb2pp1/P6p/8/1Pn5/2P1P2P/2Q2PP1/6K1 w - -|c2e4 d8d1|682|a
1JlaU|r4r2/1p1b3k/2pp3p/p4P1Q/2P1P1q1/1P1n4/P5BP/R5RK w - -|h5g4 d3f2|683|ae
1cJ8l|r3b1k1/q2P1pp1/6np/1p6/2pQN3/5P2/6PP/3R1BK1 b - -|a7d4 d1d4 e8d7 d4d7|683|l
18GlN|8/p1bP2kp/6p1/4q3/3pr3/7P/PP1Q1NP1/4R2K w - -|e1e4 e5h2|683|a
0MOn7|rn1q1rk1/pp2bp1B/4pn1B/3p4/3P2Q1/7P/PPP2PP1/RN3RK1 b - -|g8h7 g4g7|683|a
1fMM7|8/2r3k1/4B3/5PK1/6P1/8/8/8 b - -|c7e7 f5f6 g7f8 f6e7|683|gn
1YUKA|r1b1kb1r/pp3ppp/2n1p3/2qpN3/4n3/P1N5/1PPBPPPP/R2QKB1R w KQkq -|e5c6 c5f2|684|ax
0aI9t|8/5p2/2B2kpp/p7/7P/1P4P1/n3KP2/8 w - -|c6d5 a2c3 e2e3 c3d5|684|g
13Gkq|r1b2k1r/ppp3p1/3p1qBp/2bP4/8/5Q2/PP3PPP/R1B1R1K1 b - -|f6f3 e1e8|684|a
0g5Bv|3b1rk1/3n2p1/8/4P2Q/2RP4/2P5/1r1B1PPP/6K1 w - -|d2e3 b2b1 e3c1 b1c1 h5d1 c1d1|684|c
04OnZ|2kr2r1/1pp2p1p/2qp1p2/Qpb5/4P1b1/3B4/PPP2PPP/R4R1K b - -|g4d7 a5a8|685|a
0PnvH|r2k3r/1q1nQ1p1/3B2p1/2n5/p5P1/P6P/5P2/2KRR3 b - -|d8c8 e7e8 h8e8 e1e8|685|bm
0C7YI|8/p4p1k/6p1/8/1P2Pq1p/P4N1P/5KP1/8 b - -|f4e4 f3g5 h7h6 g5e4|685|g
0yu76|3r1rk1/1p1R1q2/p3pn1p/4Q1p1/3B4/1B6/PP3PPP/3R2K1 b - -|f6d7 e5h8|685|a
0m0Cp|8/2q5/1Q4p1/K7/P5k1/8/8/8 b - -|c7c3 b6b4 c3b4 a5b4 g6g5 a4a5 g4h3 a5a6 g5g4 a6a7 g4g3 a7a8q|686|nuC
1223m|3q3k/pp6/3r3P/P1p1b3/4B3/2P1BQ2/1P3PP1/R5K1 w - -|f3f5 d6d1 a1d1 d8d1|686|b
1UI9S|2b2k2/p7/3p3p/3Ppr2/1PP5/P5r1/6PP/4R1RK w - -|h2g3 f5h5|686|a
16BPj|8/6pk/8/6pp/3R2n1/6P1/8/5K2 w - -|d4d5 g4e3 f1e1 e3d5|686|g
1URjt|6R1/8/4p3/7p/r2n3k/3N2P1/8/6K1 b - -|h4h3 d3f4|686|a
1SbYH|5r1k/pp5B/6Q1/3p4/4n2P/2P3PK/PP1q4/5R2 b - -|f8f1 g6g8|687|a
1L0BR|8/4p3/p1r5/1p2k2R/1P3p1p/2P2P1P/4K3/8 b - -|e5f6 h5h6 f6e5 h6c6|687|iA
1HRAs|6k1/1p2r2p/p5p1/3N4/5P2/1P3KP1/P6P/8 b - -|e7d7 d5f6 g8f7 f6d7|687|g
19u4R|r3kbnr/pp2pppp/2n5/1B6/8/2N2Q1b/PPPP1PqP/R1B1K1NR w KQkq -|b5f1 g2f1|687|a
14TaA|k6r/2p4p/p2n1p1n/6p1/4q1P1/PR4PP/1P6/K4Q2 b - -|h8e8 f1a6|688|a
1cAFG|r1b2rk1/1p3ppp/p5q1/3N4/2n5/P7/1PP2PPP/R2Q1RK1 b - -|c8e6 d5e7 g8h8 e7g6|688|g
1M5sl|3q2k1/p4r1p/1r2RpbB/2p5/8/P6P/3Q2P1/5RK1 b - -|d8d2 e6e8 f7f8 e8f8|688|b
0dtiN|5rk1/5p1p/P1p1R1p1/3p4/3P1R2/q1P2Q1P/P5P1/2r2BK1 b - -|f7e6 f4f8 a3f8 f3f8 g8f8 a6a7|688|n
1gf2S|r3k2r/4ppbp/p4np1/2BNNb2/5P2/8/PP1R2PP/5RK1 b kq -|e7e6 d5c7|689|a
0KFpr|2qr2k1/4ppbp/p5p1/1p2PB2/5B2/1P4Q1/P4PPP/2rR2K1 w - -|d1c1 c8c1 f4c1 d8d1|689|bdm
1kBSn|2k2Q1r/ppp3p1/6b1/8/4p1Pq/8/PPP3KP/3R1R2 b - -|h8f8 f1f8 g6e8 f8e8 h4d8 d1d8|689|c
0RHvY|r1bq1rk1/ppp1b1pB/1n3n2/3p2N1/3P4/4BP2/PPQ3PP/R3K1NR b KQ -|f6h7 c2h7|689|ay
16jKQ|4k3/8/4pPb1/2p1PnBp/1pPpB3/1P1P4/6K1/8 w - -|e4f5 g6f5 f6f7 e8f7|690|B
1AWe4|r2qk1r1/4ppb1/p1p5/6Qp/1n1N4/P1Nb4/1P1P1PPP/R1B1R1K1 b q -|d8d4 g5e7|690|a
1lbZF|8/4K3/2k5/3p1n2/3P4/5B2/8/8 w - -|e7e6 f5d4 e6f6 d4f3|690|g
0m2Ga|r1b2rBk/p1q2pp1/1p1bp3/2ppn3/3P4/2P1PNP1/PPQ2PP1/R3K2R b KQ -|h8g8 c2h7|690|a
1j51V|3r1k2/2R2p1p/1p1p1p2/p3nN2/8/1P6/P4PPP/6K1 b - -|d8d7 c7c8 d7d8 c8d8|690|b
1WTji|6r1/1p4rk/p1p1q3/3pN3/3P1Ppp/1P2P3/P4QP1/2R2K2 b - -|e6f5 f2h4 f5h5 h4h5|691|b
0dmJW|2r2r1k/3RbBpQ/2q1P3/p3R3/1p1p1P2/6PP/PPP5/1K6 b - -|h8h7 e5h5|691|a
0Evtx|6r1/pbb1k1rp/2p1p3/5p2/8/2N5/PPP2PPP/R2QR1K1 w - -|d1e2 g7g2 g1f1 g2g1|692|by
0rW5J|6k1/5p2/b3p1p1/7p/3P4/P2q1P2/BP4PP/4Q1K1 w - -|e1f2 d3d1 f2e1 d1e1|692|b
0zrMA|2kr3r/pp1nqpp1/2Q1pn1p/8/3P1B1P/2PB4/PP3PP1/2KR3R b - -|b7c6 d3a6|692|a
1CSb4|8/8/6p1/6P1/8/3K2k1/8/8 w - -|d3e4 g3g4 e4e3 g4g5|693|z
1knkp|2k2r2/Qppr4/p3qp2/8/1PP1P2p/P2P4/6K1/R4R2 b - -|e6b6 a7a8|693|a
1PbAn|8/p7/3K4/1k1P4/2p4p/P6P/8/8 w - -|d6e7 c4c3 d5d6 c3c2 d6d7 c2c1q|693|nz
0L1tK|3q3k/1Q2b1pp/1p6/8/K2B4/2P5/PP6/8 b - -|e7c5 b7g7|694|a
0935i|r4rk1/pb3p1p/5p2/3qp3/8/3B4/PP1Q1PPP/2R2RK1 w - -|d3h7 g8h7 d2d5 b7d5|694|f
0B0MH|4r3/2R1bk2/8/4Qp2/P4Bq1/6Pp/1P3P1P/6K1 w - -|a4a5 g4d1 e5e1 d1e1|694|b
1cGUK|7k/5r1p/2b1pqpP/1p1p1p2/r1pP4/2P3QN/5PP1/1R4K1 b - -|f7a7 g3b8 c6e8 b8e8 f6f8 e8f8|695|cy
0CeVc|r2qrnk1/1p3ppp/2p1bn2/3p1N2/pb1P4/2NB2Q1/PPPB1PPP/4RRK1 b - -|a4a3 g3g7|695|ay
0xhUl|6k1/2r2p2/2PRp1p1/p1r2b1p/2p2P2/4P1P1/1B5P/R5K1 b - -|c7c6 d6d8 g8h7 d8h8|695|b
0Cb6q|bn2k2r/p4pp1/4p2p/2B3q1/8/2P5/PP3PPP/R2QR1K1 w k -|d1d6 g5g2|696|ay
0JlIK|2krr3/ppp2ppp/5q2/8/4B1P1/b7/PPPBQ1PP/2KR3R w - -|e2f3 f6b2|696|a
0FIXO|2r2rk1/1pq1ppbp/p2p1np1/2pPn3/P1P1P3/2N1B1Nb/1P1Q1PP1/RR3BK1 w - -|g2h3 e5f3 g1g2 f3d2|696|g
0jhVp|r1bqkbnr/pppp2pp/2n2p2/8/2BpP3/1QP5/PP3PPP/RNB1K1NR b KQkq -|g8e7 c4f7|696|a
1Q0Pa|r1bqk1nr/ppppbppp/8/3QN1B1/2B5/2p5/PP3PPP/RN2K2R b KQkq -|e7g5 d5f7|697|ax
078kF|r7/5ppp/8/1pk5/2b5/5P2/P2R2PP/K1R5 w - -|a1b2 a8a2 b2b1 a2d2|697|i
10Pvr|5r2/2pk1p2/R3p3/P2pr3/1P5p/2P2R2/5KPP/8 b - -|d7c8 a6a8 c8b7 a8f8|697|iA
000rZ|2kr1b1r/p1p2pp1/2pqb3/7p/3N2n1/2NPB3/PPP2PPP/R2Q1RK1 w - -|d4e6 d6h2|697|ay
0eOQA|6k1/2Rb1ppp/pq1p4/1p2pPP1/3bP2P/1P1B4/PN6/1KR5 b - -|d4b2 c7c8 d7c8 c1c8 b6d8 c8d8|697|cdm
0DvUB|1r6/4kppp/p3p3/N7/p7/2Pn2P1/5P1P/R5K1 b - -|d3c5 a5c6 e7d6 c6b8|697|g
0FFyv|3r1r2/p3R1kp/6p1/1p1B4/7Q/3q4/P4PPP/6K1 b - -|g7h8 h4h7|697|a
0mtwn|rnb1kbnQ/pppp3p/6p1/8/4P3/8/PPPP1qPP/RNBK1BNR w q -|h8g8 f2f1|698|af
1QH33|3r2k1/5p1p/p4p2/1p6/2bN4/P4P2/3R1KPP/8 b - -|g8f8 d4e6 f7e6 d2d8|698|j
0OcCW|r1b1r1k1/2q2ppp/p7/np1p2B1/3Pp1n1/PPP4P/2B1NPPb/R2QRNK1 w - -|g1h1 g4f2|698|ay
09RCH|8/pb5p/1p3p1N/2b2N2/7P/P4kP1/5P2/R5K1 w - -|a1e1 c5f2 g1h2 f2e1|698|g
1gbqd|3rr3/p1k3pp/2p5/1p4bP/2NP2P1/2PK4/P1P5/5RR1 w - -|c4d2 e8e3|698|a
1O0M7|8/8/R7/8/8/4K3/3r4/4k3 b - -|d2b2 a6a1 b2b1 a1b1|698|bA
1k2vS|r1b1k1r1/p3bp1p/2p2p2/3qp3/8/3B4/PPP2PPP/RN1Q1R1K w q -|d3h7 d5g2|698|ay
0acZr|r2qkbnr/p1pbpp1p/1p1P2p1/8/2B1P3/1Q3P1P/PP3P2/RNB1K2R b KQkq -|c7d6 c4f7|699|ax
0c9BF|8/4ppkp/2r3p1/p7/2n5/5P1P/P4PK1/2RR4 w - -|d1d4 c4e3 f2e3 c6c1|699|j
1BxJg|r1bqnr1k/ppp1n2p/3p4/3Pp1NN/4Pp2/2PB3P/PP2KP2/R5QR b - -|f8g8 g5f7|699|a
0nR7o|r1b2r1k/ppppq1pp/6N1/2b2p2/2B1n3/3Q4/PPP2PPP/RNB2RK1 b - -|h7g6 d3h3 e7h4 h3h4|699|b
0Zagc|rn1qkbnr/pp2p2b/2p1Ppp1/3p1P2/3P2B1/2N5/PPP4P/R1BQK1NR b KQkq -|g6f5 g4h5 h7g6 h5g6|699|b
1lseO|6k1/5p1p/4pP2/p3P1P1/2pP4/P4Q2/1r5q/2R2K2 b - -|c4c3 f3a8 b2b8 a8b8|699|b
09OHV|6Qk/p1p2r1p/1p4pB/2n1p3/2P1q3/P1P4P/5P1K/3R2R1 b - -|h8g8 d1d8 f7f8 d8f8|700|b
0f15g|2R5/3K1k2/5P2/8/8/5r2/8/8 b - -|f7f6 c8f8 f6e5 f8f3|700|iA
1GD27|r2qk2r/ppp2pbp/3p4/7b/4PP2/2N5/PPPB4/R3KBQ1 w Qkq -|g1g7 d8h4 g7g3 h4g3|700|b
0Kw3Q|4r1k1/5ppp/p7/8/3RR2P/6q1/6P1/7K b - -|e8e4 d4d8 e4e8 d8e8|701|bdC
1AR2g|8/8/7K/5q2/1P2k3/P5P1/4N3/8 b - -|e4f3 e2d4 f3g4 d4f5|701|g
1lhBg|r2qr2k/p2b2p1/2pB3R/5p2/2BP4/7Q/P3nPPP/R4K2 b - -|g7h6 h3h6|701|ay
0fyzv|6bk/7p/3B2p1/8/8/3p1PK1/6PP/8 b - -|d3d2 d6e5|702|aB
1Ph7w|8/p5pk/4N2p/8/P7/6rP/5KP1/8 b - -|g3g6 e6f8 h7g8 f8g6|702|g
117iZ|rnb3k1/pp2prbp/6p1/1NP5/2B3n1/8/PPP3PP/R1BR2K1 b - -|g8f8 d1d8|702|a
1JMsq|r5k1/5ppp/1pp5/p3Qq2/P2P4/2P2P2/1P3P2/4R1K1 b - -|f5f3 e5e8 a8e8 e1e8|702|bdm
1aiXh|8/8/8/3k4/5R2/5p2/2p5/2r1BK2 w - -|f4f3 c1e1 f1e1 c2c1q|703|np
1U0ym|3r3k/6p1/8/8/2q1P1Pp/P1R1QP1b/2P2R1P/6K1 w - -|f2d2 c4f1|703|a
1dpr8|2kr3r/Bppqbpp1/7p/3Pp3/2B5/3P1Q1P/PPP3P1/5RK1 b - -|b7b6 c4a6|703|a
0zZIl|r1bq3k/pppp2pp/5Q2/2b1N3/2B1P3/2P5/PP3PPP/R3K2R b KQ -|g7f6 e5f7 h8g7 f7d8|703|g
1Ah6J|5r1r/p1pk4/1pp1bn2/q7/3B1P2/2bP3P/PPPQ2P1/1K2R2R w - -|d4c3 a5a2 b1c1 a2a1|703|b
0GdrS|4k2r/5ppp/p3p3/1bPp4/1P1Pn3/5N2/5rPP/R1B1R1K1 w k -|e1e4 f2f1|704|a
0rwz5|8/4rp2/K2k4/1P3p2/2P5/4b2B/8/1R6 w - -|h3f5 e7a7|704|a
04BWh|8/1pkn3Q/2pb4/p3q3/8/5R2/PPB2rPP/7K w - -|f3f2 e5e1 f2f1 e1f1|705|bg
0bVg2|rn1q1knr/1Q3ppp/3bp3/4N3/3P4/2N1P3/5PPP/R1B1K2R b KQ -|a8a1 b7f7|706|a
0wI7T|bb3k2/p4ppp/8/5N2/5P2/1B5P/P2r2P1/2R4K b - -|g7g6 c1c8 d2d8 c8d8|706|bg
0YI4u|8/8/1p6/q4QK1/2k5/6PP/8/8 w - -|f5a5 b6a5 g3g4 a5a4 g5h6 a4a3 g4g5 a3a2 g5g6 a2a1q|707|nu
1esQc|r7/p4kp1/1p1p1p2/PPpP1P2/2P3n1/2Q3Pq/4B2P/5R1K w - -|e2g4 h3f1|707|afy
00ghH|5r1k/6p1/1Q2pq1p/P4r2/3P4/2P1R3/6PP/4R1K1 w - -|d4d5 f5f1 e1f1 f6f1|708|b
0qaf4|r1bqnr1k/p1p3b1/1p1p2n1/3Pp1NQ/2P2p2/4B2P/PP1N1PP1/R4RK1 b - -|h8g8 h5h7|708|a
13YPG|r1b1k1nr/ppp2ppp/2p2q2/2b5/4P3/7P/PPP2PP1/RNBQKB1R w KQkq -|f1d3 f6f2|709|ax
0TNEM|2r3k1/5ppp/Qpr1p3/p2PP3/3q4/1PR5/P5PP/2R2K2 b - -|c6c3 a6c8 c3c8 c1c8|711|bdt
1FdCM|3r3r/ppp1k2p/3bppn1/8/8/1P2P2P/P1P2PP1/2KR1BNR w - -|g2g4 d6a3 c1b1 d8d1|712|bjo
0IkTc|8/3R4/5p2/5P1k/1K6/P4nr1/6P1/8 b - -|h5g5 d7g7 g5f5 g7g3|712|i
0gaup|r5rk/2p4q/pp2PP2/4Q2B/P1P5/1P2p3/5RPP/6K1 w - -|f2e2 h7b1 e2e1 b1e1|712|b
1FS52|r3r1k1/1b3pb1/5pp1/2p5/1p1pPPP1/1PnP3Q/qB1R2B1/K1N4R w - -|c1a2 a8a2|713|a
0ZBQj|6r1/2kr1p2/3b4/1R6/3pP1pP/6P1/3P2PK/1R6 b - -|c7d8 b5b8 d6b8 b1b8 d8e7 b8g8|713|imy
0Go7Y|8/pp5p/8/1PP3P1/5k2/4pp2/P7/5K2 b - -|f4g5 c5c6 b7c6 b5c6 g5f4 c6c7|713|nz
03CME|8/2q5/k7/1p3KP1/8/1Q6/8/8 b - -|c7d7 b3e6 d7e6 f5e6 b5b4 g5g6 b4b3 g6g7 b3b2 g7g8q|714|nC
1RyE7|r3k2r/1b3pp1/p2Pp3/1pb5/4qP2/P2P2Pp/1P1BN2P/2R2Q1K w kq -|d3e4 b7e4 f1f3 e4f3|714|by
1Iceb|8/8/3q3k/6rp/6P1/4Qp1K/PP6/5R2 w - -|h3h4 d6h2|715|a
0hKPK|8/2b3N1/5p2/pp1pk3/6P1/1P1K4/P7/8 b - -|e5f4 g7e6 f4g4 e6c7|715|g
0rZuj|6k1/5p2/2b5/2Q3p1/3r3n/6KP/PP6/8 w - -|c5d4 h4f5 g3g4 f5d4|715|g
0BwuV|3r1rk1/pp3ppp/2p1bq1n/4p1N1/2B4P/5P2/P1QN2P1/3R2K1 b - -|e6c4 c2h7|716|ay
0MVvA|r3k2r/pp4pp/2p2n2/4nb2/1QP1p3/2NqP3/PP1B1PPP/2KR1B1R w kq -|f1d3 e5d3 c1b1 d3b4|716|g
18K5E|r7/pp1bp1R1/3p4/P2P4/2PN4/8/1P3k2/7K w - -|g7e7 a8h8 e7h7 h8h7|716|b
06X4V|3k1n2/6K1/5P2/5P2/8/8/8/8 b - -|d8e8 f6f7 e8e7 f5f6 e7e6 g7f8|717|noyB
1Nuaq|3r1rk1/ppp2ppp/2q1p3/8/3P1n2/P1P4P/1P2QPP1/R2RB1K1 w - -|e2e3 c6g2|717|ay
1J13C|3br2k/p1p3pp/3qrn2/2p5/N6Q/1Pp4R/PB4PP/3R3K w - -|d1d6 e6e1 h4e1 e8e1|717|bd
0bOYd|1k1q4/ppp5/4b2P/4p3/4P3/7P/6B1/5R1K b - -|d8d7 f1f8 d7c8 f8c8 b8c8 h6h7|718|n
10veP|1r6/1P1Rprk1/5q1p/2p5/8/2PQ4/P4PPP/4R1K1 w - -|e1e3 f6f2 g1h1 f2f1 d3f1 f7f1|718|cd
1MtAY|r2qkbnr/1p3ppp/p1n1p1b1/3pN3/3P2P1/2NB1Q2/PPP2P1P/R1B1K2R b KQkq -|g6d3 f3f7|719|ax
1P42c|7k/6p1/p6p/2N2Q2/2pNp3/q2b4/4rPPP/1BR1R1K1 w - -|e1e2 a3c1 e2e1 c1e1|719|bfg
0NXCn|8/8/1k4p1/2pP2P1/2K5/8/8/8 w - -|d5d6 b6c6 d6d7 c6d7 c4c5 d7e6|719|vz
0UF2Z|8/5kp1/p1n5/1pB2p1P/1P2pP2/4R3/2P2QPK/2qr4 w - -|f2g3 d1h1|719|a
0dLGx|8/2N5/3Kp3/4P3/3p4/1n6/k7/8 w - -|c7e6 d4d3 e6c7 d3d2 c7d5 d2d1q|720|nB
14Vgu|5r1k/8/3p3p/4bB2/4NnPq/4Q3/PP3P2/2R2K2 w - -|c1c7 h4h1|720|a
0mezG|8/6rp/3p4/3k4/1P5P/1R1K4/6P1/8 w - -|b3b2 g7g3 d3d2 g3g2|721|sA
1BtUp|5r2/1Q6/p1n1pk2/3p4/P2P4/2P5/1P2nPP1/2R2NK1 w - -|g1h2 f8h8 b7h7 h8h7|721|b
1WHBY|8/5k1p/2p1p3/1p2Bpb1/p1nP4/P1P4P/1PR2PK1/8 w - -|f2f4 c4e3 g2f3 e3c2|721|g
0LCoH|8/8/8/1p6/1k1p2P1/5r1P/R2K4/8 w - -|g4g5 f3f2 d2d3 f2a2|721|iA
0FRdk|r4rk1/1pp2pp1/1pnp2qp/4p2b/2B1P3/P1PP1NK1/1P3P2/R1BQ3R w - -|g3h4 g6g4|721|a
12ghw|6k1/p2Rr3/7p/5ppq/8/2Q1P3/PP3PPP/6K1 w - -|d7e7 h5d1 c3e1 d1e1|722|b
1GDM1|5R2/8/5n2/5k2/2p4P/5p2/2K5/8 w - -|h4h5 f3f2 h5h6 f2f1q|722|n
14pxL|8/8/p7/r3N1p1/3P2P1/3kPK2/8/8 b - -|d3d2 e5c4 d2c3 c4a5|722|g
0R7Yt|8/1p6/p1p1kp2/P1P2p2/1P3P2/4K1P1/8/8 w - -|e3d3 e6d5 d3e3 d5c4|723|wz
1FxPU|8/8/8/6P1/5k1K/8/4R3/3r4 w - -|g5g6 d1h1 e2h2 h1h2|723|bA
0NCYa|r4r1k/5p2/p2p1Np1/3PpNQp/8/7P/PPq2PP1/R5K1 b - -|c2f5 g5h6|724|a
0XmgR|6rk/1p5p/p2pP1r1/2pPp3/2P1P3/5PqP/PP2QR2/R6K w - -|f2h2 g3g1 a1g1 g6g1|724|bmy
0hJn1|8/8/6Qp/K7/8/P5q1/6k1/8 w - -|g6g3 g2g3 a3a4 h6h5 a5a6 h5h4 a4a5 h4h3 a6b7 h3h2 a5a6 h2h1q|725|nu
0pT25|8/5rp1/1Pk4p/2p1p3/N2bK1PP/3P4/8/1R6 w - -|b6b7 f7f4|725|a
0hB8w|8/3K3p/2P3p1/8/6PP/8/k7/1r6 b - -|b1b8 c6c7 b8b4 c7c8q|725|nA
0at2p|r1b2bnr/pp2pppp/5k2/3PQ3/5B2/8/q1P2PPP/1R2K1NR b K -|f6g6 e5g5|725|a
17qYE|r3r1k1/pp2qppp/8/n1pp4/P2P4/2PQ2P1/1P2BPP1/2R1K2R b K -|c5c4 d3h7 g8f8 h7h8|726|by
1UxnE|1k3r2/pp2q1p1/3b4/2p1p3/2PnP3/1P3rpB/P2Q1P1P/RNB2R1K w - -|f2g3 f3f1 h3f1 f8f1|726|y
0vtQF|8/1N3ppk/P1b5/7p/5K2/1Q5P/5r2/8 w - -|f4e3 f2f3 e3d4 f3b3|727|i
1gN8h|4r1k1/p1p2ppp/8/2b5/8/2NP4/PPP2RPP/R3r1K1 w - -|a1e1 e8e1|727|ah
0Sr4r|4R3/pp3pk1/3b2p1/3p4/3P2P1/5Q2/1P1q2K1/8 w - -|g2h3 d2h2|727|a
1QYbC|r5k1/5ppp/2Q1p3/3p4/1B1P4/2p1P3/5PPP/2q1NK2 b - -|c3c2 c6a8|729|adf
0oNcV|r3r3/1p4pk/7p/1Q1B1p2/3P1P2/8/6PP/4R2K w - -|e1e8 a8a1 e8e1 a1e1 b5f1 e1f1|729|cd
19Qch|8/8/pK6/1p6/1P2k3/8/8/8 b - -|e4d4 b6a6 d4c4 a6a5 c4c3 a5b5|730|wz
1VypN|2kr3r/pppq1ppp/8/2bN1n2/1P3P2/3B1n1P/P1P3P1/R1BQ1RK1 w - -|g1h1 f5g3|730|a
1ghwm|2k4r/Qpq2p1p/1Rp3p1/8/7r/8/PP2BPP1/R5bK w - -|h1g1 c7h2 g1f1 h2h1|730|b
1XdXz|3r4/5k1p/6p1/6N1/1p4P1/4P2P/1P5K/8 b - -|f7g7 g5e6 g7f6 e6d8|730|g
13dY9|8/8/7p/p1k1p1p1/Pp2P1P1/1P1K3P/8/8 b - -|c5c6 d3c4 c6b6 c4d5|731|wz
1K6NE|2r3k1/1p3ppp/p2Rb3/4p3/4P1PP/2Q5/1PPKN3/q6R b - -|a1h1 c3c8 e6c8 d6d8|731|bdm
1l9o0|r5k1/pp4pp/2n4B/7P/5P2/6Q1/1q4P1/4R1K1 b - -|c6d4 g3g7|731|a
0seF5|rnb1kb1r/pp3ppp/1qp5/4p3/3PP1n1/2N2N2/PPPB2PP/R2QKB1R w KQkq -|d4d5 b6f2|731|a
0CYwL|r1bq1r1k/1pp3pp/1n3b2/p6R/P7/1B1P3P/1PP2PP1/R1BQ2K1 b - -|c8d7 h5h7 h8h7 d1h5|732|bmpy
15J57|4k2r/p1p2ppp/8/2b5/2P5/1P1pqPPb/P6P/R1Q3KR w k -|c1e3 c5e3|732|ay
1Nj3X|4r3/ppr2kpp/3B1p2/3P3Q/5K2/1P3N2/q4PPP/8 b - -|g7g6 h5h7|732|a
0sRrJ|5r2/4Np1k/p4Kp1/1p1pP3/8/5R2/P5r1/8 b - -|g2g4 f3h3 g4h4 h3h4|732|b
0j6Oz|r4r2/p3ppkp/2ppb1p1/q7/4n3/2N5/PPPQBPPP/1K1R3R w - -|c3e4 a5a2 b1c1 a2a1|732|b
18oXE|4k3/5p2/P2Q4/2ppbp2/8/8/6Pp/7K w - -|d6b8 e5b8 a6a7 b8a7|733|f
0V4cV|4r3/1p4p1/p2k3p/4r3/2P5/3K2P1/1P2R1P1/4R3 w - -|e2e4 e5e4 e1e4 e8e4|733|A
1hA7S|8/p4pkp/1p2p1p1/3p4/P2P1P2/7n/6PP/1Q2R1qK w - -|e1g1 h3f2|734|ae
02QUU|4k3/4bppp/pp6/4P3/P2PP3/6P1/5K1P/2B5 w - -|f2e3 e7g5 e3e2 g5c1|734|iB
1YoIv|4r3/pb5k/1p5p/2p2N2/6p1/3Q4/Pb4NP/1R2B2K w - -|b1b2 e8e1 d3f1 e1f1|734|bh
0sLn5|r5k1/p1p1rp1p/1pn1pQpB/3q4/3P4/2P5/P1P2PPP/1R3RK1 b - -|d5f5 f6g7|734|a
0XcMI|2r2rk1/pp3p1p/4P1pP/n2B4/8/5N2/PP4P1/1K5R b - -|f7e6 d5e6 g8h8 e6c8|734|g
0TCrY|8/p7/8/P2p1p1p/kPp1b2K/2P4P/8/3R4 w - -|h4h5 e4f3 h5h4 f3d1|735|g
1jsfX|8/3N1ppk/2p4p/3bPP2/3R2PP/4K1r1/8/8 w - -|e3f4 g3f3|735|a
0qm6j|r1r3k1/1b3p2/p3pQp1/8/1p4P1/3P1Bq1/PP3N2/1R2K2R b K -|b7f3 h1h8|735|a
11SYo|8/p4pk1/6p1/2pp1N2/8/6B1/PqP3PP/4R2K b - -|g6f5 g3e5 b2e5 e1e5|735|g
15nUl|r3kb1r/1p3ppp/1q2p3/p2pPnB1/3N4/1P1Q4/P2N1PPP/1R3RK1 b kq -|b6d4 d3b5|735|a
1lyMA|8/1k3p1p/P3p1p1/1K6/1N1b4/8/6PP/8 b - -|b7a7 b4c6 a7a8 c6d4|735|g
1SiKx|2k2r2/8/Rp1p4/6Np/2KP1n1P/P3r1B1/1PP5/8 b - -|e3g3 a6a8 c8d7 a8f8|735|i
1F6zm|5k2/5ppp/8/pq1p4/1p6/1N6/1Pb2PPP/2R1R1K1 b - -|c2b3 c1c8 b5e8 e1e8|735|b
1Y7AX|2k5/1ppr1p2/1R6/4P3/P4p2/3r2P1/5P2/2R3K1 w - -|g3f4 d3d1 g1g2 d1c1|736|A
0iWER|3k3r/pBNnppbp/6p1/8/8/P7/1P1r1PPP/2R2RK1 b - -|g7b2 c7e6 f7e6 c1c8|737|bmq
1iIsU|3r2k1/1pp2ppp/p7/4P3/1P3P2/P4N1P/5PP1/1N1r1RK1 w - -|g2g3 d1f1 g1f1 d8d1 f1e2 d1b1|737|gp
0HXnI|8/7p/2p4P/p2k2p1/P1pP2P1/2P1K3/8/8 b - -|c6c5 d4c5 d5c5 e3e4|737|vz
0J3Vn|r3r1k1/1p3ppp/2pp1q2/p7/3QPn2/PPN2P1b/2PRBP1P/6RK b - -|f6h4 d4g7|737|ay
0Loiw|5rk1/5pp1/2p2P2/p7/4p1Q1/p6P/q1P2bPK/3R4 b - -|a2b2 g4g7|737|a
1EC1v|r2q1rk1/1pp2p2/pn1p2pB/8/b1B1P3/2Q2P2/1PP3PP/5RK1 b - -|g8h7 c3g7|737|a
1QVOf|2r4k/p3R1p1/bp5p/4p3/4P3/1B5P/P4PP1/2rR2K1 w - -|e7e5 c1d1 b3d1 c8c1 g1h2 c1d1|738|hq
0JJJu|r2qkbr1/pb1nnp1p/1ppppBpP/1B2P3/3PN3/5N2/PPP2PP1/R2QK2R b KQq -|c6b5 e4d6|740|ae
0pEZk|8/8/8/1Qp3K1/8/6P1/8/3qk3 w - -|b5a5 d1d2 a5d2 e1d2 g3g4 c5c4|740|vC
1l3Ct|2r2k2/p4pb1/1p2p3/2n1P3/5n1Q/1P3B2/P7/4K2R w K -|h4f4 c5d3 e1d2 d3f4|740|g
0R4Yx|1r3k2/p3R1BQ/3n3b/3q4/6PP/pP6/K7/4R3 b - -|h6g7 h7g7|740|a
0WzV2|r4rk1/ppp1qp1p/2np2pB/5P2/4P3/2Q3R1/PPP3PP/3R2K1 b - -|f8e8 c3g7|741|a
0Ix0T|r1br2k1/5ppB/2p1p3/p6q/8/P3PN2/1P2QPPP/3R2K1 b - -|h5h7 d1d8|741|adf
0Y50L|r1b2rk1/1q2ppbp/pn1p2p1/2pP4/4PPn1/2N1BN2/RPP1B1PP/3Q2RK w - -|e3d2 g4f2|743|ae
0gNbl|8/n2k3p/3n2b1/3p4/1N4pP/2RPP1P1/5K2/5B2 w - -|d3d4 d6e4 f2e1 e4c3|743|g
1ccV5|r5k1/1b2bp2/pp4p1/2pNq2p/2P1p3/4P2P/PP1QBPP1/3R2K1 b - -|a8d8 d5e7 e5e7 d2d8 e7d8 d1d8|743|jy
18KkJ|8/8/5k1p/3K2pP/6P1/8/8/8 b - -|f6e7 d5e5 e7f7 e5f5|744|wz
05VUp|5R2/p1p3rk/8/3P2qr/8/1P1Q4/P4KP1/8 b - -|h7h6 f8h8 g7h7 h8h7|744|b
1Ewqq|r1b2rk1/4nppp/pp2p3/4b3/P1BpNq2/2P1QN1P/1P3PP1/R4RK1 w - -|f3d4 f4h2|744|a
1DDnL|7k/p2r2bp/bp1PQ1p1/q3pp2/N3P3/5PP1/P5BP/3R2K1 b - -|a5a4 e6e8 g7f8 e8f8|744|by
0C3k2|r2q1rk1/p4pp1/2p1pb2/2pp4/8/1P1PP3/PBPKNP1R/7R b - -|g7g6 h2h8 f6h8 h1h8|744|bmy
0sctU|rnb1k1nr/p4ppp/2p5/1p6/4p2q/1P2N1b1/PBPPP2P/RN1QKB1R w KQkq -|h2g3 h4g3|744|a
0Kbc8|r1bq1rk1/pp4p1/2n1p2p/b2pPp1N/3p4/P1P3Q1/2PB1PPP/R3KB1R b KQ -|d8e8 g3g7|744|ay
0kB2g|r5k1/5ppp/8/4p3/p2p4/3bNQP1/5PKP/2r5 b - -|d4e3 f3a8 c1c8 a8c8|745|bdf
0Axem|rnb1k2r/pp2nppp/1q2p3/2bpP3/8/2P2N2/PP3PPP/RNBQKB1R w KQkq -|b1d2 c5f2 e1e2 b6e3|746|bx
1Bi6E|7k/6p1/5n1p/2q5/2N5/P2Q4/1P4PP/7K w - -|c4e5 c5c1 d3d1 c1d1|746|bd
0Qqvb|8/r7/8/8/5k2/3KR3/8/8 w - -|d3e2 a7a2 e2d3 a2a3|746|A
0P5mz|R7/8/8/3r3P/2k5/6B1/4nPPK/8 w - -|h5h6 d5h5 g3h4 h5h4|747|b
0MqwH|r1b2rk1/ppq2ppp/2n1p3/6B1/3P2n1/P1NB1N1P/1P3PPb/R2QR1K1 w - -|g1h1 g4f2|747|ay
1jJoD|8/8/1N6/pKp5/5k2/1P6/2r5/8 b - -|c2c3 b6d5 f4e4 d5c3|747|g
1ExrA|8/1p5k/p1pp4/8/P1P3P1/1P5P/5KB1/r7 b - -|a1b1 g2e4 h7g7 e4b1|747|g
03iwX|8/8/8/KP6/4kp1P/8/4bP2/8 b - -|e4f3 b5b6 e2d3 b6b7|748|nB
0PDff|8/p1qn2kp/5pp1/2PQ1p2/P2P4/4P3/Rr1r1PPP/3R2K1 w - -|d1d2 b2b1 d2d1 b1d1|748|b
0gwV2|r2kr3/ppp2ppp/3b4/4q3/4N1Q1/7P/PPP2PP1/R3R1K1 w - -|e1e2 e5h2 g1f1 h2h1|748|by
01VxT|5rk1/R4p1p/4p1p1/4P3/P2PNn2/7P/1r3PP1/3R1K2 w - -|d1d2 b2b1 d2d1 b1d1|748|b
0VXGg|8/p4b1p/Pp1B2p1/3p2pk/4p3/6PP/7K/8 b - -|d5d4 g3g4 h5h6 d6f8|749|bB
12lnh|8/4k3/1R4K1/1p6/3p4/3P4/1Pb5/8 w - -|b6b5 c2d3 g6g5 d3b5|749|g
1IVn1|6k1/6pp/4p3/5p2/4rP2/4nNPP/8/2K1R3 b - -|g8f7 f3g5 f7g6 g5e4|749|g
0ELU5|8/1b6/7p/p3kpp1/2p5/P1PpP1P1/1P3K1P/3B4 b - -|e5e4 d1f3 e4e5 f3b7|750|iB
1ZPfl|6k1/3b1ppp/1p4q1/1N6/1Q6/6B1/rP3PPP/R5K1 w - -|a1a2 g6b1 b4e1 b1e1|750|bg
1fuoJ|2kr3r/ppp2p2/3b1n1p/nP1pN1p1/P2P1q2/2PB4/5BPP/R2Q1RK1 w - -|e5f7 f4h2|750|ay
0NTOl|4r1k1/4rq1p/p1p3pQ/1bPp4/1P3p2/2P4P/3R1PPB/R5K1 w - -|h6f4 e7e1 a1e1 e8e1|751|bd
02HAo|Q6B/2r1kp2/2Pp4/p6p/P3n1pq/8/1P3PPP/R5K1 w - -|a1e1 h4f2 g1h1 f2e1|752|bdg
0Q2Fk|5rk1/p4Qpp/2p5/8/2B5/5P2/P2q1PPP/4R1K1 b - -|f8f7 e1e8|752|ah
0NMrM|3r2k1/pp3p1p/b3p3/6pN/P5P1/1P2R2P/7r/2R1K3 b - -|d8d2 c1c8 d2d8 c8d8|752|b
1GiMr|8/4p3/4p1p1/1pkrP1Pp/p1pR1P1P/2P1K3/PP6/8 w - -|a2a3 d5d4 c3d4 c5d5|753|wA
18IFy|8/1p5r/p1pBk3/2P1p1p1/1R6/1P4K1/8/8 w - -|g3g4 h7h4 g4g5 h4b4|753|i
1KjIk|8/8/4p3/p7/PP6/2K2k2/8/8 b - -|a5b4 c3b4 e6e5 a4a5 e5e4 a5a6 e4e3 a6a7 f3f2 a7a8q|753|nuz
1VVhn|r2k1bnr/2q3p1/p3ppp1/3pP1B1/Q7/P7/1P3PPP/RN3RK1 w - -|e5f6 c7h2|753|ay
0lLK2|1k6/1p3pp1/p1p1p3/1n1rP2p/1Q3P2/1R1P2q1/PP6/2R4K b - -|b5d4 b4b7|753|a
10KA0|8/8/2K2p2/5P2/8/7k/8/8 w - -|c6d6 h3g4 d6e6 g4g5|754|wz
0eE7r|3Q4/5p1p/4q1p1/5pk1/1P6/q5PK/5P1P/8 b - -|g5h5 d8h4|754|aC
0PPCi|r2q1r1k/1ppb1NpB/2nbpn1p/3pN3/p2P4/2P1P1B1/PPQ2PPP/R3K2R b KQ -|f8f7 e5f7|754|afy
18SQC|2kr2nr/Bp1q2pp/2nb1p2/3Npb2/8/3P1N2/PPP1BPPP/R2Q1RK1 b - -|c6a7 d5b6 c8b8 b6d7|754|g
0oKba|r1b2rk1/pp3pp1/3p3q/3P4/4PNn1/P5P1/1P3QB1/R4RK1 w - -|f2d4 h6h2|754|a
0EHJ3|1r6/3bpPk1/p2p2P1/7r/1qp1P2p/2N2N1P/PPPQ4/1K5R w - -|c3d5 b4b2|754|a
1Wew2|5rk1/ppb1r3/5q2/3pP1pp/8/P1PQ3P/1P1BRP2/1B2K3 b - -|e7e5 d3h7|754|a
08kPY|r2qnr1k/pp3N1P/5nR1/3p4/5P2/2pQ4/PP3P2/2K3R1 b - -|f8f7 g6g8 f6g8 h7g8q|754|bn
1Bofv|7r/3k1q2/3b1Pp1/4p1P1/Q2pPn2/P2P4/1BP5/3K2R1 b - -|d7d8 a4a8 d8d7 a8h8|755|i
04f43|8/7p/8/5k2/8/2KbpNP1/7P/8 b - -|d3e2 f3d4 f5f6 d4e2|755|g
0CFuR|r6k/1pp1b1r1/5N1p/p3P3/1nP2P1q/P7/1P1Q2BP/3R3K b - -|a8d8 d2d8 e7d8 d1d8 g7g8 d8g8|756|cy
0lriz|N1b2rk1/pp2nppp/8/8/6n1/2q1P3/P3NKPP/R2Q1B1R w - -|f2g1 c3e3|756|ay
0vSKz|7r/5p2/3kp3/pp1pN1P1/3P4/P1P2KRr/1P5P/8 b - -|h3h2 e5f7 d6e7 f7h8|756|g
1dJwJ|r2qkbnr/ppp4p/3p1p2/1b1PN1pQ/4P3/7P/PP3PP1/RNB2RK1 b kq -|e8e7 h5f7|757|a
1dHY3|r4rBk/ppq2pp1/4p3/3p4/3n1b2/2P4R/PPQN2PP/5RK1 b - -|h8g8 c2h7|757|a
0OXST|6k1/R4Rp1/2p4p/2p2P2/2P2r2/1P6/Pr6/7K w - -|f7c7 f4f1|757|aA
1OhsW|2kr3r/1ppnbppp/B7/4qP2/P5n1/2N1BR2/1PP1Q1PP/3R3K w - -|h2h3 e5h2|757|a
1j4RC|4r1k1/pp3pp1/7p/8/6Q1/1P3P2/4q2P/6RK b - -|e2e6 g4g7|758|a
0xLcM|8/8/8/p1p5/b4RK1/PkP5/8/8 w - -|f4f5 a4d7 g4f4 d7f5|758|h
1AEap|1k3b2/p7/8/2p1NPp1/8/P1n2Pp1/2B3P1/6K1 b - -|c5c4 e5d7 b8c8 d7f8|758|g
0dEZD|8/2Q5/2p1rk1p/1p3pp1/3r4/P1N4P/1PP2PP1/2K5 w - -|c7h7 e6e1 c3d1 e1d1|758|b
1BLcp|7k/pp1q3r/5p1p/3p4/6R1/2Q4P/PP3PPb/5K2 b - -|d7f7 c3c8 f7e8 c8e8|758|b
0RF7J|4r1k1/1p4p1/pp6/3P4/PP2N1Np/2PQ1P1P/1q4K1/8 w - -|d3d2 b2d2 e4d2 e8e2 g2f1 e2d2|759|g
0h81z|r1b1kb1r/ppp2ppp/2n5/4q3/4B3/6P1/PPPPQ2P/R1B1K1NR b KQkq -|f8c5 e4c6 b7c6 e2e5|759|j
1McqQ|r5k1/5ppp/5n2/2Pp4/pq1P4/R3PP2/2Q3PP/1N4K1 w - -|c2a2 b4e1|759|a
0CaOX|8/8/3pp1p1/8/1k4KP/1p3P2/1Qr5/8 w - -|b2d4 c2c4 d4c4 b4c4|760|hvC
1E5OJ|8/8/8/p3R3/P2P1k2/1P4p1/5pK1/7r w - -|g2h1 f2f1q|760|an
1LKkj|8/8/8/8/1kPN1b2/3Kp3/8/8 b - -|b4c5 d4e6 c5b4 e6f4|760|g
1CJ5K|r1bq4/1p1kbp2/p1p1p2Q/3pP3/4P3/2N5/PPP2P2/R3KB2 w Q -|e1c1 e7g5 h6g5 d8g5|761|g
1VTar|3r1rk1/1p3p2/6R1/3pp1QP/1q6/8/8/6RK b - -|f7g6 g5g6 g8h8 g6h6|761|b
0VSkx|8/8/8/2k2p1p/5p1P/3K1P2/8/8 b - -|c5b4 d3d4 b4b3 d4e5|761|z
0Py7u|4k3/R5p1/4K3/3p2p1/6P1/3r3P/2p2P2/8 b - -|e8f8 a7a8|761|aA
0bY76|5r1k/p1b3pp/8/3Q4/3N4/2P4P/PP3qP1/R6K w - -|d4e6 f2f1 a1f1 f8f1|762|bm
08w3m|8/1p4k1/p1q5/2p4Q/3p2P1/3P2r1/PPP5/R4RK1 w - -|g1h2 c6g2|762|a
13aUK|4B3/p7/1p6/P7/1P6/K1kb4/8/8 w - -|e8g6 d3g6 a5b6 a7b6|763|fB
0eet5|5k2/1q3r2/2r1P2p/3N2p1/2p5/1pQ4P/1P4P1/3R3K b - -|c6e6 c3h8|763|a
0W3wN|2r4k/5p1p/p3ppq1/1p6/3Q4/P5RP/1Pr2PP1/3R2K1 b - -|g6f5 d4d8 c8d8 d1d8|763|bm
0LUUL|6k1/6b1/p1q3p1/1p3pN1/3np3/1P1Q4/P4P2/1R4K1 w - -|d3g3 d4e2 g1g2 e2g3|763|g
1kMbg|3r1rk1/1pp3pp/p7/2b1N3/4p3/8/PPP3PP/R1B1RK2 w - -|f1e2 f8f2|763|a
1LM8f|r2q1r1k/1bp2p2/p2p1b1B/1pn5/4P1QP/1PP5/1P3PP1/RN2R1K1 b - -|f6h4 g4g7|763|a
1FW5k|8/k7/8/p2p3Q/1q1P3P/5P2/PPP3P1/2K5 w - -|h5d5 b4e1|764|aC
1JZ9n|2k2r2/2p2r1p/1pB1R1p1/p1bP4/P1P2p2/6P1/5P1P/4R1K1 b - -|c8d8 e6e8 f8e8 e1e8|764|b
1lKVq|8/kp3p2/p1r1p3/3pqp2/1Q6/PR1B4/1PP4r/1K1R4 b - -|e5d6 b4b7|764|a
1m7ap|4kr2/5p2/4p3/4Q2p/7P/2Pp2p1/1q1B2P1/2r1KR2 w - -|d2c1 b2c1|764|a
1IXAM|rnbq1rk1/4ppb1/3p3p/ppp3Nn/3P4/2P1P1B1/PPQNBPPP/R3K2R b KQ -|h5g3 c2h7|764|a
0gcpH|rnb1k2r/pp3ppp/1qpp1n2/2b1p1B1/4P3/2PP1N2/PP1N1PPP/R2QKB1R w KQkq -|g5f6 c5f2 e1e2 b6e3|765|bx
0on5h|7r/p7/Pp1Nb2p/1kp3p1/1r3p2/8/6PP/1R4K1 b - -|b5a6 b1a1 e6a2 a1a2 b4a4 a2a4|765|c
0viLI|6rk/5p1p/3p1PPQ/1p1P4/1P4r1/7R/1q5K/5R2 w - -|h2h1 b2g2|765|a
0QCbr|rnq1k2r/ppp1pp1p/6p1/3N4/6b1/1P3NP1/P1PPPPBK/Q4R2 b kq -|e8g8 d5e7|765|ay
160rd|r4rk1/pp4p1/3p4/2p1pqP1/2Pn4/2N5/PPP2P1R/2K2QR1 w - -|g1g3 f5c2|765|a
11LnF|8/8/2p5/2Pp4/3B3p/2P2RqP/6P1/3k2K1 b - -|g3e1 f3f1 e1f1 g1f1|765|h
1hRU2|1Q5k/1p3qpp/p4r2/8/8/1P6/P3K3/5R2 b - -|f7f8 b8f8 f6f8 f1f8|766|bdt
0TqTL|8/2k5/7r/5K2/R7/4P3/8/8 w - -|f5e4 h6h4 e4f5 h4a4|766|iA
032NX|7k/1ppq1p2/3p1n1p/p2Pp2b/P1P1P2P/3Qb3/1BB3PK/R7 w - -|d3e3 f6g4 h2g1 g4e3|766|g
1hnRC|r4k2/5ppp/4p3/4P3/2n5/5P1P/1B4PK/1R6 b - -|a8b8 b2a3 c4a3 b1b8|766|j
0S5cy|8/pp1r1k1p/8/n4pB1/8/8/P2bRPPP/2rR2K1 w - -|e2d2 c1d1 d2d1 d7d1|767|bdt
0z0dc|r5kb/p1q2p1p/1p2b1pB/2p5/4N3/5P1P/PP2R1P1/4Q1K1 b - -|e6c4 e4f6 h8f6 e2e8 a8e8 e1e8|767|cmqy
10oHd|5rk1/p5pp/1p1p4/2pR4/2P1r2Q/P7/1q3PPP/3R2K1 w - -|h4e4 b2f2 g1h1 f2f1 d1f1 f8f1|767|cdm
1GDsp|8/p7/8/2pk2K1/8/8/P4P2/8 w - -|f2f4 c5c4 f4f5 c4c3 f5f6 c3c2 f6f7 c2c1q|767|nuz
0pc2w|r3r3/pp4pp/3p4/5k2/8/2P5/PP1PnPPP/R1B1R2K w - -|d2d4 e2g3 h2g3 e8e1|767|jy
0WRqH|8/8/1b6/4pk2/3p3P/3N1K2/5P2/8 w - -|h4h5 e5e4 f3e2 e4d3|767|g
02VTF|3r1rk1/pp3p1p/2npqp2/4pN2/4P3/2P3Q1/P4PPP/R4RK1 b - -|g8h8 g3g7|767|a
1UiD0|7R/2pk3p/7b/4p3/1P5P/3b4/6P1/6K1 b - -|e5e4 h8h7 d7e6 h7h6|767|g
0lZwO|8/pr5p/3k4/R2p2p1/3Pp1P1/1P5P/P2K4/8 b - -|b7f7 a5a6 d6d7 a6a7|768|sA
0OplV|8/1R6/2p2ppk/8/4q3/P3n1P1/1Q5K/8 w - -|b2c1 e4g2|768|a
0C587|3rr1k1/Rpp2ppp/8/3qp3/1B6/2P4b/5QP1/5R1K b - -|e8e6 f2f7 g8h8 f7f8 d8f8 f1f8|768|cdm
09Lts|8/8/2p1pk2/p1Pp1p2/1p1P1Np1/1P2P1P1/P1R2n2/3n3K w - -|h1g2 d1e3 g2f2 e3c2|768|g
1es96|8/r3k3/6Rp/p4p2/P4K2/P7/8/8 b - -|a7b7 g6g7 e7f6 g7b7|768|iA
10yXR|6k1/1ppn3p/p2b2pQ/3P4/8/1P4NP/PBP2qP1/3Rr2K w - -|d1e1 f2e1 g3f1 e1f1|769|bg
0PO7M|r1b2rk1/1pq1bppp/p1n1pn2/8/3PN3/2NQBP2/PPB3PP/R4RK1 b - -|c6b4 e4f6 g7f6 d3h7|769|bjy
0Sqea|8/6p1/p5p1/1p6/6P1/r1k4P/P3RPK1/8 b - -|c3d3 e2e3 d3d4 e3a3|769|iA
13YPA|r4rk1/2q3p1/p3ppb1/2PpP2p/6n1/1P6/PBPN2PP/R3QRK1 w - -|e5f6 c7h2|770|ay
0sDOc|1k6/1p2R3/1K6/3P4/1P2R3/2n1Br1P/r7/8 b - -|c3e4 e7e8|770|a
1XY7S|5r1r/3k4/B1pp2R1/7p/4P1n1/8/PP4Pp/R6K w - -|a1d1 g4f2 h1h2 f2d1|770|g
00LWX|2r4k/5p2/4pNp1/6Pp/q6P/7r/2PQ4/1RKN4 w - -|d2b4 c8c2|770|a
12TGv|7r/3nk3/2pbp2p/p3p1p1/PpK1P2P/3R1PB1/1PPN2P1/8 w - -|d2b3 d7b6|770|a
0peDs|rn1q2k1/pppnb1pp/4p2r/3p1P2/1P2p1Q1/P3P1N1/1BPP2PP/RN3RK1 b - -|h6h4 g4g7|770|ay
03mv2|8/8/6p1/8/5KPk/8/8/8 b - -|g6g5 f4f5 h4h3 f5g5|771|vwz
0KctV|r1b1k2r/p1p2ppp/2p5/3pP3/6nq/2NB4/PPP3PP/R1BQ2KR w kq -|h2h3 h4f2|771|a
0Gd4k|2r2rk1/5ppp/p7/1p1pPp1Q/5P2/2P4n/PPB3PP/R4RqK w - -|f1g1 h3f2|772|ae
0OKdO|r4rk1/pbp1qpp1/1pn1pn1p/4N3/1P1PN3/P3P3/2Q2PPP/RB3RK1 b - -|c6e5 e4f6 g7f6 c2h7|772|bqy
1XwCv|1r4k1/r4ppp/2p1p3/8/1Pp5/P5Q1/1q3PPP/2R1R1K1 b - -|a7a3 g3b8|772|adf
0Wyva|r1b2k2/2pnq1B1/p5Q1/1p1n1P2/3P4/8/PPP3PP/4R1K1 b - -|e7g7 e1e8|772|a
1bFd9|2b2rk1/r1q2Npp/2p2b2/1p6/4Q3/7P/BPP2PP1/R4RK1 b - -|f8f7 e4e8|772|ah
0BovX|1r6/8/5Rp1/K1P4p/3Pb1kP/8/8/8 b - -|g4h4 f6f4 h4g3 f4e4|772|g
0Hmnr|4r1k1/p1p2ppp/8/3B1r2/2P3Q1/1P6/P4qPP/5RK1 w - -|f1f2 e8e1 f2f1 e1f1|772|b
1IVC7|8/8/8/2p2PR1/1pr1k3/8/3K4/8 b - -|b4b3 g5g4 e4f5 g4c4|773|iA
14jlV|8/8/1K3pp1/7p/Pp3P1P/8/1P6/3k4 b - a3|b4b3 a4a5 d1c1 a5a6 c1b2 a6a7 b2c1 a7a8q|773|nuz
1YFnv|1rb3k1/pp4pP/2pp1qQ1/6b1/2PP4/P4p2/1P3PP1/3K1B1R b - -|g8h8 g6e8 f6f8 e8f8|773|by
17t2T|2b3k1/p4r1p/1p4pQ/3pR3/3B2q1/2P1K3/P5PP/8 b - -|g4g2 e5e8 f7f8 e8f8|773|bg
16y1T|4k3/2R5/8/3P4/2pK4/5P2/8/5r2 w - -|d4c4 f1c1 c4d3 c1c7|773|iA
008cl|r3k2r/ppp2p1p/2n1pp2/7q/2PN2b1/2BP1Pb1/PP2B1P1/R2Q1RK1 w kq -|f3g4 h5h2|773|a
0kzS0|2k4r/1b3pp1/2n5/p1p1pPq1/Pp1pP3/1P1PNR1r/2PN1QB1/2R3K1 w - -|e3c4 h3h1|774|ah
1MSAV|r1b3k1/pp3r1p/2p1p1B1/3pP3/5P2/1P2P2R/PKP4R/8 b - -|h7g6 h3h8 g8g7 h2h7|774|b
0qyxh|3r4/pp2b1k1/8/3p4/3N4/P7/1P4KP/3R4 b - -|e7f6 d4e6 g7f7 e6d8|774|g
0MZKe|3B1rk1/1b3ppp/p1p1p3/8/8/3B3n/PPP3PP/1R1QR1qK w - -|e1g1 h3f2|775|ae
07WYg|4r1k1/2q4p/p4Rp1/1pp5/8/2P5/PPQ3PP/7K w - -|h2h3 e8e1 f6f1 e1f1|776|b
15rzc|6k1/p2r1Bpp/1p3n2/2p2q2/P7/1Q2P2P/1P3PP1/3R2K1 b - -|d7f7 d1d8 f6e8 d8e8|776|b
0WaFo|r4rk1/p1p2ppp/2p5/3p2q1/3Pn3/2PQ1P2/PP3P1P/RN2R1K1 w - -|g1h1 e4f2|776|ay
0AuJV|5k2/p3b3/5p2/3Q3p/P2P2qP/2P3P1/1P6/6RK w - -|c3c4 g4h3|776|a
01czg|4kr2/p3n3/2p4Q/2PpP1N1/2pB1p2/q1P5/1r3PPP/1R4K1 w - -|b1b2 a3a1 b2b1 a1b1|776|bdg
1THZe|6Qk/r1p1p1bp/p4n1N/3n4/3P4/q3B3/PpP3PP/1K1R3R b - -|f6g8 h6f7|777|ae
0DEl8|3r4/p1R2k2/3r1p2/5p2/3RbP1p/P5PP/KP3P2/8 b - -|d8d7 c7d7 d6d7 d4d7|777|t
13EeA|rnb1k2r/pppp1ppp/4p3/8/1bPP3q/2N2Pn1/PP1BP2P/R2QKBNR w KQkq -|h2g3 h4g3|777|a
1QjeT|rn3r1k/p4qb1/2p1p1Q1/1p2P1P1/3P1B2/2P3P1/P4PK1/7R b - -|h8g8 g6h7|777|a
0KjPI|8/p3p3/5k2/4b3/6P1/1P1r3P/P4RK1/8 b - -|f6g5 f2f5 g5g6 f5e5|777|g
05W1D|1rr3Qk/6pp/7N/q4p2/6bb/P2PP1P1/5P1P/2B2KR1 b - -|c8g8 h6f7|778|ae
0Ahyx|B7/8/6p1/4bbk1/8/5R1P/4PPK1/8 w - -|a8e4 f5e4 g2g1 e4f3|778|fh
09LYv|5rk1/p3qp1p/4p1pQ/8/4p2R/PP6/2r2PPP/4R1K1 b - -|f8c8 h6h7 g8f8 h7h8|778|b
05imK|3Rq1rk/pb2nppp/1p2pn2/1P2N3/1BP5/4P3/2Q1BPPP/6K1 b - -|e8d8 e5f7|779|aey
1bpzg|5rk1/5R1p/5Kp1/4P3/2Q2P2/8/1p3q2/8 b - -|b2b1q f7f8 g8f8 c4f7|779|bjp
1DABH|4b1k1/1p5q/6pP/pP1QP3/P7/3BP1b1/r7/3K4 b - -|e8f7 d5d8 f7e8 d8e8|779|b
03lri|r4rk1/ppb2p1p/2nqppb1/3p4/5PPN/1B1P3P/PPP1N3/R2Q1RK1 w - -|f4f5 d6h2|779|a
0tnEQ|8/p4r2/1p4k1/3P2p1/PP1R2K1/8/8/8 b - -|f7f4 d4f4 g5f4 g4f4|780|A
1ltfY|2rq1rk1/1b4p1/pnn5/1p1pP1NQ/3P1P2/1P2B1NP/P5K1/b6R b - -|d8e8 h5h7|780|a
0zCP2|r3R1nN/p2Q2pp/nkp2q2/8/8/6B1/P1P2PPP/R5K1 w - -|e8a8 f6a1 d7d1 a1d1|780|bdf
0noxu|5r2/5P2/p7/1kbQ4/8/4N3/P5P1/7K w - -|e3f5 f8h8 f5h6 h8h6 d5h5 h6h5|780|c
1Uvqy|8/pkp5/1p1p4/1P6/P1PR3P/8/3pK3/7r b - -|h1h4 d4h4 d2d1q e2d1|780|fA
0z3WJ|2R5/8/1k6/8/K7/8/8/5r2 b - -|f1b1 c8b8 b6c6 b8b1|780|iA
0g0nx|r2q1bnr/1bpnk1p1/pp1p2Bp/3Pp3/1PP3Q1/2N1P3/PB3PPP/R3K2R b KQ -|d7f6 g4e6|780|a
0aOTM|2q2k2/1p6/p3p3/3p3Q/2PP4/1P5K/6P1/8 b - -|d5c4 h5h8 f8e7 h8c8|781|iC
07OAB|2r3k1/p4ppp/3Qb3/8/2qPN3/P3P1P1/1r3RPP/R6K w - -|f2b2 c4c1 a1c1 c8c1|781|bdm
10iHJ|r4rk1/ppB2ppp/2n5/2b3N1/8/2N3Pq/PPP4P/R2bR2K w - -|g5h3 d1f3|781|a
1P2KY|2kr1br1/1ppq1p1p/2n1b2p/1P1pP3/1P1P4/2N2N1P/5PPK/R2Q1R2 b - -|c6b4 a1a8|782|ad
1WOUC|2r2rk1/1pq2ppp/pb3n2/3ppN2/1P3n2/2P3QP/PB3PP1/2R1R1K1 b - -|e5e4 g3g7|782|ay
0NC0i|r1bqkb1r/1p1np2p/p4pN1/3p2PQ/3P4/8/PPP2P1P/RNB1K2R b KQkq -|h7g6 h5g6|782|a
096ps|3Rr1k1/1p3p1p/pQ4p1/8/P1P2N1P/5bP1/5P2/q5K1 w - -|g1h2 a1h1|782|a
04KbO|2N5/8/1P2p2p/3b1k2/5p2/8/5K1P/8 b - -|d5c6 c8e7 f5e5 e7c6|782|g
0Fvwv|rn1qkb1r/pp2nppp/2p5/4pb2/Q1PpN3/3P2P1/PP2PPBP/R1B1K1NR b KQkq -|b8d7 e4d6|783|ae
1A5tG|r1b1k2r/pp1p3p/3Q2p1/8/1n2q3/2b2NB1/P1P1PPPP/1R1K1B1R w kq -|g3e5 e4c2|783|a
0XbqF|8/pp2R3/2pQ1nk1/6qp/PPP5/3P2Pb/1R3P1P/6K1 w - -|e7e5 g5c1 e5e1 c1e1|784|bg
1GmNk|r1b2rk1/pppp2pp/2n3q1/2PNpp2/1P1NP3/P2P4/4BPPP/R2Q1K1R b - -|c6d4 d5e7 g8h8 e7g6|784|g
0hE5M|1k4r1/7R/2R5/4P1n1/8/7P/7K/8 w - -|h7e7 g5f3 h2h1 g8g1|784|b
0TJ44|6k1/4rp1p/p2p2p1/Q2Pb3/2q1P3/3N1R1P/6P1/7K b - -|c4e4 a5d8 g8g7 d8e7|784|g
0LGVv|2k5/ppp5/2p3P1/5r1p/1P3p2/8/P4R2/6K1 b - -|f5g5 f2g2 g5g6 g2g6|785|vA
0Nv9M|rn3k1r/ppp3pp/5n2/2b5/4Ppb1/1B3N2/PPP3PP/RNBR3K b - -|f6e4 d1d8 f8e7 d8h8|785|i
0ery9|1nb1k2r/4rq1p/4pp2/1Q6/p1BP4/8/1PP3PP/qNK1R1NR b k -|c8d7 b5b8 d7c8 b8c8|786|bf
0skEg|8/8/3k2Np/1p1p3P/2p4r/2P1K3/8/8 b - -|d6c5 g6h4 b5b4 c3b4|786|f
0TXpF|8/8/5k2/pr4p1/6P1/5RK1/8/8 b - -|f6e5 f3f5 e5d4 f5b5|786|iA
1Ji4V|r4rk1/ppp3pp/2n2q2/8/3Pb3/2P5/P4PPP/R1BQR1K1 w - -|e1e4 f6f2 g1h1 f2f1 d1f1 f8f1|787|cd
0Vx9N|6k1/5pp1/3p3p/p2Np2B/b1Pp4/q5P1/P6P/K1R4R w - -|h5d1 a3c1|787|af
0bW2T|8/2p5/1p1p1kp1/pP1Rr2p/P1P1PK1P/6P1/8/8 b - -|f6e6 d5e5 d6e5 f4g5|787|A
00R2A|2kr1b1R/p5p1/8/3P1p2/8/4B3/PPPK1P2/8 w - -|c2c4 f8b4 d2d3 d8h8|788|j
0RQXz|r1b2qk1/pp4bn/4p1p1/3N2Np/2B3nP/3PB3/PPPQ2P1/2K4R b - -|e6d5 c4d5 g8h8 g5f7 f8f7 d5f7|788|y
0M8NQ|1r4k1/1p5p/p3b1pP/3pn3/8/6P1/PP1K4/2R2B1R w - -|c1e1 e5f3 d2d1 f3e1|788|g
0VyBD|k2r3r/p3R1Qp/2pB4/5q2/8/7P/PP3PP1/6K1 b - -|h8g8 e7a7|788|a
0DHT1|r3r1k1/pp3pp1/4p2p/1P1pPq2/P1pP4/2PnR3/2Q1NPPP/5R1K w - -|f2f4 d3f2 f1f2 f5c2|788|j
1L9Ec|1R4k1/p4pp1/8/5P2/7p/5Q2/3r2qP/4K3 b - -|g8h7 f3h5|789|a
1EUGj|2rqk2r/pp1bp1b1/6p1/3pp1Nn/8/2N2Q2/PP3PPP/R1B2RK1 b k -|d5d4 f3f7|789|a
1Y4o8|2r4r/ppqpkp2/4pp2/2b4p/N3P1n1/PB6/1PP2PPP/R2Q1R1K w - -|a4c5 c7h2|789|ay
0qkk1|r2qk2r/pp2bppp/5n2/4P3/2B3b1/5Q2/PP4PP/RNB1K2R w KQkq -|f3f2 d8d1|789|a
0axPc|rnbqr1k1/ppppbppp/8/6N1/4Q3/8/PPP2PPP/RNB1R1K1 b - -|e7g5 e4e8 d8e8 e1e8|789|bd
0HEoq|R7/2k5/8/p1p5/8/1r4P1/6PK/8 b - -|c7b6 a8b8 b6c6 b8b3|789|iA
1gnQI|r2qkb1r/pb1n1ppp/1pn1p3/2p1P3/3pNP2/3P1N2/PPPBB1PP/R2Q1RK1 b kq -|c6e7 e4d6|790|ae
1FQ5a|8/p4rk1/b1p1Rnp1/3p2Qp/1p1P4/5P2/2P2KPP/8 w - -|e6c6 f6e4 f2e3 e4g5|790|h
0obvo|8/8/4R3/2P2p2/1K3k2/r7/8/8 b - -|a3e3 e6e3 f4e3 c5c6 f5f4 c6c7 f4f3 c7c8q|790|nA
0vRJA|2nQ2r1/p3Rkb1/1n4p1/q2p1pBp/1p1P3P/3B4/PpP2P2/1K1N4 b - -|c8e7 d8e7|790|a
1CCyA|r1b3k1/pp2qppp/8/3pr3/8/2P3P1/P1Q1BPP1/R3K2R b KQ -|c8g4 c2h7 g8f8 h7h8|790|by
0phzy|5r1k/1b4pp/p7/Pp1p4/1Q2p2q/2P4P/1P1N1rP1/3R1RK1 b - -|h4g3 b4f8 f2f8 f1f8|791|bdt
0R615|r3nr1k/3qbB2/p1np3p/1pp1p3/4P3/2PP1PR1/PP1N3P/R5QK b - -|e7f6 g3g8 f8g8 g1g8|791|by
089rt|1n4rk/4R3/2p2q1p/p2p1P2/5P2/1P6/8/2R2Q1K w - -|e7e6 f6h4 f1h3 h4h3|791|b
1h4ha|3k4/8/1p2Pp2/1PpK1P2/7p/7P/8/8 w - -|d5d6 c5c4 e6e7 d8e8 d6e6 c4c3 e6f6 c3c2|792|nuz
1UfV1|k5rr/pp6/2p2Q2/8/1PPn2B1/P2P3q/8/4RR1K w - -|g4h3 h8h3|792|a
0cQCO|r1b2knr/pp2q1p1/1bp4p/3BPPBQ/3P4/2P5/PP4PP/RN3R1K b - -|e7g5 h5f7|792|a
1gkw3|8/6R1/2Bk4/p1p2p2/P2p1r2/1P1P3K/2P5/4b3 w - -|c6g2 f4h4|792|a
025U2|R7/8/2p2r1k/P4p1p/3PpP1q/6p1/3B2Qr/6RK w - -|g2h2 h4h2|792|a
1m9L4|8/1k6/8/1pp1B3/p1r4P/8/8/R4K2 w - -|e5f6 c4f4 f1e2 f4f6|792|g
069i5|8/6pk/2pBp2p/3PPq2/3P4/8/Q3b1PP/1R5K w - -|a2e2 f5b1 e2d1 b1d1|792|bdf
0fSJJ|8/8/rpR5/2p1pkpp/p1P3P1/P3KP1P/1P6/8 b - -|h5g4 f3g4|792|aA
1hdhw|8/pp1k4/2pp2pb/8/5P2/3P1K2/PPPB4/8 b - -|d7e6 f4f5 e6f5 d2h6|793|jB
1b4TE|2r1k2r/3b1pp1/p1n1p3/1pnpP1Qp/q6B/8/PPP1NPPP/1K1R1B1R b k -|c6b4 g5e7|793|a
0GvbG|3Bk2r/p5pp/1p2p3/n1p1N3/4P3/2P5/P4PPP/2K4R b - -|e8d8 e5f7 d8e7 f7h8|794|g
0S63b|4r1k1/2p3pp/4b1q1/3P4/1pP4Q/1P2RpP1/5P1P/6K1 w - -|d5e6 g6b1 e3e1 b1e1|794|b
0RjO3|5r1k/2b2p1p/p3b3/7n/1Q3P1q/8/PP3RP1/6K1 b - -|c7f4 b4f8|795|af
0lrfj|6k1/6pp/2p2p2/3np3/1B2B3/5NP1/r4b1P/2R3K1 w - -|g1f1 d5e3|795|a
0Zkvp|8/7r/5kp1/1K4p1/pR4P1/P7/7P/8 w - -|b4b2 h7b7 b5c6 b7b2|795|iA
0mAdK|2kr3r/ppq2pp1/2p1pn2/7p/6n1/P1NBB2P/1P2QPP1/R2R2K1 w - -|e3g5 c7h2 g1f1 h2h1|795|by
1AWoI|8/6p1/p3N2p/7k/1P3K1P/6P1/8/5b2 b - -|g7g6 e6g7|795|a
1g3fd|4r1k1/p5pp/2p5/2Q5/4qrb1/2P5/PP1N1p1P/R4R1K w - -|d2e4 g4f3|796|a
1StyP|8/p1R5/kp6/1N6/Pn2K3/8/1P1r4/8 b - -|d2c2 c7a7|796|a
0bQAE|8/8/5k1p/1P2Pp2/1r1N3P/4K3/8/8 b - -|f6e5 d4c6 e5d6 c6b4|796|g
0C9dk|1bb2rk1/2q3pp/r3pp2/p1Np4/3P4/2P5/PP1BQPPP/R3R1K1 w - -|c5a6 c7h2 g1f1 h2h1|796|by
0tbj5|r1bq2kr/pppp2pp/2n5/2bQP1N1/6n1/2P5/PP3PPP/RNB1K2R b KQ -|g8f8 d5f7|796|a
1Vkga|8/8/1p6/1p1k1p1p/1P3P1P/3PK3/8/8 w - -|e3d2 d5d4 d2c2 d4e3 c2c3 e3f4|797|wz
0q1ZT|5b2/3k1p2/8/1p2PKB1/8/1P6/8/8 w - -|f5f6 f8e7 f6f5 e7g5|797|B
1eq5P|r1b3k1/ppp3pp/2n5/3p4/8/3P1Bp1/PPP2r1q/R2Q1NNK w - -|f1h2 f2h2|797|ay
14SLa|r7/5Q2/1kbp4/1p2pP2/2p1P3/1P1PbN2/1P6/1K1R3R w - -|d3c4 c6e4 d1d3 e4d3|797|bg
1dw8m|8/2K5/p7/k2R4/3P4/8/1r6/8 b - -|b2b5 d5b5 a6b5 d4d5 a5a4 d5d6|798|uA
0BlyU|r1b1k2r/1pqp1p1p/p4np1/5N2/4PNn1/3B4/PPP3PP/R2Q1R1K w kq -|f4d5 c7h2|798|ay
1MKTn|4r3/8/2N3k1/R2B1b2/P7/6p1/6P1/6K1 w - -|g1f1 f5d3 f1g1 e8e1|798|b
1TLnF|4r1r1/1pp2p2/p4Bpk/8/1P6/P3PR2/1Q5q/4K3 b - -|h2b2 f3h3|798|a
0Aclz|4rk2/p1p3pp/5p2/1P6/8/RB6/1PPr1PPP/5K2 w - -|a3a7 d2d1|798|a
1Cza4|1Q4k1/1p3p2/p4qp1/7R/PP5P/8/2r3PK/8 b - -|g8g7 b8h8|798|a
0DHPp|4R3/kpp5/p1q5/P1N5/1P1p2p1/2P3Pp/5P1P/4R1K1 w - -|c3c4 c6g2|799|a
0VKtX|r3kb1r/3n1ppp/pp1p1P2/3Np3/P1P2B2/8/2P2PPP/R4RK1 b kq -|e5f4 d5c7 e8d8 c7a8|799|g
0AC8g|8/8/1k6/2p5/PpP5/8/2K5/8 w - -|c2b3 b6a5 b3b2 a5a4|801|wz
1OGqB|8/5k2/8/R2p3p/P2K2r1/6P1/7P/8 w - -|d4d5 g4g5 d5c4 g5a5|801|iA
1QYTv|1rb4r/3pn1pp/p2k1p2/npPNp3/4P3/1B2B3/PP3PPP/R3K2R b KQ -|d6e6 d5c7|801|aj
1JuNp|8/7k/6r1/7p/8/1Q6/3K4/8 w - -|d2e3 g6g3 e3f4 g3b3|802|iC
05q11|6k1/b4pp1/1qp4p/8/1PQ5/P5NP/5PP1/6K1 w - -|c4d3 b6f2 g1h2 f2g1|803|b
0tjPQ|rn1k1b1r/pp3Ppp/2p5/8/4p3/1B5n/PPPP2PP/RNB2RqK w - -|f1g1 h3f2|804|ae
1W1d7|r2k1r2/ppp4p/2n1Q3/1q4B1/3Pp3/8/PPP3PP/R4R1K b - -|b5g5 f1f8|804|af
1XFUB|5k2/4rp2/p2Q4/1p6/1Pq5/P3p2P/4R1P1/6K1 w - -|e2e3 c4c1 g1h2 c1e3|804|g
1jY1H|r6k/ppqb1Qpp/3b4/2p2p2/1nP5/1P2P3/PBB2PPP/R4RK1 b - -|b4c2 f7g7|804|ay
1Jw3d|r3k2r/pp3ppp/2p5/4q3/Q1B1P1n1/3P4/PP2bRPP/R1B3K1 w kq -|f2e2 e5h2 g1f1 h2h1|804|by
16rJ1|1r6/4Pk1p/p4P2/3p4/8/8/7P/3KR3 w - -|e1f1 b8b1 d1d2 b1f1 e7e8q f7e8|804|iA
0FxNY|3r1r1k/pp3pbQ/2n2N2/2P5/q2P4/P1B2P2/2b1P3/R3KBNR b KQ -|c2h7 h1h7|804|ay
1L9PA|rn2k1nr/ppp2ppp/8/2b5/3qp1b1/3P4/PPP1BPPP/RNBQK2R w KQkq -|e2g4 d4f2|805|ax
1escA|r2b2k1/pn3ppp/1pN1p3/8/1PR2B2/6P1/P4P1P/6K1 b - -|a8c8 c6e7 d8e7 c4c8|805|j
1N6UT|r2q1rk1/pb3p2/1p2p1p1/3pPnNp/5PP1/PP1P3Q/1B5P/R4RK1 b - -|h5g4 h3h7|805|a
1ldcX|5k2/3Q2p1/p3pq1p/3p4/8/8/Pr3PPP/1B2R1K1 w - -|b1h7 f6f2 g1h1 f2e1|805|bg
1SR45|8/8/1kr5/p2K1Rp1/P4pPp/5P1P/8/8 w - -|f5g5 c6c5 d5e4 c5g5|805|iA
0tFgf|r2qr1Qk/1pp1b1pp/p1b2n1N/6B1/3P4/2N5/PP3PPP/R3R1K1 b - -|f6g8 h6f7|806|ae
0mJjo|8/1p6/2k4p/6pP/p1K3P1/P2P4/8/8 b - -|b7b5 c4b4 c6d5 b4b5|806|vz
1RfMA|8/p1Nnk2p/1p1N1p2/6p1/PP1P2P1/7P/b5P1/6K1 w - -|d6c8 e7d8 c8a7 d8c7|806|gv
0IQAr|8/4k3/4p3/p7/P4PP1/1B6/4n1K1/8 w - -|g2f3 e2d4 f3e4 d4b3|806|g
03sBK|r2r2k1/2R3p1/5pNp/p4N2/Pn2P3/7P/1P4P1/6K1 b - -|g8h7 c7g7|806|a
1mhmR|2r5/1p2pQbk/6pp/4R3/2P5/5B1n/6PP/2R3qK w - -|c1g1 h3f2|807|ae
0sgYj|2r3k1/5ppp/Qp6/4p3/4b3/2P1q2P/PP2N1PK/3R4 b - -|c8a8 a6a8 e4a8 d1d8|807|bdm
1KpZp|r1b1k2r/2p2p2/3p1q1p/p1bB2p1/4P3/3P2P1/PPP2PP1/R2QK2R w KQkq -|d5a8 f6f2|808|ax
1F2wg|8/8/4p3/k1p1P2p/2P3pP/p1P3P1/8/1K6 w - -|b1a2 a5a4 a2b1 a4b3|808|wz
04wVb|8/2R3pp/1K6/6k1/3P4/8/2r5/8 b - -|c2c7 b6c7 g5f4 d4d5 g7g5 d5d6 g5g4 d6d7 g4g3 d7d8q|808|nu
1FdYM|8/4k1pp/8/R2p1p2/3P4/1P2PPP1/2n3KP/8 w - -|a5d5 c2e3 g2f2 e3d5|808|g
0ynLH|8/1kpq4/1p1p1pn1/pP3Nr1/P3P1PQ/2P5/5PK1/R3R3 w - -|h4h3 g6f4 g2g3 f4h3|808|g
0iAS3|8/p6p/1p2k3/5R2/5K2/1P2P2P/P1r5/8 w - -|f5f8 c2f2 f4e4 f2f8|809|iA
1OMt0|1R6/8/4k3/4r3/3K4/8/8/8 b - -|e6f5 b8f8 f5e6 f8e8 e6d7 e8e5|809|ioA
129Jg|8/p1p2Qpk/7p/4N3/3rb3/P7/6qP/6RK w - -|g1g2 d4d1 f7f1 d1f1|809|bh
1RQWo|8/4b3/6k1/5p2/3BnPp1/6Pp/7P/3R1K2 w - -|d1b1 e4d2 f1e2 d2b1|809|g
1YP6T|1k6/pp6/1P5R/P1P2p2/2K2r2/7P/8/8 w - -|c4b5 a7a6|809|aA
0jbZh|2R2rk1/R3Qpp1/1p2p2p/3b4/3Pq3/4P1P1/PP1K1P2/8 b - -|f8c8 e7f7 g8h8 f7g7|809|b
14HyS|6k1/3b1pbp/QP2p1p1/P7/8/2n1PN2/2q1BPPP/5RK1 w - -|a6d3 c3e2 d3e2 c2e2|810|y
0ZmE4|8/8/3k4/1B1n1p2/1PpP3b/2P5/8/1N3K2 w - -|b5c4 d5e3 f1e2 e3c4|810|g
0FkUH|r4rk1/p1p2p1p/2pb4/4p3/Q3P3/2NP1pPq/PP3P1P/2R2RK1 w - -|a4d1 h3g2|810|a
1LWLQ|8/3R1pkp/1B2p1p1/4P3/4KP2/5P2/8/7r w - -|b6d8 h1e1 e4d3 e1d1 d3e2 d1d7|810|i
177CF|4rr2/p1q2pk1/1p4pp/3Pp3/2PnB1PP/1P4Q1/P4R2/5RK1 w - -|f2f6 d4e2 g1h2 e2g3|810|g
14mf9|2r4k/3R2pp/8/P3Ppq1/4b3/1QP5/6P1/R5K1 w - -|a1d1 g5g2|811|a
1P2tL|r1b1kb1r/pp3ppp/2p5/8/2N1PB2/3B3n/P1P3PP/R2Q1RqK w kq -|f1g1 h3f2|812|ae
1BKH0|3r2k1/p1Q4p/6p1/3qpp2/5n2/P7/1Pn2PPP/RN3RK1 w - -|c7c2 d5g2|812|a
0BIff|r4rk1/1p1q1pp1/p4b1p/2P1p3/PP1pPn2/3B1NPb/2PNQP2/RR4K1 w - -|g3f4 d7g4 g1h2 g4g2|812|by
0oZ3n|rn1qkb1r/1p3ppp/p2p4/3pP3/3P4/5B2/PP3PPP/R1BQK2R w KQkq -|f3d5 d8a5 c1d2 a5d5|814|g
1KcDw|8/8/4Q3/6K1/6P1/1p6/2q5/1k6 w - -|e6e1 c2c1 e1c1 b1c1|815|C
1dwHq|8/5r2/2k5/1R1p2P1/4nP2/P3P3/4K3/8 w - -|b5b1 e4c3 e2d3 c3b1|815|g
1IODT|8/8/3b4/1N1k1p2/7p/5K1P/8/8 w - -|b5d6 d5d6 f3f4 d6e6|816|v
0NaNS|2knQ1nr/pp3p1p/2bp4/6pq/8/2R3P1/PPPP1P1P/R1B3K1 w - -|d2d4 h5d1 e8e1 d1e1|816|by
18xkn|8/R6p/5p1k/5P2/4P2P/p3K3/7r/8 w - -|a7a3 h2h3 e3d4 h3a3|816|iA
1itKD|4r1k1/p4ppp/6q1/3p1p2/3P1Q2/2PR3P/r4NP1/6K1 b - -|e8e4 f4b8 e4e8 b8e8|817|b
0a9az|1r4k1/4qppp/2p5/3pb3/1P6/P6P/4QPP1/R4RK1 w - -|a1c1 e5h2 g1h2 e7e2|817|j
15bmZ|3qk3/5pp1/Q3p1p1/1p2P3/8/4b3/P5Pr/5R1K w - -|h1h2 d8h4|817|a
1REic|rr4k1/p3bpp1/5p1p/3P1B2/8/2q5/PPPN1PPP/2KR3R w - -|b2c3 e7a3|818|a
0gFJQ|1r4k1/1P3p1p/4p1p1/8/1RP5/5P2/8/3K4 b - -|h7h5 c4c5 g8f8 c5c6|819|uA
0tXJW|r2q1rk1/4np1p/p4p2/bp2pN2/6Q1/PPPP4/5PPP/R4RK1 b - -|g8h8 g4g7|819|a
1VkZ3|r1bq1bkr/2ppn1pp/p7/np2N3/4P3/5Q2/PPPP1PPP/RNB2RK1 b - -|a5c6 f3f7|819|a
1hQX6|8/8/6P1/8/1P6/3pn3/PK2k2P/5R2 b - -|e3f1 g6g7 d3d2 g7g8q|820|nB
0mtgJ|8/8/8/p2p1K2/3P4/1k2P3/5P2/8 w - -|f5e5 a5a4 f2f4 a4a3 f4f5 a3a2 f5f6 a2a1q|820|nuz
10RBX|rnb2rk1/ppp2ppp/1q6/3p4/4n3/B2B1N2/P1PP2PP/RN1Q2KR w - -|g1f1 b6f2|820|a
0OCd5|8/5p2/1k2p1p1/3rP2p/2K2P1P/3R2P1/8/8 b - -|b6c6 d3d5 e6d5 c4d4|822|wA
03Ws6|8/2k1N3/8/2Pp1p1p/3P1P1P/8/1pK5/2b5 b - -|c1e3 e7d5 c7c6 d5e3 b2b1q c2b1|822|g
0Mkat|r5k1/1ppqbrn1/p1npb1N1/4ppB1/PP2P2Q/2PP3P/5PP1/RN2K2R b KQ -|e7g5 h4h8|822|a
1NmoC|2k5/2P5/2K3p1/3p4/1P6/8/8/8 b - -|d5d4 b4b5 d4d3 b5b6 d3d2 b6b7|823|cnuz
1UnbO|8/8/8/4ppk1/3n4/1pK3P1/8/4Q3 w - -|c3b4 d4c2 b4b3 c2e1|823|g
1drkj|6k1/1p3p1p/p2p2p1/3P4/1P1pP3/Pr1B4/R2Q4/3K2q1 w - -|d1c2 g1b1|823|a
04noT|6rk/1Q3Kp1/5p2/8/P4B2/8/8/5r2 b - -|f1f4 b7h1 f4h4 h1h4|825|bC
0QuZf|2r3k1/5ppp/3P4/8/4P3/1Q3R1P/p2q2P1/2r2BK1 b - -|a2a1q b3f7 g8h8 f7f8 c8f8 f3f8|825|cdm
18GYX|8/2pn2k1/p3R2p/1p5B/8/2P4P/P2r1r1P/6RK b - -|g7f8 e6e8|826|a
18gYN|2q2rQk/pp4pp/7N/3P4/8/P6P/6PK/8 b - -|f8g8 h6f7|827|ae
0wctg|8/2K4p/8/6p1/1P6/7P/8/5k2 b - -|f1g2 b4b5 g2h3 b5b6 g5g4 b6b7|827|nuz
109cE|r1b1r1k1/pp3ppp/2p5/2P1q3/3P4/P2B4/1P1Q1PPP/R4RK1 b - -|e5d4 d3h7 g8h7 d2d4|827|jy
11OtW|r4rk1/1b1q1p2/p3pBp1/1p4NQ/3PBb2/P7/1P3PPP/2R3K1 b - -|g6h5 e4h7|827|a
06q6Y|7Q/p2P4/5rk1/5q1p/8/2P5/P4PPP/3R2K1 w - -|d7d8q f5f2 g1h1 f2f1 d1f1 f6f1|827|cdm
0ZVv1|3R4/8/3n4/p1kp4/P5P1/1P6/2r2PK1/8 b - -|d6e4 d8c8 c5b4 c8c2|828|i
1SwpQ|6k1/b4pp1/2Q4p/8/P4PNq/2P2R1P/3r4/1R2r2K w - -|b1e1 h4e1 f3f1 e1f1|829|b
0LamX|N1bk2nr/pp1p1ppp/8/8/1B1qP3/3P2P1/P1n2K1P/R2Q1BNR w - -|f2e2 d4e3|829|a
1dXUv|r2qkb1r/pp2np1p/3p1np1/1N1Pp3/Q1P3b1/5N2/PP2BPPP/R1B2RK1 b kq -|g4d7 b5d6|830|ae
0Ch44|3rr3/p5pk/1ppBR2p/2P2p2/1P1P4/1Q6/3q1PPP/1R4K1 w - -|b1e1 d2e1 e6e1 e8e1|831|bdt
06H5L|7R/8/2r5/1k6/3K4/8/8/8 b - -|c6c5 h8b8 b5c6 b8c8 c6d7 c8c5|831|ioA
0kd1d|r1kr1b2/pp3Q2/2b1NP2/3p4/q1p5/6P1/5PBP/4R1K1 b - -|a4b4 f7c7|831|a
08627|r2q1rk1/1pp2ppp/p2p4/3n4/4P3/1BN1PP1b/PP6/R2QR1K1 w - -|c3d5 d8g5 g1h2 g5g2|831|by
0xoGf|r4rk1/1b2qppp/pp2p3/2p1P1N1/2P2PP1/N2Q4/PPP4P/2KR4 b - -|a8d8 d3h7|831|ay
1iAlc|r1bq1k1r/pp3p1p/6p1/1B1pb3/8/2N1P1P1/PP3PP1/R2QK2R w KQ -|d1d5 e5c3 b2c3 d8d5|832|r
1lkv1|r1bqrk1Q/pp4p1/2n1p3/3nP1N1/8/2P5/P2B1PPP/R3K2R b KQ -|f8e7 h8g7|832|a
1DpYO|8/8/1Q6/P3r3/1P2rk2/8/6P1/6K1 w - -|a5a6 e4e1 g1h2 e5h5|833|bC
02Jv8|1r4k1/p2R2pp/1pN1p3/8/8/8/bP3PPP/6K1 b - -|b8c8 c6e7 g8f8 e7c8|833|g
1ZBB9|8/8/6K1/7P/3p1k2/3B4/1b6/8 b - -|f4e3 h5h6 e3d3 h6h7 d3c2 h7h8q|834|mnB
1Crpw|2k4r/1ppb1p2/1p1p2p1/3P2N1/4PP2/2N3q1/PP2BRP1/5RK1 w - -|f1e1 g3h2 g1f1 h2h1|834|by
1Cp9E|8/6kp/3R4/6P1/6PP/3pK3/8/6r1 w - -|e3d3 g1d1 d3e3 d1d6|834|iA
1Ug5F|7k/6p1/2B4p/1p3p2/3q1P2/Rr2R1P1/2b4P/2Q3K1 b - -|d4e3 c1e3 b3e3 a3e3|835|t
1S88N|8/8/7p/p2kp1p1/P1p3P1/2K2PP1/2P5/8 b - -|e5e4 f3e4 d5c5 e4e5 c5d5 e5e6|836|uz
08mPy|3rr1k1/pb3R1p/1p4p1/2p5/2Pq4/3B3Q/P5PP/2B4K b - -|d4d3 h3h7|836|a
0HYTG|r3k2r/pp3ppp/3bpn2/3P3q/8/1BN2P2/PP2QPK1/R1BR4 w kq -|d5e6 h5h2 g2f1 h2h1|836|b
0oFi3|3r4/p4k2/4pp1p/2p2p2/2PB1P2/4P1RR/P4KPP/1r6 w - -|d4c5 d8d2 f2f3 b1f1|836|b
0dWyR|r3r1k1/p3bp1p/2p2npP/2qpQ2R/5B2/4PP2/5P2/3RK3 b - -|g6h5 e5g5 g8f8 g5g7|836|by
1i7wd|r6k/1p1q2pp/p2b2p1/3Q4/3P4/2P5/PP1B2PP/4RK2 w - -|f1g1 d6h2 g1h2 d7d5|837|j
0q5hq|r4rk1/ppp2pp1/5P1p/7Q/3p4/P5Nn/1P4PP/5RqK w - -|f1g1 h3f2|838|ae
09T0Q|2r3k1/1p3p1p/p2p2pB/3q4/P2b1PQ1/1Pr4P/2P3P1/2R2R1K b - -|c3c2 g4c8 c2c8 c1c8|838|bt
0lLWg|4r1k1/1P3ppp/1p4b1/1N3nQ1/q7/5B2/1P4PP/3R3K w - -|b5c7 a4d1 f3d1 e8e1|838|bdm
1eF47|8/8/1p4p1/1N5p/3p2k1/P7/2P5/2K5 w - -|b5d4 h5h4 c1d2 h4h3|838|uB
1UnLP|8/1p2kppp/8/1N1pp3/8/4K3/PP4PP/8 w - -|b5c3 d5d4 e3e4 d4c3|838|gB
0wIYj|r3r1k1/2pq1p2/3b1n1p/ppp1pN2/4P3/2PP2QP/PP3PP1/R3R1K1 b - -|g8f8 g3g7|838|a
01H4V|r5k1/6p1/2N3pp/3p4/P2P4/1P5n/6PP/5RqK w - -|f1g1 h3f2|839|ae
08TGD|3r3k/p3RpRp/1p2bP2/8/7P/r1P5/8/6K1 b - -|d8g8 g7g8 h8g8 e7e8|839|bp
02nxc|r3k2r/pp1q3p/4p1p1/2bN4/P5Pn/8/RPP4P/2BQR2K b kq -|d7c6 e1e6 c6e6 d5c7 e8f7 c7e6|839|gmpy
0eLaY|2r1kb1r/pp3ppp/8/q2R2B1/1n6/Pb2P3/1P3PPP/K4BNR w k -|d5a5 c8c1|839|a
0cys0|r2q1rkb/pp3p1p/2p2N1P/5Q1p/4B3/6P1/PP3PK1/R1B5 b - -|d8f6 f5h7|839|ay
1ChAw|5rk1/1Q3ppp/p2p4/3P1P2/P7/2r4n/B5PP/R4RqK w - -|f1g1 h3f2|840|ae
0OA31|2r3kr/4Rppp/Q7/7P/2pP1K2/4NPB1/P2q2bP/8 b - -|g2h3 a6c8 h3c8 e7e8|840|bdm
0slcy|3r4/p1k1p3/2prb3/8/4Q3/qPN2P2/P1P1N1P1/1K5R w - -|h1h6 d6d1 c3d1 d8d1 e2c1 a3c1|840|cm
0iYsm|3r2k1/pp2ppbp/6p1/q2B1b2/3P4/2r1BQ1P/PP3PP1/2KR3R w - -|b2c3 a5c3|840|a
125Zx|r2qr1k1/p4ppp/2Q5/8/6n1/2N5/PP3PPK/R1BR4 w - -|h2g1 d8d1 c3d1 e8e1|840|bm
1Jaaz|6k1/p4p1p/3p2pP/2p1P3/2PbQP2/8/1p2B1PK/r7 b - -|b2b1q e4a8 b1b8 a8b8|841|b
1bKgY|7k/8/4R1Qp/1p6/p1q5/P1p4P/1PKr2P1/8 w - -|c2c1 c4f1 e6e1 f1e1|841|b
0gOE9|5r2/5pkp/6n1/1P1p1p1Q/8/7P/5PK1/8 w - -|h5f5 g6h4 g2f1 h4f5|841|g
0AD6V|5r1k/7p/5Q2/6R1/3p4/P7/1Pq2PPP/4R1K1 b - -|f8f6 e1e8 f6f8 e8f8|842|bC
11RpW|r1b2rk1/p1Q1b1pp/8/3pN2q/4n3/2N5/PPP2PPP/R1BR2K1 w - -|c3d5 h5d1|842|af
11GLn|6k1/8/6PP/3p4/p3p3/5r2/1p2K3/7R b - -|f3f6 h6h7 g8h8 g6g7 h8g7 h7h8q|842|npyA
1Lg6H|4r3/3R1R1p/p5k1/1p6/8/2r4P/P6K/8 w - -|f7h7 e8e2 h2g1 c3c1 d7d1 c1d1|842|cA
14Dd9|r5k1/p2n2pp/2p1R1q1/8/2QP4/5r2/R4PPP/2B3K1 b - -|g6d3 e6e8|842|aj
0Hccm|3rr1k1/ppq2ppp/3b1n2/3pn3/8/1B2B1NP/PPPQ1PP1/R4RK1 w - -|e3f4 e5f3 g2f3 d6f4|842|jy
1L1P1|r4rQk/ppp3pp/7N/8/3n4/2qP3P/P1P2PP1/R3R1K1 b - -|f8g8 h6f7|843|ae
1lAgK|7k/6p1/p1p4p/2N5/5r2/1P5q/P1P1Q2P/5R1K w - -|e2g2 f4f1 g2f1 h3f1|843|bt
1VKXL|r2qr1k1/1p3ppp/p7/b1pPn3/P3P1b1/2N2N2/1PQ1B1PP/R4RK1 b - -|d8f6 f3e5 f6e5 e2g4|843|jk
1JQm4|1b6/8/p1k2B2/1p3p1p/1P1K1PpP/P5P1/8/8 b - -|c6d6 f6e5 d6d7 e5b8|843|iB
0Pe8c|8/6k1/1p6/p6p/5P2/4PKP1/7P/8 w - -|e3e4 a5a4 f3e2 a4a3 e2d3 a3a2|843|nuz
0gtQf|8/8/8/8/6kp/4K3/5P2/8 w - -|f2f3 g4g3 f3f4 h4h3 f4f5 h3h2|843|nvz
0zT4o|5Q2/q2N1pk1/p1p3p1/Pp1b3p/3P3P/2p2P2/5KP1/8 b - -|g7h7 d7f6|843|a
02lJV|5N1k/4q1p1/p1p4p/1p1n1Q2/8/7P/5PPK/8 b - -|e7f6 f5h7|843|a
14aUf|6rk/p6p/1p2p1r1/2bpPp2/P1p2P2/2P2BPq/1PQ3RK/R7 w - -|h2h3 g6h6 f3h5 h6h5|843|b
0Jrpo|8/8/p7/1p4K1/1P2k1p1/1P4P1/8/8 b - -|e4f3 g5h4 f3e4 h4g4|844|wz
1OiJz|3r2k1/pp3ppp/6q1/1B6/1n6/PbN1B3/1P3PPP/2K1Q2R w - -|a3b4 g6c2|844|a
1F1JE|r1b1k1nr/p4ppp/3bp3/3p4/3B4/2qB4/P1P2PPP/R2Q1RK1 b kq -|c3d4 d3b5 e8e7 d1d4|844|j
0cMlC|3r2k1/5pp1/p6p/5B2/8/3R1Q2/5PPP/1q4K1 w - -|f3d1 b1d1 d3d1 d8d1|845|bdt
1jMwt|r5k1/pp1QR1pp/5pq1/4p2P/6P1/1P2Pn2/1B3P2/5K2 b - -|g6g4 e7e8 a8e8 d7e8|845|b
19IQh|6k1/1p3Np1/1p2N3/3p3p/1P4rP/r7/2Pn1RP1/1K3R2 w - -|f2d2 g4b4 b1c1 a3a1|845|b
1k99o|5bk1/1pp3N1/p1p4p/8/7P/2BP3b/PPP1KP2/8 w - -|g7h5 h3g4 f2f3 g4h5|845|g
0pFJs|8/1pb5/k2p3p/3Pp1pP/1K2PpP1/P4P2/8/4B3 w - -|a3a4 c7a5 b4a3 a5e1|846|iB
1J9tG|r4rk1/pp2bppp/1qp1pn2/8/2PP1B2/1P1B2PP/P4P2/R2Q1RK1 b - -|b6d4 d3h7 f6h7 d1d4|846|jy
0LGde|1k1r4/p1p3R1/1pQp1p2/3Pp3/1P2Pb1q/2P2b1K/P4P2/R7 w - -|h3h4 d8h8 g7h7 h8h7|847|b
0HkvO|2Rr2k1/pp1Prppp/8/1P6/P4b2/6NP/6K1/3R4 b - -|e7d7 c8d8 d7d8 d1d8|848|bdt
10DKA|8/b1pk2p1/7p/p1p1KP2/P1P1P3/6B1/1P5P/8 w - -|e5d5 c7c6 d5e5 a7b8|848|bB
0gY12|2r3k1/6pp/2N5/3n1p2/p2Pp3/4P1P1/2R2PP1/6K1 b - -|g8f7 c6e5 f7e7 c2c8|848|j
0NeaS|6R1/p7/1p4R1/8/4k1P1/4b3/PP5r/1K6 w - -|g6c6 h2h1 b1c2 h1c1 c2b3 c1c6|849|i
0PaHR|r2q1rk1/1b1n1p2/1p1p1n1Q/p1pPpN2/2P1P3/P2B1P2/1P4PP/R3K2R b KQ -|f6h7 h6g7|849|a
0FXRt|8/1pp2kpp/p2pp3/3Nn3/4P3/P2P4/1PPq2PP/5QK1 b - -|f7g8 d5e7 g8h8 f1f8|849|by
1KyuZ|8/2k4p/2p5/p2b4/P2P4/4QNPP/5P1K/5q2 w - -|f3g1 f1g2|849|a
1cNy8|2kr1b1r/B1p1qppp/2p2n2/3p4/4P3/2N2PPb/PPP1B2P/R2QR1K1 b - -|d5e4 e2a6|849|a
0Rgr4|3r2k1/5q1p/2Q3p1/8/1P2P3/P7/5rPP/5RK1 w - -|f1f2 d8d1 f2f1 d1f1|849|b
1UWbv|5rk1/5pp1/4pb2/2Q5/P2PqP2/6Pp/5B1P/2R3K1 w - -|c5c2 e4g2|849|a
1U9r4|1Q6/Q4ppk/3p1n1p/3P1q2/8/8/2r1NPPP/R2R2K1 w - -|e2d4 f5f2 g1h1 f2g2|850|b
05RQN|r3r1k1/1b1nqpp1/4p2p/p2pP1NQ/1p5P/2P5/PPB2PP1/R3R1K1 b - -|h6g5 h5h7 g8f8 h7h8|850|by
0i4sR|3r1rk1/1b2npbp/ppq1p1p1/8/2P2P2/2N1B3/PP1QB1PP/3R1RK1 w - -|d2d8 c6g2|851|ay
0pT5i|2kr3r/1p1n2p1/p1R2p2/3p2p1/P2P2P1/b1P2PBP/2P3K1/4RB2 b - -|b7c6 f1a6|851|a
1Nt5I|5k2/pb3r1p/p1pN4/5r2/2pB4/4R2P/PP4P1/6K1 b - -|c6c5 e3e8|851|a
1j9BV|r1b1rk2/1p2Ppp1/pn5p/8/2B3n1/2N2N2/PPP3PP/2KRR3 b - -|e8e7 d1d8 e7e8 e1e8|851|b
1fZW3|r2qkb1r/pp2pppp/n1p5/3nNb2/3P4/1QN5/PP2PPPP/R1B1KB1R b KQkq -|d5c3 b3f7|852|ax
0IQWZ|k6r/p2qr2p/1Q2bpp1/3p1p2/N2P3P/8/PPP1R1P1/2K1R3 b - -|a7b6 a4b6 a8b7 b6d7 e7d7 e2e6|852|gk
15jUO|r1b1k2r/ppp2ppp/8/2bpq3/6n1/1B6/PP2NPPP/RNBQK2R w KQkq -|e1g1 e5h2|852|ay
0UvMW|3r2k1/1p3p1p/p5p1/2q1p3/2P1P1n1/1P3N1P/PQ1r2P1/2R1RK2 w - -|f3d2 c5f2|852|a
04xSr|8/5k2/4r3/3K4/8/8/8/7R b - -|f7e7 h1h7 e7f6 h7h6 f6g5 h6e6|853|ioyA
15Cbk|rnbqkbnr/ppp4p/3p4/6pQ/2B1Pp1P/8/PPPP2P1/RNB1K2R b KQkq -|e8e7 h5f7|853|a
1iRVV|8/8/3p2p1/p5K1/P1pk3P/8/1P6/8 b - -|d4e5 g5g6 e5e4 h4h5 d6d5 h5h6 d5d4 h6h7|854|nuz
0Lmrj|4bR1k/4P1bp/6p1/rp1B4/4P3/2N5/PP1r2PP/7K b - -|g7f8 e7f8q|854|an
1afvu|2R1N3/r4p1p/4p2k/r4Pp1/6P1/8/6P1/5K2 b - -|e6f5 c8c6 f7f6 c6f6|854|b
1ko9e|r2q1k1r/1bpp1R2/pp5n/n3P1pQ/P1BPP3/2P1B3/2P3PP/R5K1 b - -|h6f7 h5f7|854|a
0gyUE|r3k2r/pp1n1ppp/2p5/3p1p2/3P2n1/2NBP3/PPP3P1/R1BQRK1q w kq -|f1e2 h1g2|854|a
07QCf|q3k2r/p1p2ppp/Q7/1p2p3/1bpn2n1/2N3P1/PP2PP1P/R1B2RK1 w k -|c3b5 d4e2|854|ay
04l90|r1br2Qk/2qnb1pp/2p2p1N/p1p5/2P1NP2/2BP4/PP4PP/R4R1K b - -|d8g8 h6f7|855|ae
0czto|8/8/R5kp/p1rn2p1/1p6/1P5P/6PK/8 b - -|g6h5 g2g4 h5h4 a6h6|855|bo
1fOgK|8/8/8/5p1p/8/5KPk/5P2/8 b - -|h5h4 g3h4 h3h4 f3f4 h4h5 f4f5|855|z
0aBsQ|r1bq1bkr/ppp3pp/2n5/3pp1N1/3P4/5Q2/PPP2PPP/RNB1K2R b KQ -|e5d4 f3f7|855|a
0VABK|rn1r2k1/1b2bppp/p4n2/1pp1N3/5P2/7P/PPP3P1/RNB1RBK1 b - -|b8c6 e5c6 b7c6 e1e7|856|jk
1HlXO|7k/2n1p1qP/3p1r2/2pP1BN1/4PP1Q/8/1P6/6K1 b - -|f6h6 h4h6 g7h6 g5f7 h8g7 f7h6|856|gmpy
0RmGe|8/2p2R1p/p2p2pQ/8/4r1Pk/1PP4P/1Pq1r3/5RK1 b - -|h4g3 f1f3|856|a
0jLs7|8/8/2Q5/1p4p1/1P2k3/3p3P/3K4/5q2 b - -|e4f4 c6f6 f4e4 f6f1|857|iC
174wa|8/8/4p1p1/2k4p/2P2P1P/b1K3P1/6N1/8 w - -|g2e1 a3b4 c3d3 b4e1|857|i
0POUH|rn3rk1/1b1q2P1/p4p1p/1p1pp3/8/2PQ4/PP1N1P1P/2KR2R1 b - -|f8f7 d3h7 g8h7 g7g8q|857|bnpy
1QDkB|8/3n1p2/3p1np1/5k2/N1P2P2/1P4KP/4R3/8 w - -|e2d2 f6e4 g3f3 e4d2|857|g
0MYww|3r2k1/3r2pp/p3p3/5p2/N1p2P2/P3P1P1/1PR1K2P/8 b - -|d8c8 a4b6 d7c7 b6c8|857|g
1Z74B|6rk/4K2p/3Np3/3r1p1p/8/8/PP5P/5R2 b - -|d5d2 d6f7 h8g7 f1g1 d2g2 g1g2|857|c
0DWyK|4rr1k/2p2p1p/2p4q/p1n2bN1/P4P2/1P1pP1R1/2PP2QP/2KN2R1 b - -|d3c2 g5f7 f8f7 g3g8 e8g8 g2g8|858|cmqy
0QDKU|4rk2/pp4pp/3p1n2/8/8/5Q2/PPP4q/R4KR1 w - -|a1e1 e8e1 f1e1 h2g1|858|p
1aepV|r1bq2kr/ppp1b1pp/2n2n2/6N1/2Q5/2N5/PP3PPP/R1B1R1K1 b - -|g8f8 c4f7|858|a
1agFY|1q2k2r/b2n1pp1/4p3/7p/N1p1P1n1/2N5/1PPQ2PP/3R1R1K w k -|h2h3 b8h2|858|a
0EYiI|r2n2k1/p3q2p/4bpp1/1p2p3/Q7/PNP1P1BP/5PP1/R5K1 w - -|a4b4 e7b4 a3b4 e6b3|859|k
16JKk|4r1k1/ppp2p2/6p1/3q4/PP6/2Q3PP/4p2K/3RR3 b - -|e2d1q e1e8 g8h7 c3h8|859|bf
0JCIA|r5kR/1p2qpp1/p5n1/2p3P1/P2p1PP1/3Q4/1PP1r3/2K4R b - -|g6h8 d3h7 g8f8 h7h8|859|boy
1PUo3|r3kb1r/pp1bpppp/5nq1/1B1N2N1/3Q4/8/PP3PPP/R1B2RK1 b kq -|d7b5 d5c7|859|a
0IBMQ|5r1k/7p/1p2p3/p5R1/8/1P6/Pr3PPP/2R3K1 b - -|f8f2 c1c8 f2f8 c8f8|859|bA
1SlFU|2r5/1pp2pk1/p1n5/3p1Pr1/1P1PpN2/2P4K/P4P2/4RR2 w - -|f1g1 c8h8 f4h5 h8h5|859|b
1hjue|3r4/8/p5pp/1p1k4/8/2R2P1P/P5K1/8 b - -|b5b4 c3d3 d5c4 d3d8|859|iA
00MWz|8/8/2B5/4pK2/3k1pPp/5n1P/8/8 b - -|f3g1 g4g5 g1e2 g5g6|860|u
1DPue|8/3r4/R3nk2/1p2pp2/1P5p/2K1NP2/6PP/8 b - -|d7e7 e3d5 f6f7 d5e7|860|g
0A036|2bkR3/pQ3q2/5n1p/6p1/3P4/6B1/PP3PPP/6K1 b - -|f7e8 b7c7|860|a
0rL22|r4rk1/1p1n1p2/1qpbb1pp/3p1P1n/p7/P1NP3P/BPP3PN/R1BQ1R1K w - -|f5e6 h5g3|860|a
12eO5|2k1r3/ppp1P3/6p1/7p/3r4/8/P5P1/4RRK1 b - -|d4d7 f1f8 d7e7 f8e8 e7e8 e1e8|861|tA
1X7G0|6k1/5ppp/p3p3/1b1pQP2/3P4/6P1/1q2PKBP/2r5 b - -|c1c2 e5b8 c2c8 b8c8 b5e8 c8e8|861|c
12X7R|2R5/5pp1/6k1/4b3/1P1NpP1p/2B1P1PK/r4n1P/8 w - -|h3h4 e5f6|861|a
1CmzJ|5rQk/pbp3bp/1p4pN/4p3/4P3/N1P1q1PB/PP5P/R6K b - -|f8g8 h6f7|862|ae
1j7iF|8/8/8/6p1/8/5KPk/8/8 b - -|g5g4 f3f4 h3h2 f4g4|862|vwz
0adqc|8/1p6/p1p1k3/5p2/P1PPpB1p/bP2K1PP/8/8 w - -|g3g4 a3c1 e3e2 c1f4|862|ioB
09JqR|8/8/2K4k/5P2/2P3Q1/P2q4/8/4r3 b - -|d3a3 g4g6|862|a
1mfIN|4K3/5R1p/4p1pk/8/5PP1/1p3P2/2p4P/1r6 b - -|c2c1q g4g5 h6h5 f7h7|863|boC
0Stic|r3k1n1/pbpp4/1pqb2N1/4p2p/8/1Q2nP2/PP5P/RN3RK1 b q -|e3f1 b3g8 d6f8 g8f8|863|bf
1lhqi|r2b1qk1/p2r1p2/4pBpp/2p1P3/4N2Q/2P5/PP3PPP/R5K1 b - -|d8f6 e4f6 g8g7 f6d7|863|g
0Bya9|6k1/pppb2p1/2np3b/4p2Q/4Pq2/2PP1P2/PP1N2P1/1K1R4 b - -|d7e6 h5e8 g8h7 e8e6|863|g
1P4mg|5k2/p3R2p/1p1r2p1/8/2Pq4/3P3Q/P4PPP/6K1 w - -|h3h7 d4a1 e7e1 a1e1|863|b
1N0bb|5rk1/5ppp/8/3Q4/3B4/1P2P1b1/5P1q/2R3K1 w - -|g1f1 h2f2|863|a
0EV0E|8/2b2pp1/4p2p/p2pP3/1k6/1P2P2P/2K2PPB/8 b - -|f7f6 e5f6 g7f6 h2c7|864|jB
0qHbA|8/2b5/p1p1P3/Pp4B1/1P1P2pK/5k2/8/8 b - -|c7d6 e6e7 d6e7 g5e7|864|nB
1gupt|r3k2r/pp1qpp1p/3p2p1/3P4/8/2Q2P2/PP3P1P/R4RK1 b kq -|a8c8 c3h8|864|adf
0xmDH|r1bq1rk1/3nbp2/1pp4Q/p2p4/3P4/2P5/PPB2PPP/RN3RK1 b - -|e7g5 h6h7|864|a
00cl7|r5k1/ppp1p1b1/4N1Q1/3pq1Bp/7P/8/PPPN1rP1/2KR4 w - -|d2f3 e5b2|864|a
0Jwjl|B4rk1/3Q1ppp/4p3/8/p4B2/P7/1PP2qPP/1R2b2K w - -|a8f3 f2f1|864|a
19Vkw|R2Rnk2/2N2ppp/8/8/b4KP1/4PP2/P6P/3q4 b - -|d1c2 d8e8 a4e8 a8e8|865|b
1m5RK|k2r3r/ppBBp1Q1/6p1/8/3P2P1/5q2/P4P2/1RR3K1 w - -|c7g3 f3h1|865|a
11VJQ|8/r6p/3pk3/2p1p1p1/p5P1/2P3K1/1P6/7R b - -|d6d5 h1h6 e6d7 h6h7 d7c6 h7a7|866|isA
0EMRk|rnb1kbnr/5pp1/2pp3p/pp2P1Bq/2B1P2N/3P4/PPPQ2PP/RN3RK1 b kq -|h6g5 c4f7 h5f7 f1f7|866|gx
101e5|r3k2r/pp3ppp/2n2b2/qB2pP2/3pN3/8/PPPQ1PPP/R3K2R b KQkq -|a5b5 e4d6 e8e7 d6b5|866|g
0KbkP|8/r3k1b1/7p/5p2/PR6/1P4BP/5KP1/8 w - -|b4b6 g7d4 f2e2 d4b6|866|g
0WoTU|r4r1k/1b6/1b2pqBQ/1p1p4/1p6/P7/2P2PPP/R3R1K1 b - -|h8g8 h6h7|867|a
0O4Ik|1r4k1/5ppp/8/2pPr3/1bBqP3/5P1P/1RQR2PK/8 b - -|b4d2 b2b8 e5e8 b8e8|868|bdf
1Cf06|5k2/6r1/1p4Q1/1Pp2PKp/8/P7/6P1/8 w - -|g5h5 g7g6 h5g6 c5c4 g6f6 c4c3 a3a4 c3c2|868|nu
0Nr9S|6rr/p4pk1/1p1Q4/8/1P2p1b1/P6p/5PP1/2R2RK1 w - -|g2g3 h3h2 g1h1 g4f3|868|bn
1RMUy|4rrk1/pp3p2/2p2bB1/2Pp3p/3P3q/2P2P1P/P1Q2P1K/R5R1 b - -|f7g6 c2g6 f6g7 g6g7|869|by
19gaw|2r5/R1P5/8/7k/P5pp/8/6K1/8 b - -|h4h3 g2g3 h3h2 g3h2|870|vA
1SkHO|8/8/1R6/3ppk2/1p4rP/8/2BK1P2/1r6 b - -|f5f4 b6f6|870|a
06r2x|3rr1k1/pp3p2/5PB1/8/6nq/1PP3R1/2Q3PP/5RK1 w - -|g6f5 h4h2|870|a
1C60H|rnb1k2r/pp1p1ppp/5q2/2p1p3/N1BPP1n1/8/PPP1N1PP/R1BQ2KR w kq -|e2g3 f6f2|870|a
1X1dN|r5r1/pp3p1k/4pBp1/1bPp2QR/8/P7/1Pq2PPP/5RK1 b - -|g6h5 g5h5|871|a
1InOb|r1b1knr1/pp2bp2/2p2n1p/3Nq1p1/P1B1P3/1P5P/1BP2PP1/R2QR1K1 b q -|e5b2 d5c7|871|a
00mvr|7r/ppp1Nk1p/2n5/8/8/2P2pP1/P6P/R1Br1BK1 b - -|f7e7 c1g5 e7e6 a1d1|871|j
0Qd4C|6k1/6p1/5pQ1/5P1K/4qPPP/8/8/8 w - -|g4g5 e4f3|872|aC
0zwYV|r3bbkR/1p3rp1/pq2p1Q1/3pPp2/1PnN1P2/P1P2R2/1B4PP/6K1 b - -|g8h8 f3h3 h8g8 g6h7|872|b
1B4J7|r1b1rqk1/pp4p1/2p1p1Qp/3pN2n/3P4/2PB4/P1P2PPP/R3R1K1 b - -|h5f4 g6h7|872|a
1mLGd|4k3/8/2P5/3P4/3K2B1/r7/8/8 w - -|d5d6 a3a4 d4e5 a4g4|872|i
1iBFS|8/2r5/3k4/3p4/7R/2PK4/8/8 w - -|d3d4 c7c4 d4d3 c4h4|872|iA
1QA6g|rnb3k1/p1p2p2/1p1p1p1p/3Pr2N/4p3/2P1P3/P1P2PPP/2KR1B1R w - -|h5f6 g8g7 f6e4 e5e4|873|lv
1RJGX|rnbq1kBr/ppppb1pp/8/8/4P3/1Q6/PPp2PPP/RNB1K1NR b KQ -|c2b1q b3f7|873|a
1jP48|2k4r/1p1n2pp/p1p5/P7/1QPP4/1P5n/6PP/4R1qK w - -|e1g1 h3f2|874|ae
1OHev|4rkr1/pp3p2/8/2R5/3n1P2/3P1B2/PP3P1P/4R2K b - -|d4f3 e1e8 f8e8 c5c8 e8e7 c8g8|874|ip
1UUqw|6k1/pQ3pp1/7p/8/6q1/2b5/PPP2PPP/3r1RK1 w - -|b2c3 d1f1 g1f1 g4d1|874|bp
0A4cc|4r1k1/pR4B1/3p3p/6p1/8/1P1n1P2/P4P1P/6K1 w - -|g7h6 e8e1 g1g2 d3f4 g2g3 e1g1|874|c
0GSla|r1r3k1/1p2Rp1p/p4qp1/8/1Q1pR3/1P1P3P/1PP2PP1/6K1 b - -|c8c2 e7e8 a8e8 e4e8 g8g7 b4f8|874|cy
0vHMM|8/R4Rp1/P1K4k/8/r4P2/2r5/8/8 w - -|c6b7 a4b4 b7a8 c3c8|874|bA
1SHJP|r1b2rk1/p3ppbp/6pB/3p4/8/2N5/1PPQBPPP/q1KR3R w - -|c3b1 a1b2|874|a
1KwDL|6k1/1p4pp/p1p3r1/3p3Q/1P2q3/P5P1/7P/5RK1 b - -|g6e6 h5f7 g8h8 f7f8|874|b
0sa3d|3r2k1/p2r1p1p/2n2p2/1p6/1P4b1/P2p1NPP/3RPPB1/3R2K1 w - -|h3g4 d3e2 d2e2 d7d1|874|jny
1EHR8|1r5k/5pp1/1n1Np2p/2Q1P3/1R6/8/q4PPP/1R4K1 w - -|b4b6 a2b1 b6b1 b8b1 c5c1 b1c1|875|cdt
1hD5R|8/6p1/1BP1k2p/8/2p2bP1/7P/5P2/6K1 w - -|g1f1 c4c3 b6d4 c3c2|875|nB
1m9L1|5rk1/R4pbp/4p1p1/4N3/2PN1Pn1/3P2P1/5K1P/8 w - -|e5g4 g7d4 f2e2 d4a7|875|fg
1I7Rc|5rk1/p4pp1/8/4pN2/2p1P3/2qr3P/P3Q1P1/5R1K b - -|d3d2 f5e7 g8h7 e2h5|875|b
1QHe3|5r1k/p2Q3p/3p1p1q/3P4/2p1P3/6R1/P6P/7K b - -|h6h4 d7g7|875|a
1Tecz|1r3r2/p1p1k3/3p1ppp/8/3bP3/1B1P3R/P1P4P/2K2R2 w - -|h3h6 d4e3 c1d1 e3h6|875|g
0QwYR|r7/6k1/1R6/2p1p1p1/8/R1PP1bPK/2P5/2B2r2 w - -|a3a8 f1h1|876|a
1iyg2|4r1k1/p6p/4q1p1/Qp2p3/3n1p2/1P3P1P/P5P1/1BR3K1 w - -|a5a7 d4e2 g1h2 e2c1|876|g
0RhvY|rR3k1r/p1pQ1pq1/4pN2/4b3/7p/7P/P4PP1/1R4K1 b - -|a8b8 b1b8|877|a
0KbTR|5R2/2p5/8/4K1n1/8/3p2k1/8/8 w - -|f8d8 g5f7 e5e4 f7d8|877|g
07y6y|r1bq1rk1/1p2bpp1/2p1p2p/p2n4/P2PN3/3QPN2/1PB2PPP/3R1RK1 b - -|d5b4 e4f6 g7f6 d3h7|878|bmqy
0AFSG|2kr3r/ppp2ppp/2np4/3Nqb2/8/1P2PP2/P1PQBP1P/2KR3R w - -|e3e4 e5a1|878|a
1f28y|r3kb1r/p1P2ppp/1n2pn2/1B6/Q2Pq3/4B3/PP3PPP/R3K2R b KQkq -|e8e7 a4b4|878|a
1Luyr|r1bqk2r/pp2pp1p/2np1bp1/8/3PP3/4BN1P/PP3PP1/R2QKB1R w KQkq -|f1b5 d8a5 e1f1 a5b5|878|g
1YY72|rn2kb1r/1b1qppp1/p6p/3NB3/Q1p1P3/5P2/PP4PP/2KR3R b kq -|d7a4 d5c7|878|a
0XjQk|3k4/q5pp/P7/2p5/4Q3/6PP/5P1K/8 w - -|e4b7 a7b7 a6b7 d8c7 b7b8r c7b8|879|C
0qMVh|rn1q1bnr/pp2pkpp/2p3b1/8/6PP/2N2N2/PPPP1P2/R1BQK2R b KQ -|h7h6 f3e5 f7e8 e5g6|879|o
0Mykg|r2r1k2/1b3pp1/p3p2p/1pq1P3/7Q/P1N5/1Pn3PP/R2R1B1K b - -|c2a1 d1d8 a8d8 h4d8|879|b
1D45R|2kr1b1r/ppp2ppp/8/4p1Bq/3n2n1/2NP1N2/PPP1BPP1/R2Q1RK1 w - -|f3d4 h5h2|879|a
1Oo9f|3r2k1/1Q3p1p/5bp1/2p1p3/1p2P3/1B5P/PPP2PP1/2K5 w - -|b7c7 f6g5 f2f4 g5f4 c1b1 d8d1|880|cd
1AYva|7r/6K1/7P/8/6p1/2pk2P1/8/5R2 b - -|h8d8 f1d1 d3e2 d1d8|881|iA
0HbK1|4Qq2/1p4pk/1p5p/3P4/1P2r3/P5Pb/7P/4R1K1 w - -|e8f8 e4e1 g1f2 e1f1 f2e3 f1f8|881|fi
0Q906|5k2/pp3ppQ/3p1b1B/3Pr1N1/2r1p3/8/qP4PP/1R3R1K w - -|f1f6 a2b1 f6f1 b1f1|881|bfy
0HWsD|8/p3Qpqk/1p4p1/2r5/7P/P7/1PP5/1K3R2 b - -|c5d5 f1f7 d5d1 b1a2 g7f7 e7f7|881|h
0sUAo|7k/6p1/2P2pQ1/2b1pP1p/2q4P/1p6/3p2B1/3R3K w - -|c6c7 c4h4 g2h3 h4h3|881|b
0VCaC|rnb2rk1/p1q2pp1/2pbp3/1p4NQ/3P4/8/PPP2PPP/R1B1R1K1 b - -|f7f6 h5h7|881|a
1E0Bz|r1bqr1k1/pp1nbpp1/2p1p2p/4N3/2PP4/3BB3/PP3PPP/R2Q1RK1 w - -|d1g4 d7e5 d4e5 d8d3|882|jk
1CWhp|8/6rp/1k6/1p2p3/1B1b1p2/5P2/R5PP/5K2 b - -|g7c7 b4a5 b6b7 a5c7|882|i
04zUx|r1bq1rk1/ppp2p2/2np4/3np1B1/2B1P3/P2P4/1PP2bPP/R2Q1K1R w - -|g5d8 d5e3 f1f2 e3d1|883|g
0z14Q|r4rk1/ppp2p2/1bn3bQ/3Np3/2P5/3q1N1P/PP3PP1/R4RK1 b - -|a8e8 d5f6|883|a
0NNET|r2q2kR/2p1bp2/p7/1pnn1N2/4pQ2/6P1/PPPN1P2/2K5 b - -|g8h8 f4h6 h8g8 h6g7|883|by
1aFPr|8/8/8/8/6p1/8/5KPk/8 b - -|g4g3 f2f3 h2h1 f3g3|884|vwz
0jYpY|8/8/8/8/Kpk5/8/1P6/8 w - -|b2b3 c4c3 a4b5 c3b3|884|vwz
1Agev|r3kbnr/pp3ppp/2n5/3q4/3B4/5B2/PP3PPP/RN1QK2R b KQkq -|d5d4 f3c6 b7c6 d1d4|884|r
0yKn0|4rrk1/p7/1p2p1q1/2p2p2/2P3p1/1PPP1R2/3Q2PP/4R1K1 w - -|f3g3 f5f4 g3e3 f4e3|884|l
0WftB|5R2/5P2/3p3p/2p5/1p2k2P/5r2/1K6/8 b - -|c5c4 f8e8 e4d3 f7f8q f3f8 e8f8|884|nqA
1mEum|8/8/R7/pr3pkp/8/6P1/5PK1/8 b - -|b5c5 f2f4 g5g4 a6g6|884|bA
07Sg1|1R3nk1/5ppp/2N5/8/2P1P3/r1N2P1b/5r2/3B3K b - -|a3c3 c6e7 g8h8 b8f8|884|bdo
0hD9p|2r2kr1/pp1bb1pp/3N4/2nB4/5B2/8/PP3PPP/R3R1K1 b - -|e7d6 f4d6|884|a
1eV8S|r6r/ppQnkppp/8/2bp4/2B1n3/8/PPPP2PP/RNB2RqK w - -|f1g1 e4f2|885|ae
088lU|8/5p1k/6p1/3Q3p/8/Pr5q/5rP1/6RK w - -|g2h3 b3h3|885|aC
0xNaW|r1b1kbnr/pppp1ppp/2n5/4p1q1/P1B1P3/5Q2/1PPP1PPP/RNB1K1NR b KQkq -|c6d4 f3f7 e8d8 f7f8|886|box
0rt6a|r3k2r/ppp1nppp/8/2q1n3/6b1/1P3N2/P1PNBPPP/R2Q1RK1 b kq -|e8c8 f3e5 c5e5 e2g4|886|jk
1j1GN|3r4/7p/8/5P2/2k2K2/2p4P/P1Q4P/8 w - -|c2e4 d8d4 f4f3 d4e4 f3e4 c3c2|886|hnvC
0xpNb|r1bq1rk1/p2n2bp/3p2p1/2pPpp2/PpP1Pn2/1P4N1/1B1N1PPP/1R1QKB1R w K -|g3e2 f4d3|887|ae
0T4nK|8/8/1p1p1pk1/1P1P2Pp/5K1P/5P2/8/8 b - -|f6g5 h4g5 h5h4 f4g4 h4h3 g4h3|887|wz
0fTRg|r4rk1/pbp1bppp/1p2pn2/3q3P/2PPN3/1P4B1/1P1N1PP1/R2QR1K1 b - -|d5h5 e4f6 e7f6 d1h5|887|ry
1120T|8/8/1p3kp1/1P1N4/2P3K1/p3bP2/8/8 b - -|f6g7 d5e3 a3a2 e3c2 a2a1q c2a1|887|fu
1Nmj5|4br1k/1p4pp/2pqB3/5P2/7R/8/5QKP/8 b - -|c6c5 h4h7 h8h7 f2h4 e8h5 h4h5|887|cmp
0FoVg|2rq1rk1/pp3pp1/2b1p2p/8/3b4/3BB3/PP3PPP/RQ1R2K1 b - -|d4e3 d3h7 g8h8 d1d8|887|j
0Eqo8|8/8/8/4k3/5R2/6K1/8/r7 w - -|g3g4 a1g1 g4f3 g1f1 f3e3 f1f4|887|A
0QZgl|4r3/6p1/p4kp1/1p2r3/2p5/2P1R2P/PP4P1/5RK1 b - -|f6e6 e3e5 e6e5 f1e1 e5f6 e1e8|888|ipyA
0Rqcb|8/8/1pkb4/2p5/Q7/5P2/P3KP2/q7 b - -|c6d5 a4e4|888|a
02wKw|6R1/ppp3P1/3k4/2qp4/8/1P6/PK6/8 b - -|d6e6 g8e8 e6d7 g7g8q|889|nqC
1EZTE|8/p1p4p/6pk/3pN2q/8/2Q1PrKb/PP3P2/R6R w - -|e5f3 h5g4 g3h2 g4g2|889|b
01NVd|8/1K3Npk/5n2/R6p/7r/p7/8/8 b - -|h4h3 f7g5 h7g6 g5h3|889|g
1iJWR|8/5k2/8/r2RKP2/5P2/8/8/8 b - -|a5d5 e5d5 f7f6 d5e4|890|vw
0BAk9|2r5/5pk1/4pqp1/p2p3R/3P1PQ1/1PP4R/1r4P1/6K1 b - -|b2b3 h5h7 g7f8 h7h8 f8e7 h8c8|890|i
05Jvu|3qk1nr/1b1p1pp1/p2Pp3/1p1P3p/5B2/2rB1QP1/PP3P1P/R3R1K1 w k -|d5e6 b7f3 e6d7 e8d7|890|f
19FPb|6k1/p4pp1/1qP4p/4Q3/8/P6P/3r1PP1/2R3K1 w - -|c6c7 b6f2 g1h2 f2g2|890|b
0DZlM|8/4Q1pk/6r1/4R3/4Pp2/5P2/PP2n1Pq/5R1K w - -|h1h2 g6h6 e5h5 h6h5 e7h4 h5h4|891|c
0PQVC|3q2k1/3P1pp1/p6p/4p3/P2bN3/6QP/5PP1/6K1 b - -|d8d7 e4f6 g8f8 f6d7|891|h
0rbCz|6k1/4qp1p/6pP/8/8/5QP1/5PK1/8 b - -|e7e6 f3a8 e6c8 a8c8|892|bC
1IUqm|8/8/k1Kp4/3Pp1p1/1b1pPp1p/3P1P1P/5BP1/8 w - -|f2d4 e5d4 e4e5 d6e5|892|fB
0Q033|Q2R4/2p1rpk1/2p2n2/2q5/2P1p1Bp/P3P3/1P3PP1/6K1 b - -|f6g4 d8g8 g7f6 g8g4|892|i
0lXkV|r4r1k/1bp1q1pp/1p3p2/p3p2R/P3P3/1B1P4/1PP1Q1PP/5RK1 b - -|b7c8 h5h7 h8h7 e2h5|892|bmpy
0b67R|4R3/p1p3kp/6p1/3p2q1/3b4/5PKP/P3Q3/8 w - -|g3h2 g5g1|892|a
10s9o|8/8/1R5p/5ppk/8/5K1P/4rPP1/8 b - -|e2c2 g2g4 f5g4 h3g4 h5h4 b6h6|892|cA
1iXDw|3k4/8/2P1p1p1/3pK1P1/5P2/8/8/8 w - -|e5f6 d5d4 f6g6 d4d3 g6f7 d3d2|893|nuz
0ogbv|8/8/5p2/5kp1/8/4R1PK/3r3P/8 w - -|e3b3 g5g4 h3h4 d2h2|893|boA
0dBoK|8/3kr3/5KP1/5P2/8/8/8/8 b - -|d7e8 g6g7 e7f7 f6g6 e8e7 g7g8q|893|nA
0ewY7|r1b4q/3n1k1p/p1p3pB/2pp2N1/8/3P4/2P2PPP/4Q1K1 b - -|f7f6 e1e6|893|a
0pGnW|5rk1/1Q3pp1/4p2p/p3P3/2q5/5R2/P5PP/5R1K w - -|f3f7 c4f1 f7f1 f8f1|894|bdt
0UZsA|6kb/5p1p/1qp1p1pP/5P2/1p1rN1P1/4Q3/1P2K3/7R b - -|e6f5 e4f6 h8f6 e3e8|894|bmq
0JKXu|1r1qk1nr/2p1B3/pp1pP3/3n3p/3P4/1N3QP1/PPP2P1P/R3K3 b Qk -|d5e7 f3f7|894|a
0ZtO2|rn5k/pp3prN/1q2b2Q/3p4/3P4/1BP5/P1P2PPP/R4RK1 b - -|g7h7 h6f8|894|a
0990l|6k1/2R5/p2r1pKp/1pp2P2/6P1/1P5P/r7/8 b - -|a2h2 c7c8 d6d8 c8d8|894|bA
1GQtz|8/ppq1rpkp/6p1/n7/3R4/1NP4P/1PQ2PP1/6K1 w - -|b3a5 e7e1|894|a
0syPZ|2R3k1/5pp1/1p1q2p1/3p4/rP1Q4/4P2P/5PP1/6K1 b - -|g8h7 d4h4|894|a
19Epc|4r1k1/1p3pp1/pq5p/3N3P/1P3bP1/PRQ2P2/4r1K1/4R3 w - -|e1e2 e8e2 g2f1 b6f2|894|b
0cbT2|8/5p2/6kp/5R2/2P2K2/5P1P/2r5/8 w - -|c4c5 c2c4 f4e5 c4c5|895|sA
0T1lv|8/2p1k2n/7P/5K2/8/pB6/8/8 b - -|e7f8 f5g6 f8e7 g6h7 a3a2 b3a2|895|l
0i2r4|8/p4pk1/1q2p3/4PPB1/4Q1P1/P5r1/1P5K/R5b1 w - -|a1g1 b6g1|895|a
1SCZV|3r1r1k/p3qBp1/1p6/2n5/2QR4/P1n1P2P/5PP1/3R2K1 b - -|c3d1 d4h4 e7h4 c4h4|895|b
1awYP|8/7p/7k/4ppp1/8/1P2Q1PK/r6P/8 w - -|e3e5 g5g4 h3h4 a2h2|896|boC
01OgB|r3r1k1/1ppQ1pp1/1p5p/1P6/3P4/2P5/3B1PPP/5qK1 w - -|g1f1 a8a1 d2c1 a1c1|896|b
12a8L|rn2rk2/ppp2p1p/5N2/5b2/1bPP4/4BP2/qP2Q1PP/2KR1B1R w - -|f6e8 a2a1|896|a
0QLnW|r2r2k1/ppR3p1/4pp1p/q3P2Q/8/6PP/P4P2/2R3K1 b - -|a5e5 h5f7 g8h8 f7g7|896|b
0Llps|8/8/5k2/1R3pp1/8/4PKP1/7r/8 w - -|b5c5 g5g4 f3f4 h2f2|896|bA
0J4KQ|8/2n5/2K5/1p3k2/1P6/8/8/8 b - -|f5e5 c6c7 e5d5 c7b6 d5c4 b6a5|897|fw
0H6Dd|8/8/4k1p1/7p/1rRKP2P/6P1/8/8 b - -|b4c4 d4c4 e6e5 c4d3|897|v
0FAEh|8/1p2r2p/pk1R4/2p3P1/4p3/4Q3/Pq3PK1/8 b - -|b6c7 e3c5 c7b8 d6d8|897|b
15cRz|8/5Q1p/2p5/3p1Nk1/3P3P/6P1/5PK1/q1r5 b - -|g5g4 f2f3|898|a
191QW|2r5/p2k4/4b2p/4p1b1/1r2P3/1PPP1P2/PK5R/RN6 w - -|c3b4 g5c1|898|a
0v1M9|1r2k2r/p2q1pp1/2pp1b1p/4p3/1PN1Pn2/PBPP1N2/5P1K/R2Q1R2 w k -|f1h1 d7h3 h2g1 h3g2|898|b
0GDxs|1r4k1/1p4pp/p4bn1/3R4/8/2P5/qP2QPPP/3R2K1 b - -|g6f4 d5d8 b8d8 d1d8 f6d8 e2e8|899|cm
088zv|2r3k1/1pp3b1/p5p1/2Pq1p1p/5P2/P3P2P/6P1/2Q2B1K b - -|c8e8 f1c4 d5c4 c1c4|899|h
0nMm3|3r2nr/1pp2ppp/k2b4/3P4/8/3RB2Q/PqP2PPP/RN4K1 w - -|e3d4 b2c1 d3d1 c1d1|899|b
19cee|r1b1k2r/pp2nppp/8/4P3/3p4/3BKNqP/P1P5/RN1Q3R w kq -|e3e2 g3g2 e2e1 g2h1|900|s
15cjE|r2q1rk1/pbpn1ppp/1p6/4N3/8/3B4/P2BQPPP/R3K2R w KQ -|e1g1 d7e5 e2e5 d8d3|900|jk
1aXHQ|r4rk1/pppb2pp/2n1p1p1/4Pq2/2P5/5NP1/PP3PKP/RN1Q1R2 b - -|c6e5 f3e5 f5e5 d1d7|900|k
07Dxf|8/2p5/p2k1n2/1pp5/5P2/P4K2/1PPN4/8 b - -|c5c4 d2e4 f6e4 f3e4|900|B
0nAYb|1r1q2r1/3Bkp2/p2bpp2/2p4N/Q1p2P1p/4P3/P2P1P1P/R4R1K b - -|d8d7 a4d7 e7d7 h5f6 d7c6 f6g8|900|gp
1XXA9|6r1/1P6/K7/7k/8/8/6p1/6R1 b - -|g8g6 a6a7 g6g3 b7b8q|900|nvA
1dzp4|5qk1/1p4r1/p6Q/2PP4/1P2P3/P6P/6B1/6K1 w - -|e4e5 g7g2 g1g2 f8h6|900|j
1kHJ8|6k1/3q1ppp/p7/1pp3P1/3p4/3PBQPP/PPP5/6K1 b - -|d4e3 f3a8 d7c8 a8c8|901|bdC
1Zukh|2r5/pkr2p2/1p2p1p1/3pP1Np/2bq1P2/R1P4Q/PP6/1K6 w - -|c3d4 c4d3 a3d3 c7c1|902|bmq
1ZIou|r1b1r1Qk/pp1n2pp/2n4N/2q5/5p2/2P5/PP2B1PP/R1B2R1K b - -|e8g8 h6f7|903|ae
15Wt4|8/8/6pp/1p1k2p1/1P6/3K1PPP/8/8 w - -|f3f4 g5f4 g3f4 g6g5 f4g5 h6g5|903|wz
00M92|3q1r1k/p3r1pp/1p1b1p2/2p1n3/3pR2N/1QPP2P1/PP1B1P1P/R5K1 b - -|e5d3 h4g6 h7g6 e4h4|903|bmqy
0DWW4|8/1p6/2r2p2/7R/3k3P/6K1/6P1/8 b - -|c6c5 h5c5 d4c5 h4h5|903|vA
1AiAY|3k4/8/5R2/3B3p/8/4bKP1/p4P1P/r7 w - -|f3e3 a1e1 e3f4 a2a1q|904|nq
0k0GC|r1bq3k/pp2brnR/2pp2p1/n2P4/1P3PP1/2PQ4/P1B4P/RNB3K1 b - -|h8h7 d3g6 h7g8 g6h7 g8f8 h7h8|904|cg
1PbBU|r5rk/q2n1ppp/3Np3/6P1/1p3P2/p3PQ1P/1b6/1R1R2K1 b - -|a3a2 d6f7|906|aey
1lR5A|r7/pR6/3kp3/3p3n/3P2p1/3Bb3/PP4PP/5R1K w - -|b7b4 h5g3 h2g3 a8h8 d3h7 h8h7|906|cm
0r075|3R4/5p1k/R6b/4P1pp/5P2/6PK/2r4P/8 w - -|d8d6 g5g4 h3h4 c2h2|906|bo
1WPqw|5k2/2PR4/8/3P1p2/6pp/2r5/6K1/8 b - -|c3c2 g2f1 c2c1 f1e2|906|vA
0cCdP|r1b1kb1r/1p3ppp/p7/q2pn3/8/4P1N1/PP1N1PPP/R2QKB1R w KQkq -|g3e2 e5d3|907|ae
1WWcJ|3r2r1/5p1k/8/3R4/3Qp1q1/2P3Pp/1P3P1P/3R2K1 w - -|d4f6 g4d1 d5d1 d8d1|907|bt
0wcX2|2r3k1/5pp1/2r4p/p5q1/Q2P4/1P1p4/P1R2PPP/2R3K1 w - -|c2c6 g5c1 c6c1 c8c1|908|bdt
1iF3C|6R1/ppp2p1p/4q3/5pPk/1P6/5PPK/P7/8 b - -|f5f4 g3g4 e6g4 f3g4|908|bC
1Bee7|8/3k4/5p2/1pP1p1p1/4P1Pp/2K2P1P/8/8 w - -|c3b4 d7c6 b4c3 c6c5|909|wz
0nOUP|8/8/1p1p2p1/7p/2P3pP/1P1qk1P1/8/4Q1K1 b - -|e3f3 e1f2 f3e4 f2f4|909|bC
0ojAF|8/5k2/pr6/R7/6K1/6P1/8/8 w - -|g4h5 b6b5 a5b5 a6b5 h5g4 b5b4 g4f3 b4b3|909|uA
0pQ6B|7r/2p2bpk/7p/p1QP4/1p6/1P2KP2/PB3P1q/R7 w - -|c5c2 f7g6 c2g6 h7g6|909|v
0IMUT|2r3k1/p2R2p1/1p5p/2pN1p2/4b3/1PP1P2P/1P4P1/6K1 b - -|a7a5 d5e7 g8f7 e7c8|909|gj
0V7da|r2qkb2/1ppbnpp1/p2p2nQ/3Np3/B3P3/2PP1N1P/PP3PP1/R3K2R b KQq -|g7h6 d5f6|910|ae
1lbZr|4r1k1/pp2rp1p/3p2p1/q1pP4/2P2b2/1P1Q1B1P/P3RPP1/4R2K w - -|e2e7 a5e1 e7e1 e8e1 d3f1 e1f1|910|cty
0w6og|r3kbnr/2p2ppp/2n1p1b1/1B6/3Pq3/P4Q2/1PP3PP/R1B2KNR b kq -|a8b8 b5c6 e4c6 f3c6|910|gt
1cSCT|rnb1k2r/pp3pp1/1q2pn1p/2bp4/4P2B/2N2N2/PPP2PPP/R2QKB1R w KQkq -|h4f6 c5f2 e1d2 b6e3|910|bx
0yYSm|r1b1kbnr/pp1pqppp/2p5/4P1B1/2Bp4/3P1Q2/PPP2PPP/RN2K2R b KQkq -|e7g5 f3f7 e8d8 f7f8|910|ox
0OIqm|6k1/4Rpp1/p3p1b1/1p1pP1QB/3q4/P6P/1r3PP1/6K1 b - -|g6h5 e7e8 g8h7 g5h5|910|br
0LvnR|7r/P7/8/8/6p1/R4pk1/8/5K2 w - -|a7a8q h8h1|910|aC
06scF|2r3k1/1p4pp/p3p3/8/3p1nP1/8/PPr4P/1K1RQ3 w - -|d1d4 c2c1 e1c1 c8c1 b1c1 f4e2 c1d2 e2d4|910|gp
0kSqr|3R4/Pp3kpp/4p3/8/8/4Br2/Pq3P1P/5K1R b - -|b2b1 f1g2 b1g6 g2f3|910|v
1OiGi|6rr/ppkn4/4qp2/2p1n3/3pP1Bp/3P3P/PPP2PP1/R4RKN w - -|g4e6 e5f3|910|ah
1Mnv7|8/4k3/7P/4K2R/4P3/8/8/r7 w - -|h6h7 a1a5 e5f4 a5h5 h7h8r h5h8|911|iA
0thqN|8/3R3p/6pk/8/5PP1/2q4P/1p5K/8 b - -|b2b1q g4g5 h6h5 d7h7|911|bo
1T2jF|r1bqk1nr/1pp2ppp/3p4/p3n3/1bP1P3/2N5/PP2NPPP/R1BQKB1R w KQkq -|c1d2 e5d3|912|ae
1PPGB|8/R6p/6pk/8/5KPP/p7/r7/8 b - -|a2a1 g4g5 h6h5 a7h7|912|boA
111Yn|8/2K5/5p2/4k3/1P2P3/3B4/3n4/8 b - -|d2e4 d3e4 e5e4 b4b5|912|v
06uYP|5rk1/6p1/nq2pb1p/3p4/1P1P4/P5P1/4PnBP/1N1QR1K1 w - -|g1f2 f6d4|912|aj
1NJGg|5rk1/pn4p1/1p1pQ1Np/2pPp3/2P5/2P1R1P1/2q2r1P/5RK1 b - -|g8h7 g6f8 f2f8 f1f8|913|t
0PirS|8/8/5p2/1p2k1p1/1Pp3Pp/2P1KP1P/8/8 w - -|e3f2 e5f4 f2e2 f4g3|913|wz
0OCKV|8/5Q2/3p4/4q1p1/5k2/2P5/5KP1/8 b - -|f4e4 f7f3|913|aC
0N1CH|8/5p1p/2p5/K1k2p2/P7/5P2/7P/8 b - -|c5c4 a5b6 c6c5 a4a5 c4d4 a5a6|913|uz
0JklQ|2k4r/Bp3ppp/3Rp3/n7/5P1K/1P6/P1P5/8 b - -|h8d8 d6d8 c8d8 a7b6 d8c8 b6a5|913|gp
0MXGX|5R2/4K3/4P1k1/8/p7/Pr3p2/1P6/8 w - -|e7e8 b3b8 e8d7 b8f8|913|ioA
0zut3|8/5k2/5p2/5P2/7K/8/8/8 b - -|f7e7 h4h5 e7f7 h5h6|913|vz
06oy2|1nkr2n1/1pp4p/3PB1b1/8/8/7p/P1P2QPP/qN4KR b - -|d8d7 f2f8 g6e8 f8e8|913|bgh
0l39b|rn1qk2r/pp2bpQb/2p1p3/3nN3/3P4/6N1/PP3PPP/2KR1B1R b kq -|e7f6 g7f7|914|ax
0aQg5|6k1/6p1/R6p/5p2/3P1B2/P1n2P1P/r4KP1/8 w - -|f2g3 c3e2 g3h2 e2f4|914|o
0nrbL|8/8/8/7p/7k/4KP2/8/8 w - -|e3e4 h4g3 f3f4 h5h4 f4f5 h4h3 f5f6 h3h2 f6f7 h2h1q|915|nuz
17zFi|1R6/1P1r1kpp/5p2/7b/2n1P3/5P2/1P4PP/6K1 b - -|c4b2 b8f8 f7f8 b7b8q|915|np
1aTus|2R5/2P2ppk/8/B7/p3r2p/6bP/6P1/5K2 b - -|a4a3 c8h8 h7h8 c7c8q|915|np
0pFN3|8/3R3p/6pk/8/6PP/r2BKP2/8/6r1 b - -|g1h1 g4g5 h6h5 d7h7|915|bo
05gLk|8/8/4kn1N/1K1p4/3P2p1/5pP1/5P2/8 w - -|b5c5 f6e4 c5c6 e4f2|916|B
07VlN|r3r1Qk/1bp3pp/pbq2N2/np2p1N1/8/1BPP3P/PP3PP1/R1B1R1K1 b - -|e8g8 g5f7|917|ae
0zsbt|rn1qkbnr/pp3ppp/8/3Qp3/2B1P3/8/PP3PPP/R1B1K1NR b KQkq -|b8c6 d5f7|917|ax
0QhCG|r4rk1/ppqbbpp1/4pn1p/4n1N1/1PB1N2P/P3B3/5PP1/RQ2K2R b KQ -|c7c4 e4f6 g7f6 b1h7|917|bqy
0t5c3|8/8/8/p5R1/P3k3/2P3K1/r7/8 b - -|a2a4 g5g4 e4d3 g4a4|917|iA
0mUvp|8/p4kpp/1p6/3p1p2/2q4P/P4PP1/3Qb3/3R3K w - -|d2d5 c4d5 d1d5 e2f3 h1h2 f3d5|917|ghpy
1c2v3|8/4k3/5Rp1/4p1p1/Kp1pP1P1/1B1n1P1P/3b4/8 w - -|f6g6 d3c5 a4b5 c5b3|918|o
0JyrL|8/1p3rk1/p5p1/3Q3p/2P1p3/1P2PqP1/P2R1P1P/4K3 w - -|d2d1 f3f2|920|ax
0Ul9h|r2qkb1r/1ppnnbpp/3N1p2/1Q1Pp3/4N1P1/2P1B2P/PP3P2/R4RK1 b kq -|c7d6 e4d6|921|ae
0T9Zp|4r1k1/p4p1p/1p2qRpQ/2p1r3/8/8/P5PP/4R2K w - -|f6e6 e5e1 e6e1 e8e1|921|bdtC
0Rx6L|4R3/3R4/p1k5/8/1p4p1/1P4b1/4K3/r7 w - -|d7d4 a1e1 e2d3 e1e8|921|i
0KNZa|6k1/1Q4p1/6qp/P6n/1P6/5P2/1P4PP/6RK w - -|a5a6 h5g3 h2g3 g6h5|922|bmq
16iWU|6k1/Q3n1p1/2P1Nr2/3p3p/4p3/8/P2q1PPP/1R4K1 w - -|a7e7 d2f2 g1h1 f2f1 b1f1 f6f1|922|cdm
0zxvI|r3r1k1/pp4p1/2p3Pp/3p1R2/3P4/3Q4/PPP3q1/1K3R2 b - -|e8f8 f5f8 a8f8 f1f8 g8f8 d3f5|922|p
17NEQ|1rr2k2/p4ppp/4p3/8/3R3Q/1P6/q1P2PPP/3R2K1 b - -|h7h6 d4d8 c8d8 d1d8 b8d8 h4d8|922|c
1JhIU|5rk1/pp1Q1ppp/2p3n1/1q1p2P1/8/2P2R2/PP4PP/5R1K w - -|f3f7 b5f1 f7f1 f8f1|923|bdt
1duNj|2r3k1/1pr2ppp/p3p3/3p4/Pn1P1P2/2B1Q1Pq/1P5P/2R2RK1 b - -|h3f5 c3b4 c7c1 f1c1 c8c1 e3c1|923|f
13eyg|r1br2k1/p4p2/1p2p3/7p/4n3/PB3N2/1PP3PP/2R1K2R w K -|c1d1 d8d1 e1d1 e4f2 d1e2 f2h1|923|gpy
0AfZp|8/8/4p3/1p1pP1p1/k2P1p2/PpK2PpP/1P4P1/8 w - -|c3d3 b5b4 a3b4 a4b4|924|wz
16MBd|8/6q1/3pk1p1/p1p1p1Pp/PpP1P2P/1P1P1Q2/6K1/8 b - -|g7d7 f3f6|924|aC
0xhzm|rnbq1rk1/ppppppbp/6p1/4P3/1PP2n2/P7/1B1P1PPP/RN1QKBNR w KQ -|g1e2 f4d3|925|ae
1Wmv1|r2qk2r/1p1bbppp/3p1n2/p3p1BN/2BpP3/3P1Q2/PPP2PPP/R4RK1 b kq -|f6h5 f3f7|925|ax
060S6|r1b2rk1/pp1qnppp/2pb4/4p1N1/4N3/4P3/PPQP1PPP/R1B1K2R b KQ -|h7h6 e4f6 g7f6 c2h7|925|bmqy
1V0US|r1q2rk1/p3Rppp/Q3p3/4N3/2Bpb3/P1n1P3/5PPP/2R3K1 w - -|e3d4 c3e2 c4e2 c8c1|925|j
1GZdj|3qk2r/2pb1ppp/2np4/rB1Qp3/Pp1N4/2P1P2P/2P3P1/R4RK1 b k -|c6d4 d5f7|926|ax
05mhB|6k1/2B1bp2/4pn1p/p1p3p1/P1P5/1P3RNP/5PPK/3r4 b - -|e7d8 c7d8 d1d8 f3f6|926|k
1WDES|r5r1/p4kB1/2pp3p/1p2pB2/4P3/3P2R1/PP4PP/7K w - -|g7h6 g8g3 h2g3 a8h8 h1g1 h8h6|926|hq
1YQok|r1b2rk1/p2qnppp/1p2p3/4P3/8/3B4/PB1Q1PPP/1RR3K1 b - -|c8b7 d3h7 g8h7 d2d7|926|jy
0XfzF|4k3/3R2pN/2p1p2p/2N1P3/2Pn1p2/3P3P/5rPK/8 w - -|d7g7 d4f3 h2h1 f2f1|926|bh
1lT2d|1r3k2/5p2/4b1pQ/3pPp2/3q1P2/5RN1/1p4PK/8 b - -|f8e8 h6h8 e8e7 h8b8 b2b1q b8b1|927|i
0ubhY|r1b1kbnr/pppp3p/2n2qp1/6B1/2BpP3/5Q2/PPP2PPP/RN2K2R b KQkq -|f6g5 f3f7 e8d8 f7f8|928|bo
13yvo|4rrk1/ppp1npb1/6n1/6N1/3PNRq1/2PQ4/PP4P1/R1B3K1 b - -|g6f4 e4f6 g7f6 d3h7|929|bmqy
056Mv|r4rk1/pp2ppbp/1qnp2p1/8/2P1P1n1/1PB2N2/P1B2PPP/R2QK2R w KQ -|c3g7 b6f2|930|ax
1ixwm|8/1p6/1P4kp/6p1/4K1P1/4P3/8/8 w - -|e4e5 h6h5 g4h5 g6h5 e5d6 g5g4 d6c7 g4g3 c7b7 g3g2 b7a6 g2g1q|930|nuz
1VZcm|rn2kb1r/p3qp1p/2p3p1/4n3/B3Q3/P3B3/1P3PPP/RN2K2R w KQkq -|e3d4 e5d3 e1f1 e7e4|930|hj
06fev|7k/ppp3p1/5pQp/8/8/1P6/PB1q1PPP/4rRK1 w - -|b2f6 e1f1 g1f1 d2d1|931|bp
0NFsc|2R5/3N2pk/p3r2p/8/2p5/7P/r4PP1/6K1 b - -|a2c2 d7f8 h7g8 f8e6|931|gj
1mD6C|8/8/p2k1p2/6pp/1P1KPP2/7P/8/8 w - -|f4g5 f6g5 e4e5 d6e6|932|wz
1AME7|7r/pp2n3/8/2pp1n2/1Nk5/2P4P/PP4P1/R1B2K2 w - -|b2b3 c4c3 b4d5 e7d5|932|l
01LlS|4rrk1/ppp1qppp/8/6N1/4N1P1/b2Q3P/P4P2/1R4K1 b - -|h7h6 e4f6 g7f6 d3h7|932|bmqy
11aSj|2k5/1p6/PPp5/4p3/4P3/7K/3b4/8 b - -|d2a5 a6a7 a5b6 a7a8q|932|nB
1T8OZ|6k1/p1p2ppp/2N5/7q/Q1Prb3/P6P/5PP1/4R1K1 b - -|e4c6 e1e8 c6e8 a4e8|933|bmt
0ohPn|4rr1k/6pp/8/8/4R1Q1/5P2/3q2PP/2R4K w - -|c1e1 d2e1 e4e1 e8e1|933|bdt
09Lzt|8/8/1p5p/1K4p1/8/2P3kP/P7/8 w - -|b5b6 g3h3 b6b5 g5g4 c3c4 g4g3 c4c5 g3g2|933|nuz
0VnFN|3R1bk1/5r2/2p1b3/6K1/8/R7/2P4P/8 b - -|f7g7 g5f6 g7f7 f6e6|933|hv
1FBn2|rnb2rk1/pp3pbp/1qpp2p1/3Pp3/2P1P1n1/1N4N1/PP3PPP/R1BQKB1R w KQ -|h2h3 b6f2|934|ax
1eetn|5k2/pR6/4K1p1/6P1/8/8/3r3P/8 b - -|d2e2 e6f6 e2f2 f6g6|934|vA
16Wwj|6k1/ppQBB1p1/4p2r/3p3p/3q2n1/8/PP4PP/6RK w - -|d7b5 g4f2|936|ae
15uZE|2k4r/p1r2p1p/2R3pq/3p1p2/1Q6/3P4/PP3PPP/5RK1 w - -|f1c1 h6c1 c6c1 c7c1 b4e1 c1e1|936|cdt
0L40A|8/8/8/p1p2k1p/P1P1p1pP/1P1K2P1/8/8 w - -|d3e3 f5e5 e3e2 e5d4 e2d2 e4e3|936|wz
0XwHG|r2q1rk1/nbp2pp1/4pb1p/pB4N1/3PN2P/2P5/PPQ2PP1/1K1R3R b - -|a7b5 e4f6 g7f6 c2h7|936|bqy
1PbKK|1r5k/7p/p2p2p1/Q1bN1r1n/2P5/1P3P2/P5PP/5R1K w - -|a5c7 h5g3 h2g3 f5h5|936|bmq
1VzXE|rnb2rk1/ppp2Qpp/3p4/2b5/2B3Nq/2P4P/P4PP1/RNB1R1K1 b - -|f8f7 e1e8|936|ah
1DOZ2|5b1r/p4kpp/5p2/P3p3/B1Nr4/Pp3P2/2p2PKP/R1R5 b - -|d4c4 a4b3 f7g6 b3c4|936|h
0yFAi|r2q1r2/p1p1R1pk/1p5p/5p1R/PPB3Qn/2PP3P/3B1P2/6K1 b - -|f5g4 h5h6|936|ah
0F1QT|2r2rk1/p4pp1/1p4nR/3qP3/3PN3/3QP2P/6P1/5RK1 b - -|g6e5 e4f6 g7f6 d3h7|937|bmq
1jRz3|r4rk1/2pbqpp1/2n1p2p/8/3bN3/3Q1N2/P1B2PPP/R4RK1 b - -|d4a1 e4f6 g7f6 d3h7|937|bmqy
1mnG7|r1bq1rk1/pp2bpp1/2n2n1p/2p3N1/3pN2P/1P2P3/PBQP1PP1/R3KB1R b KQ -|c6b4 e4f6 g7f6 c2h7|937|bqy
11Igy|r1bqr1k1/pp2b1pp/2p3p1/4p3/7N/1QP1P1P1/PP1N1PP1/2R1K2R b K -|g8f8 h4g6 h7g6 h1h8|937|bmq
0H2W3|8/pp4p1/2p3kp/2P3n1/5p2/P2r4/1P4RP/5R1K w - -|f1f4 d3d1 g2g1 d1g1 h1g1 g5h3 g1g2 h3f4|937|gp
0eiVq|2Q2bk1/pp3p2/2p2Prn/q7/4N3/3R4/PPP4P/4R2K w - -|e1g1 g6g1 h1g1 a5e1 g1g2 e1e4|937|gp
0pwtW|5rk1/2p2ppp/4qnb1/2np4/3b4/2P5/PP1NPPPP/R1BQKB1R w KQ -|c3d4 c5d3|938|aeh
1FFO3|2rq1rk1/pb2bppp/1p2pn2/6N1/2pPN3/2P1B3/PPQ3PP/R4R1K b - -|h7h6 e4f6 g7f6 c2h7|938|bqy
1eVND|8/1p4k1/p2p2p1/3P2P1/2P3b1/3Bp3/P7/6K1 b - -|g4f5 d3f5 e3e2 g1f2 e2e1b f2e1|938|B
0rpSV|1n2r1k1/Q4ppp/2p5/3pN2b/4P2q/1P1P1P2/PB2n1BP/5RRK w - -|e5g4 e2g3|939|aeh
12saM|8/6p1/1r4k1/4Pp2/2p2P2/5KP1/1P6/7R w - -|h1h2 b6b3 f3f2 b3b2 f2e3 b2h2|939|isA
0JAbe|5k2/8/4K1P1/n4P2/8/8/8/8 b - -|f8g7 f5f6 g7g6 f6f7 g6g7 e6e7 a5c6 e7e8 g7f6 f7f8q|939|nB
1UYrZ|r4rk1/2p2pp1/bbpp3p/p3P3/4P3/P4N2/1PPN1PqP/R2QK2R w KQ -|h1g1 b6f2|940|ax
01zpX|r3k2r/pp1q1ppp/8/3pb3/8/2N5/PP3PPP/R2QK2R w KQkq -|d1d5 e5c3 b2c3 d7d5|940|r
0TlIw|rn3rk1/pp1n1pb1/3p2p1/3Np1q1/1P6/4P3/P2BBP1R/R2QK1N1 w Q -|e3e4 g5g1 e2f1 g1h2|940|fg
1Lje3|3R1bk1/5pp1/4p3/1pq1P2p/8/3Q2PK/2P4P/8 b - -|c5e5 d8f8 g8f8 d3d8|940|bmp
11EnD|2r1r3/pppRN2p/5k2/5p2/3Pn3/8/PP3PPP/4RK2 w - -|e7c8 e4d2 f1g1 e8e1|940|bdjo
1lmvQ|r3r1k1/pp1q1pp1/2p2n1p/8/1P1P4/P2QPN2/5PPP/1RR3K1 w - -|f3e5 e8e5 d4e5 d7d3|941|k
05Gv1|6k1/p1p2ppp/6r1/2p2b2/Q1Pq1P2/NP3P2/P6P/4R2K b - -|f5d7 e1e8 d7e8 a4e8|942|bmty
0nCPP|4B3/8/4kpp1/3p3p/3KbP1P/6P1/8/8 b - -|e6f5 e8d7|942|aB
1QabS|4r1k1/pb2q3/1pn1pP2/2pp3Q/3Pp3/PP2P3/1BP3PP/R5K1 b - -|e7h7 h5e8|942|afy
0rfoh|2q2r1k/4b2p/6p1/4P3/3B1P2/2P3Pb/4QK1P/6R1 b - -|h3g4 e5e6 h8g8 e2g4|943|js
0Svz6|8/8/3k3p/1p3p2/1P1K1P2/7P/8/8 w - -|d4d3 d6d5 h3h4 h6h5 d3e3 d5c4|943|uwz
1cBp8|8/4Kpk1/3R4/4P3/5r2/8/8/8 w - -|d6f6 f4f6 e5f6 g7g6|943|wA
00Htd|rnbqk2r/1p3ppp/p4b2/2Pp4/8/2N2N2/PP2PPPP/R2QKB1R w KQkq -|d1d5 f6c3 b2c3 d8d5|943|r
0lIYr|4r2k/1p4p1/5p1p/4q3/5N2/pP4B1/P1Q2PPP/K1R5 w - -|c2c3 e5c3 c1c3 e8e1 c3c1 e1c1|943|cq
0cqb0|6k1/6bp/4p1p1/p2pP3/q2r2P1/P3Q2P/1P1R3K/8 w - -|e3d4 a4d4 d2d4 g7e5 h2g2 e5d4|944|gkp
1ezNi|5r1k/ppb2pp1/2p3Np/8/7q/3Br2P/PPQ3P1/5R1K b - -|f7g6 f1f8 h8h7 d3g6|944|bfr
0ubrH|8/pp5N/3K2p1/5kP1/8/5n2/PP6/8 w - -|d6c7 f3g5 h7g5 f5g5|944|B
0xVmY|8/5k2/1p3P2/rR4K1/8/8/8/8 w - -|b5a5 b6a5 g5f4 a5a4 f4e3 a4a3 e3d2 a3a2|944|nu
0RI7y|3R2k1/p1p1p1bp/1p4p1/4P3/5r2/1P6/PBP3P1/2K5 b - -|g8f7 e5e6 f7e6 b2g7|944|jo
0zezW|8/p6R/kp6/2p5/1PPp3b/P2K4/7r/8 b - -|h4g3 b4b5 a6a5 h7a7|944|bo
08vmA|8/8/8/6p1/3k2P1/2p4P/2K2P2/8 w - -|c2d1 d4d3 d1c1 c3c2 c1b2 d3d2|944|nvz
1Hob0|r2qk2r/ppp2ppp/2n1pn2/8/2pP4/2N2BPP/PP1QPP2/R3K2R b KQkq -|d8d4 f3c6 b7c6 d2d4|945|r
0fh9Y|6k1/p1r1rQpp/p1pN4/3n4/3q4/7P/PP2RPP1/4R1K1 b - -|e7f7 e2e8 f7f8 e8f8 g8f8 e1e8|945|cp
159Le|r5rk/2pqbppb/7N/1p1nP3/p5Q1/2P2RNP/PP3PP1/R1B3K1 b - -|d7g4 h6f7|947|aey
1A31Y|k2qb3/pp2r1R1/3b1Q2/1B3P2/8/2N4P/PPP5/1K1R4 w - -|d1d6 e7e1 c3d1 e1d1 d6d1 d8d1|947|ct
0qVKB|8/3n1N2/1p3p2/p3p3/4PP1k/P4K2/1P6/8 w - -|f4e5 d7e5 f3f4 e5f7|947|B
0Ye8L|2r1k1Q1/3p1r2/pq1Pp2p/1p6/4P3/8/PPP1B1PP/2K5 b - -|f7f8 e2h5 e8d8 g8f8|947|bo
1IYoS|8/5k2/5n1r/3pQ3/3P2P1/7P/7K/8 w - -|g4g5 f6g4 h2g3 g4e5|947|h
1cKbE|rnbqkb1r/3p3p/p1p1Bnp1/1p6/4P3/1P6/PBP2PPP/RN1QK1NR b KQkq -|d7e6 d1d8 e8d8 b2f6|948|p
0MTBH|8/5q2/7p/6pk/4Q3/5P2/6K1/8 b - -|f7g6 e4g4|949|aC
0Okvc|6k1/2p3pp/2q1P3/1p3Q2/6P1/p1P4P/5P2/6K1 b - -|a3a2 f5f7 g8h8 f7f8|949|bC
18icl|3r2k1/pp4pp/2pp4/4Q1N1/2r3qP/3R4/PP6/K2R4 w - -|d3d6 g4d1 d6d1 d8d1|950|bdt
1FAN1|4rr1k/6pp/p7/q1p1bp2/P6Q/1P6/2P1RPPP/4R1K1 w - -|e2e5 a5e1 e5e1 e8e1|950|bdt
0XP5O|5rk1/1Q3pp1/7p/3p2qn/P1pP4/5P2/6PP/2R1R2K w - -|e1g1 h5g3 h2g3 g5h5|950|bmq
0spXP|2r4k/Rb3ppB/1p6/1P3Q2/1Bn2N2/2P4n/3r2PP/5RqK w - -|f1g1 h3f2|951|ae
0sDlH|r4r1k/3n1pR1/1ppp1n1p/p3P2N/P7/2PBp2P/1P5R/6K1 b - -|f6h5 g7h7 h8g8 h2g2 h5g3 g2g3|951|cy
0GKhh|2r1r1k1/1p2b1pp/p7/6N1/4pP2/7n/PP1B2PP/RQ3RqK w - -|f1g1 h3f2|952|ae
0BL0C|2r4r/pp3kp1/4p2p/q2pPn2/3N4/2PQ4/PP3P1P/R3K1R1 b Q -|f5d4 d3g6 f7e7 g6g7 e7d8 g7h8|952|os
142kW|1n3r2/r5pk/3p1p1p/1p1PpR1Q/2p1P2P/2P1P1P1/1P5K/8 w - -|g3g4 g7g6 h5h6 h7h6|952|gl
17psr|r3kb1r/1bqp1ppp/p3p3/1p1Pn1B1/4P1n1/1BN2N2/PP3PPP/R2Q1RK1 w kq -|h2h3 e5f3 g2f3 c7h2|952|bqy
0eewk|5q2/3Q4/3P3k/6p1/8/P5K1/6P1/8 w - -|d7e7 f8f4 g3h3 f4h4|952|bC
0vrgv|7N/3R3p/2p1ppk1/8/5P1P/2K5/6q1/8 b - -|g6h5 d7h7 h5g4 h7g7 g4f3 g7g2|952|i
17VSx|8/6Bp/R7/4p1p1/r5Pk/7P/5P1K/8 b - -|a4a6 g7e5 a6a3 e5g3 a3g3 f2g3|952|c
1MGvY|rnbqkb1r/pp2nppp/4p3/1Bp1P3/3pN3/5N2/PPPP1PPP/R1BQK2R b KQkq -|c8d7 e4d6|953|ae
1Df7T|3R4/8/6p1/2k4p/2B3bP/1PK3P1/5P2/2r5 w - -|c3d2 c1d1 d2e3 d1d8|953|i
045Dp|1k1q3r/pp6/2p2p2/8/2P2p2/1P2b3/P1Q1R1PP/5R1K w - -|f1d1 h8h2 h1h2 d8h8 c2h7 h8h7|953|cmp
1YBU1|rn2nrk1/pp3qpp/2pbR3/3p1B2/3P4/2N5/PPP2PPP/R1BQ2K1 w - -|f5h3 f7f2 g1h1 f2f1 d1f1 f8f1|953|cy
0BXOg|3r2k1/Bpp2ppp/3b4/3N4/2P5/P4qPP/1P2rP2/1K1Q3R b - -|d6e5 d5e7 g8f8 d1d8|953|bjy
0HfhW|2k4r/4R3/1p2p3/1Pp1n3/q4b2/3b1P2/1Q5p/3R3K b - -|e5f3 b2h8|954|af
0TXFh|4r3/5kpp/pp6/2p1r3/8/PPR1R1P1/3P1K1P/8 b - -|f7e6 e3e5 e6e5 c3e3 e5d4 e3e8|954|ipyA
1OPjK|5r1k/6pp/4Q3/8/1p6/7B/P4qPP/4R2K w - -|h3g4 f2f1 e1f1 f8f1|955|bdm
1Fdb4|R7/5p2/8/4K1k1/4P3/6p1/7p/8 b - -|h2h1q a8g8 g5h4 g8h8 h4g4 h8h1|955|iC
1m1tB|8/5k2/p1pB4/Pp3P2/1P1K4/8/5b2/8 w - -|d4e5 f2g3 e5d4 g3d6|955|ioB
1NExN|r6k/2q3p1/1pP4p/1P2np2/2Qp4/3P2PP/6B1/4R1K1 w - -|c4d4 e5f3 g2f3 c7g3 g1f1 g3f3|955|gjmy
1glWd|r1b1kbnr/ppNp1ppp/8/4q3/2BnP3/5Q2/PP3PPP/R1B1K1NR b KQkq -|e5c7 f3f7 e8d8 f7f8|956|box
14x2b|8/8/7p/p2p1k2/P2P1Pp1/4K3/6P1/8 b - -|g4g3 e3f3 h6h5 f3g3 f5e4 g3h4|956|wz
1kcOT|7r/6Rp/1pPk1p2/1Pb1p3/3r4/8/5PPP/4R1K1 b - -|d4d2 g7d7 d6e6 d7d2|956|i
0wmeV|8/8/1pR4p/b1p3pk/8/5K2/Pn4P1/8 b - -|b2c4 g2g4 h5h4 c6h6|956|bo
1Yycx|r7/1b2k3/2p1p3/3pP3/R7/P4N2/2r2PP1/2R3K1 w - -|a4a8 c2c1 g1h2 b7a8|957|fr
1BfIW|5rk1/5ppp/pq1r4/1p2R3/p7/Q6P/5PP1/2R3K1 b - -|d6f6 a3f8 g8f8 c1c8 b6d8 c8d8|957|cmp
09bDP|8/1b6/p2k2p1/1p1P1p1p/1P3P1P/P7/B3K3/8 w - -|e2d3 b7d5 a2d5 d6d5 d3e3 d5c4|958|wB
09HOf|r3k2r/pp3pp1/2nbpq1p/8/3PB3/P5PP/1P3P2/R2QK1NR b KQkq -|f6d4 e4c6 b7c6 d1d4|958|r
0T1h6|1b6/4k1p1/1PP1p3/3p1p2/3P3p/4KP1B/5P2/8 b - -|e7d6 c6c7 b8c7 b6c7|958|lnB
1K4U1|5r1k/pp4np/8/3Pqb2/4BR2/4Q1P1/PP5P/6K1 b - -|f5e4 f4f8|958|adf
0jxXx|R7/8/5pk1/3r4/5PK1/8/8/8 b - -|d5f5 a8g8 g6f7 g4f5 f7g8 f5f6|958|oA
1aEAu|6r1/5r1k/3p2n1/p4qR1/3P4/P1P1B2P/5P1K/3Q4 b - -|f5f3 g5h5 f3h5 d1h5|959|t
0Dh6K|4rr1k/pBp3p1/7p/2p1np2/2Pp3P/3P2P1/PP3P2/3RR1K1 b - -|e5d3 e1e8 f8e8 d1d3|959|r
1k3LR|1b3r1k/1p2Rqp1/7p/P4r2/3pP1Q1/2pP3P/2P3P1/5R1K w - -|e7f7 f5f1 f7f1 f8f1|960|bt
0ylX2|3q1rk1/R4ppp/2p1p3/2NpP3/1Q2b3/5n2/5PPP/5RK1 w - -|g2f3 d8g5 g1h1 e4f3|960|br
1YfZo|6k1/p4pp1/1p4q1/8/3Q3b/P3P3/1P3K2/5R2 w - -|f2e2 g6g2 e2d3 g2f1|960|o
1JvqC|r4rk1/p1p2ppp/2p5/2b1P2n/6bq/2NB1Q2/PPP3PP/R1B2R1K w - -|f3e4 h5g3|960|ah
0hXdU|R4b1r/1p1r1kpp/p4p2/8/8/4PP2/PP1B1P1P/4K2R w K -|e1e2 d7d2 e2d2 f8b4 d2e2 h8a8|961|jmp
1O5Rh|1k2rb2/ppp3p1/7r/5Q1p/2P5/1P3p1P/2PP1K2/q3R1R1 b - -|e8e1 f5f8 e1e8 f8e8|962|bdf
0cquX|8/8/1p5p/1K3kp1/P7/8/7P/8 b - -|f5g4 b5b6 g4h3 a4a5 g5g4 a5a6 h3h2 a6a7 g4g3 a7a8q|962|nuz
17Vf6|7r/8/8/5kpp/P3pp2/2PK4/1P3N2/7R w - -|f2e4 h8d8 d3c2 f5e4|962|o
1mGc4|8/4R3/1p6/3k2p1/r2p4/3K4/2P3PP/8 w - -|e7e4 a4a3 d3d2 d5e4|962|oA
1Ytxz|8/8/4Kp2/R7/4P1k1/8/8/5r2 w - -|a5f5 f1f5 e4f5 g4g5 e6f7 g5f5|963|wA
0AJmn|8/p1P5/8/8/8/6p1/P4k2/7K w - -|c7c8q g3g2 h1h2 g2g1q h2h3 g1g3|963|cnyC
0bOcr|8/7k/7p/5p2/3B2P1/2P1R3/5PPK/3q4 b - -|d1g4 e3e7 h7g6 e7g7 g6h5 g7g4|963|i
1CQtN|5r2/2k4p/1p3np1/p1p5/P1Rn4/3P3P/5RBK/8 w - -|c4c1 f6g4 h3g4 f8f2|963|j
1AsaD|r1b2rk1/1p3ppp/p3p3/4P3/2B1Nn2/8/PP3P1P/R4KR1 b - -|c8d7 e4f6 g8h8 f6d7|963|h
1H7J2|3r2k1/rb3p1p/p5p1/1pn1B3/3b4/7N/P1B2PPP/3RR1K1 b - -|d4e5 d1d8 g8g7 e1e5|964|fry
0tssL|6k1/5p2/5PpK/5q1p/2p5/6QP/8/8 b - -|f5f6 g3b8 f6d8 b8d8|964|bC
0jTTO|6k1/p5p1/5b1p/1pN5/1Pb5/P1r3B1/3R1PPP/5K2 w - -|f1e1 c3c1 d2d1 f6c3|965|bq
0ksoI|8/5pk1/3r3p/4p1pP/4K1P1/5P2/4R3/8 w - -|e4e5 d6e6 e5d4 e6e2|965|iA
0dJ5K|8/7p/8/4k1P1/1p3p1P/1P2K3/P7/8 w - -|e3f3 e5f5 h4h5 f5g5|966|wz
0pPMf|5rk1/ppp3pp/3p4/3Pp3/2PnNP2/8/PP4PP/5RK1 w - -|f4e5 d4e2 g1h1 f8f1|966|bdo
1AVF8|8/7p/R7/5ppk/1P6/P1r1PK1P/6P1/2r5 b - -|c1e1 g2g4 f5g4 h3g4 h5h4 a6h6|966|cA
0hhJ6|R7/3r2pk/1Bn1N2p/1p6/1n3P2/p6P/6PK/8 b - -|a3a2 e6f8 h7g8 f8d7|967|gj
0XUWV|r4rk1/pp2nppp/2p1p3/Q2pP3/1PbP1N1P/6P1/P4P2/2R1R1K1 w - -|a2a4 b7b6 c1c4 b6a5|968|l
07ME7|r4r1k/p2qbp1p/2b5/1p1p1BQ1/3P4/2N4P/PPP3P1/2KR3R w - -|f5d7 e7g5 c1b1 c6d7|969|fr
1lu75|5r1k/1pp5/3pP1pr/p5p1/P1BP4/5PK1/1P6/4R3 b - -|c7c6 e6e7 f8e8 c4f7|969|nq
02FVj|2kr2r1/p4p2/1p5p/2p1Pp1P/2Pp1P1Q/3P1q2/PP6/1K1R2R1 w - -|g1g8 f3d1|969|af
1D17w|3r3k/p5pp/1n2Q3/4N3/3q4/1P3P1P/P5PK/8 b - -|d4d6 e6d6 d8d6 e5f7 h8g8 f7d6|969|gp
0QywW|8/8/8/b5p1/6Pp/2k1NP1P/3pK3/8 w - -|e3d1 c3c2 d1e3 c2c1|969|v
0IuE8|r1b2rk1/ppq1bnpp/4p3/3n4/4N3/1P1Q1N1P/P1B2PP1/3RR1K1 b - -|d5b4 e4f6 g7f6 d3h7|969|bjmy
0GvVQ|3r2k1/pp2Npp1/3P2np/4p3/1P6/1r4P1/6KP/3RR3 b - -|g6e7 d6e7 d8e8 d1d8 f7f6 d8e8|969|hn
1ETZU|5q1k/7p/2bRBp2/r4P2/p3p1R1/8/PPP3PP/6K1 b - -|a5a8 g4g8 f8g8 e6g8 h8g8 d6c6|969|g
1iQ6A|2rqkbnr/pp3ppp/4p3/3pP3/3P1P2/2NQ4/PP4PP/R1B1K2R b KQk -|f8b4 d3b5 d8d7 b5b4|969|g
1JSeo|r3k2r/ppp3pp/2np1n2/2b1pqB1/2B5/3P4/PPP2PPP/RN1QK2R w KQkq -|g5f6 f5f2|970|ax
0zho9|2kr3r/pppbnp2/3p3p/3Pq1p1/4Pp2/PBP5/1BP3PP/1R2QR1K b - -|h8e8 c3c4 e5b2 b1b2|970|lu
1bLpl|2kr1b1r/pp1n1pp1/1q2p2p/8/2Q2B2/3B3P/PPP2PP1/4RRK1 b - -|b6c6 c4c6 b7c6 d3a6|970|bq
12sXx|2r2rk1/pp3ppp/3pp3/qb6/3Pn3/2N1PN2/PP1Q1PPP/2R1K2R w K -|c3e4 c8c1|970|ah
11WRw|8/5k2/8/p2pPp2/1p6/1P2PK2/P7/8 w - -|f3f4 f7e6 f4f3 e6e5|971|wz
17c0i|r1b2rk1/pppp1pp1/1b2q2p/4n3/4N3/6B1/P1Q2PPP/1BR2R1K b - -|d7d6 e4f6 g7f6 c2h7|971|bmqy
04zl6|2r1rbk1/1n3pp1/2b4p/1p1np2P/1P2N2q/2PQ2N1/1BB2PP1/R3R1K1 b - -|d5f4 e4f6 g7f6 d3h7|971|bmqy
14s1M|5k2/4bp1p/p1p2qp1/1pPrNp2/1P6/P6P/4QPP1/4R1K1 b - -|e7d8 e5d7 d5d7 e2e8 f8g7 e8d7|971|gmpq
073l1|6k1/5ppp/2b1p2q/4P3/1P1P4/4r3/B4RPP/2Q3K1 w - -|c1c6 e3e1 f2f1 h6e3 g1h1 e1f1|971|cdoq
1D1mu|r1b3k1/ppp1p1bN/4pnpp/7P/2q1N3/4BQ1P/PPP5/R5K1 b - -|c4e4 h7f6 e7f6 f3e4|972|ry
0tkbV|r3kbnr/pp3ppp/4pq2/1bppN1BQ/3P4/2P5/PP3PPP/RN2K2R b KQkq -|g7g6 g5f6 g6h5 f6h8|972|l
10dKU|6k1/R6p/2K5/6p1/8/5p2/8/8 w - -|a7a4 f3f2 a4a1 g5g4 c6d5 g4g3|972|nuA
1OlN5|8/4k3/2p5/1pr2Rp1/3pp1P1/P1P3P1/1PK5/8 b - -|c5f5 g4f5 e7f6 g3g4|972|v
0wTHd|5r2/7k/3R1npp/1p6/1P6/1B3p1P/5KP1/8 w - -|g2f3 f6e4 f2e3 e4d6|972|h
18d8x|r4rQk/p5pp/1p5N/8/5RnP/P5P1/1P1q1P2/4R1K1 b - -|f8g8 h6f7|973|ae
02utb|8/3b2r1/k6p/p4p2/4pr2/P5R1/1R3P1N/7K b - -|g7g3 f2g3 f4f3 h2f3|973|l
0WYof|8/8/4pk2/5p2/5P1K/7P/8/8 w - -|h4h5 e6e5 f4e5 f6e5 h5g5 f5f4 g5g4 e5e4 h3h4 f4f3|973|uz
0jcW1|8/8/3pk2K/8/6P1/8/8/8 b - -|d6d5 g4g5 d5d4 g5g6 e6f6 g6g7 f6f7 h6h7|973|nuvz
0LGTB|r1b3k1/pp3rpp/8/3pn1q1/8/7P/PPB2PP1/RN1Q1RK1 w - -|d1d5 e5f3 d5f3 f7f3|973|hy
0fAoL|r1b2rk1/pp4pp/6p1/8/2B1pPP1/5nP1/PKP5/5R1R b - -|g8h8 h1h7 h8h7 f1h1 f3h2 h1h2|974|cmpy
01z4c|3QN1k1/1p3pb1/2r1p1p1/3pP3/3P3p/1B5P/PP3KP1/2r2n2 b - -|c6c8 e8f6|974|aj
1gMph|Q5k1/p1q2pbp/1p2p1pn/4P3/2r2PP1/1N3N1P/P7/3R2K1 b - -|c7c8 d1d8 c8d8 a8d8|975|gt
1ITyd|8/8/2kp1K2/4r3/4PR2/8/8/8 b - -|c6c5 f4f5 c5d4 f5e5 d6e5 f6f5|975|hwA
1IGWC|8/8/8/p5p1/P2k2P1/1p1B1K2/2P5/8 w - -|c2b3 d4d3 f3f2 d3c3 f2e3 c3b3|975|fw
17gdK|rnq2rk1/pp1b2p1/2pb2np/3p4/3P1pB1/2N2N1Q/PPP2PPP/R1B2RK1 w - -|f1e1 d7g4 h3g4 c8g4|975|l
07nap|4Q3/1pqr2kp/p7/8/7P/6N1/PP4PK/8 b - -|d7e7 e8e7 c7e7 g3f5 g7f6 f5e7|975|gmp
1RUPH|r2q1rk1/2n1bpp1/b1p1pn1p/pp6/2PPNB2/P2Q1N2/1PB2PPP/R4RK1 b - -|b5c4 e4f6 g7f6 d3h7|976|bqy
0iInn|8/8/8/1Pk5/5ppp/2N5/6K1/8 w - -|c3e2 f4f3 g2f2 f3e2|976|gnB
155Xa|3r1kq1/5p2/1p6/p2PQ3/6r1/P1P3P1/5PK1/7R b - -|g8g7 h1h8 g7h8 e5h8|977|t
08SOm|6rk/5p2/4p1r1/p2pR3/1pP3P1/nP5K/P5B1/2R5 b - -|g6g4 e5h5 h8g7 h3g4|977|s
0rIa4|r2q2k1/1pp2p1p/6pB/p7/1bQ1r1P1/8/PPP1B2P/2KR3R b - -|e4c4 d1d8 a8d8 e2c4|977|r
10vfJ|nRN2rk1/P4pp1/4p2p/p3b3/8/4P3/1pK4P/8 b - -|a8b6 c8e7 g8h7 b8f8|977|jo
11Zkj|r1bq1rk1/pp3pp1/2n2b1p/3p4/8/P1N1PN1P/1P3PP1/R2QKB1R w KQ -|d1d5 f6c3 b2c3 d8d5|978|r
1Uhvw|r1b1k3/ppp2p1p/3p4/8/7B/8/PPP1r2P/2KRR3 b q -|c8g4 e1e2 g4e2 d1e1 e8f8 e1e2|978|hq
1ai7Q|8/r7/6p1/8/2P1k3/1P6/1K6/7R w - -|h1a1 a7a1 b2a1 g6g5|978|vA
0Vu1X|8/8/5k2/8/5N2/3K1P2/8/4q3 b - -|e1b4 f4d5 f6f5 d5b4 f5f4 d3e2|978|gv
0ihQL|2r2rk1/1p3p1p/p1bRp1p1/8/4PP2/1PB3PP/P1P2Rn1/6K1 w - -|g1g2 c6e4 g2f1 c8c3|978|j
0GyKc|r2q4/5r1k/p2p2p1/5p2/PpBBPP2/8/5K2/7R b - -|h7g8 h1h8|978|ah
17Qxp|4k3/p1r2p1p/1p4p1/3pP3/3Pn1P1/4R2P/PP6/1K3R2 w - -|f1c1 e4d2 b1a1 c7c1|979|bdo
0wku5|k7/pp4pp/5p2/2B1n3/8/3r3P/PP3PP1/4RK2 w - -|e1e2 d3d1 e2e1 d1e1 f1e1 e5d3 e1e2 d3c5|979|gp
0ht4G|3rr1k1/1p1R1ppp/p1p3q1/2Q5/2P1N3/1P3P2/P5PP/4R1K1 b - -|d8d7 e4f6 g7f6 e1e8 g8g7 c5f8|979|cjy
1FLWV|5r2/8/8/2p2R2/5rKP/3k4/8/8 w - -|f5f4 f8f4 g4f4 c5c4|979|vA
0OwmM|r1bqkb1r/1p1n1ppp/p3p3/4N3/3p1P2/2N5/PPP3PP/R1BQ1RK1 w kq -|d1d4 f8c5 d4c5 d7c5|979|h
0u3XR|3r2k1/p2n2p1/1p1R3p/2p4q/2P1bB2/P1P1P1Q1/5PPP/3R2K1 w - -|d6d7 h5d1 d7d1 d8d1|980|bty
09gjM|8/8/1p2k3/pP3ppp/P2KP3/6PP/8/8 b - -|f5e4 d4e4 e6d6 e4f5|980|wz
0YPJV|8/R6p/b3kp2/2p3p1/8/1N2K2P/r4PP1/8 b - -|a2a3 a7a6 a3a6 b3c5 e6e7 c5a6|980|gp
0fe1g|rn1r2k1/4bppp/p3bP2/1p2p2P/4P3/1Nq1BP2/PPP5/2KR1B1R w - -|b2c3 e7a3 c1b1 d8d1|980|o
06Z8B|3r4/1b2kp1p/2q1pp2/1pb5/8/1B3N2/1PP1QPrP/4R1RK w - -|g1g2 c6f3 e2f3 b7f3|980|h
1XBAE|r2qk2r/pp3pp1/2pb1n2/7p/3PN3/5QP1/PPP4P/R1B2RK1 b kq -|f6e4 f3f7|981|ax
1O4Qe|r2qk2r/ppp1bpp1/2n1pn1p/8/3P3B/P1NQ1B2/1PP2PPP/R3K2R b KQkq -|d8d4 f3c6 b7c6 d3d4|981|r
0bMEv|R7/8/8/8/3k4/4p3/6r1/4K3 b - -|g2g4 a8a4 d4c3 a4g4|981|iA
1QDw9|8/1Rb3kp/3N2p1/5pn1/8/7P/P4PPK/4r3 b - -|e1c1 b7c7 c1c7 d6e8 g7f7 e8c7|981|gmp
0xo9b|3r4/p3qpk1/6p1/2p4r/2Pb1Q2/1P3R1P/P4PP1/1B3RK1 w - -|f1d1 d4f2 g1f2 d8d1|981|jy
1cZu2|5rk1/r6p/1p4P1/p1P5/1q6/KP1nP3/P2Q4/6RR w - -|d2b4 a5b4|981|aj
02KdL|r5k1/p1p1rp1p/1p3np1/8/1QBq4/P1N3PP/1P3P2/5K1R b - -|a8e8 c4f7 e7f7 b4d4|981|jy
06Ipb|8/p3k3/1q2rpp1/8/1p2R3/8/PPP4P/1K3Q2 w - -|f1e2 b6g1 e2e1 g1e1 e4e1 e6e1|982|cdt
0ud2G|8/8/8/8/7p/5Kp1/2k3P1/8 b - -|c2d1 f3g4 d1e1 g4h4 e1f2 h4h3|982|wz
1JIrv|8/8/4bk2/3P4/5P2/1pK2B1p/8/8 b - -|e6g4 f3g4 h3h2 g4f3|982|fvB
1C7Zd|8/pp6/5k2/3p1PR1/8/P4K2/1P2r3/8 w - -|f3e2 f6g5 e2e3 g5f5 e3d4 f5e6|982|fv
0kZsD|2kr1bnr/ppp2p1p/1n3q2/3P4/4PBQ1/2P5/PP4PP/RN3RK1 b - -|c8b8 f4c7 b8c7 f1f6|982|j
0dc5q|r1b1r1k1/1pq2pbp/6p1/pPPpn3/3B2n1/N3PN2/4BPPP/R2Q1RK1 w - -|a1c1 e5f3 g2f3 c7h2|982|bjy
0YscA|5rk1/3Nr1pp/4Pp1q/1p1p4/pPn5/5Q1P/6R1/5R1K b - -|f8e8 d7f6 h6f6 f3f6|982|h
0xHmN|1r4k1/1P3pp1/b7/p3q1np/8/P5P1/4P1BP/R1Q1R2K w - -|c1c8 b8c8 b7c8r a6c8|983|t
13fCp|r1b1kb1r/1p1n1pp1/p7/3Qp1Np/8/4P2P/P1K1BPPB/q6R b kq -|a1h1 d5f7 e8d8 g5e6|983|bx
0UTLa|r1bqkb1r/p2npppp/2pp1n2/6N1/1p1PP3/1BN5/PPP2PPP/R1BQK2R b KQkq -|b4c3 b3f7|983|ax
0F9xB|r1bqk2r/pp3ppp/2n2b2/1B1p4/3Q4/2N1P3/PP3PPP/R3K1NR w KQkq -|d4d5 f6c3 b2c3 d8d5|983|r
0jY9H|r1bq1rk1/1p1p1pp1/p5n1/6Np/4NP2/3Q4/PP4PP/R3R1K1 b - -|g6f4 e4f6 d8f6 d3h7|983|bmqy
08IXi|1Q6/2K3pp/k3p3/5p2/8/5P2/3p2PP/8 b - -|d2d1q b8b6|983|aC
1EA00|rn1q2k1/pp3pp1/7p/4r3/3B2b1/3B4/PPQ2PPP/2R2RK1 b - -|d8d4 c2c8 g4c8 c1c8 d4d8 c8d8 e5e8 d8e8|983|cmy
1TNvs|6k1/p1n1q1pp/4pp2/3p4/P1pP3P/2P2P2/2P1Q1PB/6K1 b - -|a7a5 h2c7 e7c7 e2e6|985|k
1eeg1|1rb2rk1/p4ppp/2p5/6N1/2p1N2q/4PPb1/PPQ1R3/R5K1 b - -|h7h6 e4f6 g7f6 c2h7|985|bmqy
13jYn|r4rk1/1p1q2pp/1pp1p1n1/8/2P1Bn2/8/PP4PP/R1BQ1RK1 w - -|d1d7 f4e2 g1h1 f8f1|985|bdjo
1J6AQ|8/4p2p/6p1/P1kn4/2p1NP2/6P1/3K3P/8 b - -|c5b5 e4c3 d5c3 d2c3|985|B
0gIgp|r3k2r/pb3p1p/2p1p1pB/2b1P1N1/2B5/8/P4PPP/3R2K1 b kq -|a8d8 d1d8 e8d8 g5f7 d8e7 f7h8|985|gp
0i0sM|2r2rk1/1Rp1p2p/6p1/p7/2Pn1N2/P2P4/6PP/5RK1 w - -|f4d5 d4e2 g1h1 f8f1|985|bdo
0L2cp|4r1k1/2p2pp1/p1p2q1p/P7/Q1BN4/1P5P/2bN1PP1/6K1 b - -|f6d4 c4f7 g8f7 a4d4|985|j
19Gjc|2r5/7k/p2p2bp/1p1Q4/5b2/8/PPq4P/K2R1R2 w - -|f1f4 c2c1 d1c1 c8c1|986|bdm
0LXoM|3r1rk1/1p5p/p5p1/3NR3/8/6Q1/PPq2PPP/R5K1 w - -|g3b3 c2f2 g1h1 f2f1 a1f1 f8f1|986|cdm
0HOrn|3Q4/8/5k2/p4qp1/P7/8/8/6K1 b - -|f6e5 d8a5 e5e6 a5f5 e6f5 a4a5 f5e4 a5a6|986|uC
1IKe0|4r3/6pk/p1p2bqp/8/5B2/7Q/PP3PPP/4R1K1 w - -|e1e8 g6b1 f4c1 b1c1 e8e1 c1e1|986|c
1B3AC|1rk2b1r/p1p1qpp1/2Q5/7p/1P3PnP/P4NK1/1B6/R3R3 b - -|e7d7 e1e8 d7e8 c6e8|987|t
0tLcZ|5r2/1p3kbQ/2p1b1qp/4p1p1/8/N1P3P1/PP6/5RK1 b - -|e6f5 f1f5 g6f5 h7f5|987|t
1fEgO|3r2k1/ppq3p1/2p1p2p/3n4/2B2r2/6Q1/PPP2PPP/2KR3R b - -|f4c4 g3c7 d5c7 d1d8|987|k
1PrL0|8/8/3k2p1/p1p1p1P1/P1P2K2/1P6/8/8 w - -|f4e4 d6e6 e4e3 e6f5|987|wz
1W2iB|rk6/3pq3/1ppNp3/1N1nP3/2QP4/8/PP3PrP/n2K3R b - -|c6b5 c4c8 b8a7 d6b5|987|br
1IAOC|Q1b4r/4kp1p/p2ppq1B/4b1p1/2B5/P1N5/1PP2PPP/R5K1 w - -|c3d5 e6d5 h6g5 f6g5|987|l
0bwh3|5r1k/pp5p/2p5/2Pp2p1/3PP3/1P4QP/P1B1RKPq/4R3 w - -|g3f3 f8f3 f2f3 h2f4|987|bhp
06Swt|2rqk2r/Q4ppp/2pb4/2P1pb2/8/1B1n1P2/PP4PP/R1B2KNR b k -|d6c5 a7f7|988|ax
0Gj4x|6k1/pp2qppp/4p3/4P3/b2PpN2/6P1/nP1Q1P1P/2rB1RK1 b - -|e7b4 d2b4 a2b4 d1a4|988|k
1Qudk|5rk1/1R6/5pq1/6n1/3Q3B/1P1P3P/1PP2PPK/4r3 w - -|d4d7 g5f3 g2f3 g6g1|988|bmq
1Wfal|4rrk1/pb1R1q1p/1p2pPp1/2p5/5P2/1PQ5/PB5P/5RK1 b - -|f7d7 f6f7 f8f7 c3h8|988|bnqy
0ON8L|rn4k1/pp4pp/2p5/2P1p3/7q/6pb/PP1PB1P1/R1B2QK1 b - -|h3g4 e2c4 g4e6 c4e6 g8h8 f1f8|988|cy
1DBiI|5k2/3B4/1p5R/5p1P/8/8/4prP1/1K6 w - -|h6f6 f8e7 f6e6 e7d7|988|gv
0WH2Q|r2q3k/1pp4r/p2p2Rp/3Pp3/7Q/5R2/P4PPP/6K1 w - -|g6h6 d8h4 h6h4 h7h4|989|t
1epvO|2r3k1/5ppp/p3pqn1/1p6/8/1P1Q2P1/P4P1P/1B2R1K1 b - -|g6e5 d3h7 g8f8 h7h8 f8e7 h8c8|989|i
069H6|3r2k1/3P1pp1/1r5p/8/8/8/6PP/2RR3K b - -|b6b7 c1c8 b7d7 c8d8 d7d8 d1d8|990|tA
0NKXY|1Rr1r1k1/5ppp/8/8/3Pq3/4P1QP/5PP1/1R4K1 w - -|b8c8 e4b1 g1h2 e8c8|990|fr
0842V|8/8/8/1p5k/1P2K3/1P2bp2/8/8 w - -|e4e3 h5g4 e3f2 g4f4|990|vz
0w264|r1bqk2r/pp2bpQp/3p4/2p5/2B1n3/8/PPP2PPP/RNB2RK1 b kq -|e7f6 g7f7|991|ax
0bAKY|4Q3/6kp/6p1/4Pp2/2p5/P7/1P1q1KPP/8 w - -|f2g1 d2e1|991|aC
04EKu|8/1p3k2/p2p1np1/3P4/1P2BP2/4K3/P7/8 w - -|e3f3 f6e4 f3e4 f7f6|991|v
0mdXn|1Q6/5ppk/4rrqp/3p4/3PP3/6bP/PPB3P1/3R1N1K w - -|b8g3 f6f1 d1f1 g6g3|992|r
11Qy4|2kr3r/1ppqb3/p4pp1/2p4b/2NPP3/4BP1P/PPQ1K3/R6R b - -|c5d4 c4b6 c8b8 b6d7|992|h
0X3Mw|r2r3k/3P1p1p/6p1/p1R5/2p5/8/P4PPP/3R2K1 b - -|a8a7 c5c8 a7d7 c8d8 d7d8 d1d8|993|tA
0BejX|r1bk1b1r/ppN2ppp/2n1p3/3p4/3PnB2/2PB1N2/Pq3PPP/R2QK2R w KQ -|c7a8 b2f2|993|ax
1FiSX|8/8/5P2/3pP3/b2P2P1/1NK3P1/p7/1k6 w - -|b3a1 b1a1 f6f7 a1b1 f7f8q a2a1q|993|fnq
0ZcMH|5r2/2b5/2N1R2p/6pk/8/1P4PP/r1P2PK1/8 b - -|a2c2 g3g4 h5h4 e6h6|993|bo
1Iili|8/5p2/8/6pp/1P6/2R3P1/2K4k/6r1 b - -|g1g3 c3g3 h2g3 b4b5 g3g2 b5b6 h5h4 b6b7 h4h3 b7b8q|994|nuA
15049|rnbqk2r/pp1pbppp/2p5/4P3/3PP1n1/2N2NP1/PPP1B2P/R1BQK2R w KQkq -|f3d2 g4e3 d2f3 e3d1|995|l
1XerK|4n3/1pp5/p2p3p/3Pkpp1/2P5/P2K2P1/1P2NP1P/8 b - -|e8f6 f2f4 g5f4 g3f4|995|bB
0U76d|1n6/5p2/1p1k2p1/2pP1PP1/2P1K1B1/8/8/8 b - -|b8d7 f5g6 f7g6 g4d7|995|j
0ocY6|3r2k1/6p1/p6p/1pPnR3/1P3q2/P6P/3Q1PP1/6K1 w - -|e5d5 f4d2 d5d2 d8d2|996|t
0BaF8|8/1R4pk/7p/p1p5/8/3p3P/P5P1/7K w - -|b7b5 d3d2 b5b1 c5c4 b1d1 c4c3|996|nuA
1Vgzb|3r4/1bq4k/p1p4p/1pPr2p1/1P2R3/P1Q1P1P1/1R3P1P/6K1 b - -|c7g7 c3g7 h7g7 e4e7 g7f6 e7b7|996|gp
0UUS7|r5k1/pq3pp1/4p3/6Q1/4N3/1P6/r4PPP/4R1K1 b - -|b7b3 e4f6 g8h8 g5h5|996|bh
0wJkk|8/2k2p1p/2ppb1p1/P1n5/4P3/2NB1P2/1rPK1P1P/R7 w - -|a5a6 c5b3 d2d1 b3a1|996|h
0NFRA|8/6K1/4k3/5p2/5P2/8/8/8 b - -|e6d5 g7f6 d5e4 f6g5|997|wz
0TbP5|8/7p/6p1/4p3/K3P3/1pk3P1/7P/5N2 w - -|a4a3 b3b2 a3a2 c3c2 f1e3 c2c1|997|nvB
0uXv1|8/8/3pK3/p1pP4/2P5/k7/1R6/8 w - -|e6f6 a3b2 f6e7 a5a4 e7d6 a4a3|997|fu
1d1Cl|4k3/3r2b1/2RPK3/4p3/8/8/5n2/8 b - -|f2d3 c6c8 d7d8 d6d7 e8f8 c8d8|997|cnoy
0KfAA|2r4k/6b1/2Q4p/p1P2q2/8/3R2P1/P1KB4/8 w - -|c6d5 c8c5 d5c5 f5c5|998|gt
11ub4|5r2/1p1qp1kp/p5p1/1r6/3P4/Q7/PPN3PP/4R1K1 b - -|d7d6 e1e7 d6e7 a3e7|998|t
13QBt|8/8/8/p1p1Q1K1/P1P5/8/3k4/4q3 w - -|e5e1 d2e1 g5f4 e1d2 f4e5 d2c3 e5d5 c3b4|998|w
1ei1X|8/8/4k1p1/4r1P1/3K4/6R1/8/8 b - -|e6f5 g3f3 f5g4 d4e5 g4f3 e5f6|998|oA
0QHms|3r2k1/p3rp2/7p/2P3p1/1P6/P4P1P/4pP2/R3R1K1 w - -|a1a2 d8d1 a2e2 d1e1 e2e1 e7e1|999|tA
0clXH|4rrk1/p4pp1/np5p/3P1Nq1/1PP5/P2Q4/2B3P1/5RK1 b - -|a6b8 f5e7 e8e7 d3h7|999|bmqy
0l0Eo|8/5K2/5P2/8/8/3k4/R6p/7r w - -|f7e7 h1e1 e7f8 h2h1q|999|nqA
1ebts|8/p3k1pp/4N3/3B1p1P/P7/b3P1P1/r1p1PK2/2R5 w - -|d5a2 a3c1 a2b3 c1e3 f2e3 c2c1q|999|fnp
1EWZX|8/8/4Q1Np/8/P5q1/2K4k/2B2r2/8 w - -|e6e3 f2f3 e3f3 g4f3|999|hv
18eLy|8/8/4k3/4Np1P/p4K2/P7/8/1b6 w - -|f4g5 e6e5 h5h6 f5f4|999|fv
00XL2|2kr3r/ppp3pp/6q1/3Pnp2/1PP1p3/7P/P2QNPP1/R4RK1 w - -|d2d4 e5f3 g1h1 f3d4|999|h
164xm|r1bq1bk1/1p1n2pr/p1p1pnNp/8/3P4/3B4/PPP1QPPP/R1B1K2R b KQ -|f8d6 e2e6|1000|ay
15e29|5b1k/1p5p/5Q2/p2p4/3P4/1P2P1P1/Pq5P/6K1 b - -|f8g7 f6d8 g7f8 d8f8|1000|b
1DX9S|2R5/pQ6/P4kp1/2p2Pqp/2Pp4/3P3K/7P/8 w - -|c8c7 g5g4|1000|a
0ABXE|6k1/p5p1/8/3p1Q1N/P2P2Pp/4q1bP/4r3/5RK1 w - -|g1h1 e2h2|1000|a
0qis2|r4rk1/3qppbp/p1p2np1/2p5/5P2/2NP1Q2/PPP3PP/R1B2RK1 w - -|c3a4 d7d4 c1e3 d4a4|1001|g
0W4Ad|r2r2k1/1pR3p1/4p2p/7Q/1q2p3/pP2P2P/P4PP1/5RK1 b - -|d8d2 h5f7 g8h8 f7g7|1001|by
0Vjzs|3r2k1/1p5p/6p1/pPq2p2/P2p3P/1P1B1RP1/5P2/5RK1 b - -|c5c3 d3c4 g8f8 f3c3|1002|j
0sIai|4r2k/ppb4p/6p1/n2p4/3P1q2/2P2P1P/P5QP/R5RK w - -|g2g4 f4h2|1002|ay
1b2uI|7k/6p1/3Q2p1/2p1p3/P1P3qP/2B2p2/3P1P1P/1R4K1 w - -|g1f1 g4g2 f1e1 g2g1|1002|b
0JqWW|1n1qk1nr/1p1b2pp/2p2p2/rP1pp3/1Q6/B3PN2/2PP1PPP/R3KB1R b KQk -|c6b5 b4f8|1002|a
1Of3o|3R1bk1/5pp1/4p2p/4P3/8/pNnQ2PP/5q2/7K b - -|c3e2 d8f8 g8f8 d3d8|1002|bmp
11BZ1|2Q4r/pp2bk1p/1q2p1p1/3p4/4n3/P7/1P1B1PPP/4KB1R w K -|c8h8 b6f2 e1d1 f2d2|1003|bx
12Kol|B1bq1rk1/p3np1p/1p2p1p1/2ppb3/3n4/2NPB1P1/PPPQNP1P/R4RK1 w - -|e3h6 d4f3 g1g2 f3d2|1003|g
1YVoY|r4r1k/ppp3pp/3pP3/2b3N1/2q2p2/7P/P3BpP1/RQ3K1R b - -|c4d5 b1h7|1003|ay
1cDnO|1k6/1pp5/p2b2Q1/4p3/4P1K1/8/Pr6/8 b - -|b2a2 g6g8 b8a7 g8a2|1003|g
1jDPH|r1b3k1/5pp1/p2q1n1p/2nP4/p1P2NN1/8/2B2PPP/R3Q1K1 b - -|f6g4 e1e8 d6f8 c2h7 g8h7 e8f8|1003|oy
02LIr|1k6/1p6/6p1/2q1P2p/4Q1n1/1P4P1/P1P4P/4R1K1 w - -|g1g2 c5f2 g2h3 f2h2|1004|b
0TRDE|r1b1kb1r/pp2pp1p/2p2np1/2P3N1/8/1B2B2q/PP3P1P/R2QK1R1 b Qkq -|h3h2 b3f7|1005|ax
00Pc8|rnb2r2/pp4k1/2p3pp/4Np2/2BP4/8/PP4PP/2KRR3 b - -|b8d7 e5d7 c8d7 e1e7 g7f6 e7d7|1005|gq
0iulo|4rrk1/pppq1pp1/1bn4p/4p3/1PN3n1/P2P1NPb/1BQ1PP1P/R3R1KB w - -|c2c3 b6f2|1005|ay
1HeWB|r3k2r/ppp2pp1/2pqb3/2b4p/4PPn1/3P4/PPP1B1PP/RNBQ1R1K w kq -|f4f5 d6h2|1005|ay
15MMj|r2qkb1r/pp2pppp/8/3nN3/2Qn4/8/PP3PPP/RNB2RK1 b kq -|d5b6 c4f7|1006|ax
0TUVH|7k/1b5p/p2q2r1/1p2Q3/6P1/P4P2/1P4PK/4R3 b - -|g6f6 e5d6 f6d6 e1e8 h8g7 e8e7 g7g8 e7b7|1006|gq
050wQ|r1b2rk1/p4ppp/1n6/1P2q3/4p1n1/1BN1P3/1P1NQPP1/R4R1K w - -|g2g3 e5h5 h1g1 h5h2|1006|by
1kyyf|r1b4r/pp2kp2/2p1p1pp/2P3P1/1PR1Nn1P/P3q3/4B3/3QK2R b K -|h6g5 d1d6 e7e8 e4f6|1007|b
0c0sR|8/5pkp/P1RR1pr1/8/8/5P1n/7P/7K w - -|d6d1 h3f2|1007|a
19ubY|6k1/6p1/4qR1p/Q1pnp2P/4n3/4P3/PPP5/1K1N4 b - -|e6f6 a5a8 g8h7 a8d5|1008|g
0RO6y|8/5p2/8/1p1pP3/1PrPk3/P2R4/4K3/8 w - -|e2d2 c4d4 d3d4 e4d4 e5e6 f7e6|1008|A
0pfEY|rn3Q2/1pp4R/3kqp2/p2p2p1/3P4/P1P2PP1/1P6/1K6 b - -|d6c6 f8c5|1009|a
1OJlQ|6rk/2R5/2pp3p/1p6/p1nPP2P/P1N2p2/1PP2Pr1/2K2R2 b - -|g2f2 f1f2 g8g1 c3d1|1010|f
10TVA|r1bqr3/n4kb1/2n1p1B1/p2pP3/1p1P4/2P5/P4PP1/RNBQK2R b KQ -|f7g6 d1h5|1010|a
0Ztz6|r5k1/pb3p2/1p1p3R/3P4/8/P2R4/KPP3P1/4r3 b - -|b7a6 d3g3 g8f8 h6h8 f8e7 h8a8|1011|i
02k1g|6k1/2R4p/6p1/5p2/4nP2/4NK2/r5PP/8 w - -|g2g4 a2f2|1011|a
1UiF4|8/5pkn/R7/4RKP1/4P1p1/1Q3P2/7q/8 w - -|f3g4 h2f2 b3f3 f2f3|1011|b
1Lvuf|6k1/2r4p/3Q2p1/2rP4/2pq4/5RP1/1PR3KP/8 b - -|d4d5 d6f8|1011|a
0XzVS|1RQr2k1/p1r2ppp/4p3/8/P1p5/2K5/5PPP/3R4 b - -|d8c8 d1d8 c8d8 b8d8|1012|bdtA
0bQht|r4rk1/ppp2ppp/2n2n2/2b2b2/3qpN2/1PNP2P1/PBP2PBP/R2QK2R w KQ -|c3a4 d4f2|1012|ax
0y0Tm|3r1r1k/6pp/p3Bb2/1p6/2pP4/4B3/PP3PPP/RN4K1 w - -|d4d5 f6b2 b1d2 b2a1|1012|l
0o2Iu|2k5/1p5p/p1p2pp1/8/P1P1bP1Q/2Pq3P/4rBP1/5RK1 b - -|d3c3 h4g4 c8c7 g4e2|1012|g
1H07s|8/2p3pk/3p3p/2r2p2/4p2P/5q2/2Q2P2/R2R1K2 w - -|c2e2 f3h1|1012|a
1Mv7E|r2q1rk1/1p1n1pp1/2p1p3/3pN3/3PnP1Q/pP1P1P2/P3N1PP/2R3RK w - -|h4d8 e4f2|1013|ae
0bLi1|r2qkb1r/pppnpp1p/5np1/6N1/2BP2b1/2N5/PPP2PPP/R1BQ1RK1 b kq -|g4d1 c4f7|1013|ax
0TQhf|4r1k1/4Rp2/2R2P2/p5p1/2P1b1Pb/8/P7/6K1 b - -|e8e7 c6c8 e7e8 c8e8 g8h7 e8e4|1013|g
1lQpV|6k1/1K1r1p1p/RP4p1/8/5P2/8/2r3P1/1R6 w - -|b7a8 c2c8|1013|aA
0wnaV|6rk/1pqbbBrp/p2p1p2/5p1Q/4PN2/5P2/PP1R3P/3R3K b - -|g8f8 f4g6 g7g6 f7g6|1013|hy
1apEZ|8/8/p5p1/6k1/5Q2/6K1/q6P/8 b - -|g5h5 f4h4|1014|aC
0C479|r3r1k1/1b1p2pp/p1p3n1/2q2p1Q/2P2P2/2NB4/PP4PP/R3R2K b - -|g6f4 e1e8 a8e8 h5e8|1014|y
00FH6|r6r/1q2bpk1/7p/p1p1pPpn/Pp2P1nP/1P1B1N2/2P3P1/2BRR1QK w - -|c1b2 h5g3|1014|a
0TEy9|r1bqk2r/ppp1nppp/2nb4/6N1/2B5/P7/1PQ2PPP/RNB2RK1 b kq -|e8g8 c2h7|1014|ay
1dx8h|1k1r3r/1p3R2/1np4p/5Q1P/8/5N2/PP2q3/1K5R w - -|h1e1 d8d1 e1d1 e2d1|1015|b
0PAWA|8/4rk1p/3p2p1/2rPbp2/p1B4Q/qP5P/P3R1P1/4R2K b - -|h7h5 e2e5 e7e5 e1e5 d6e5 d5d6|1015|jm
1bU6j|r2q3k/1bp1n1p1/p1n1B1r1/1p4B1/6Q1/P6P/1P3PP1/R4RK1 b - -|g6g5 g4h4 g5h5 h4h5|1015|bg
07T43|8/5Qpk/p6p/1p1Pp3/1qn1P3/4BP2/P5PP/2R3K1 w - -|c1c4 b4e1|1016|a
1Ovje|5r1k/2p3p1/6q1/B7/3P4/P5rp/5P2/R2Q1RK1 w - -|f2g3 g6g3 g1h1 g3g2|1016|b
1AM0q|4r1k1/2Q2pp1/1p4q1/3PP3/8/4B2p/PP4P1/5RK1 w - -|g2g3 g6g3 g1h1 g3g2|1016|bg
1UFvc|8/R4p2/2p1k1p1/8/3P1PP1/1r2K3/8/8 w - -|e3e4 f7f5 g4f5 g6f5|1016|bA
0DKug|r6r/p1pk1p2/2p1pq2/6p1/1b1Pn3/1QN1P1p1/PP3PPP/2R1KB1R w K -|b3b4 f6f2 e1d1 f2d2|1017|bx
0VzDC|8/7p/3k2pP/p4p2/1pPp1P2/1P4P1/P2K4/8 b - -|d6c5 d2d3 a5a4 b3a4 b4b3 a2b3|1017|wz
1XO8Y|r1b2r1k/1pqp1p1p/p1n1pp1Q/8/3NP3/P1P2P2/2P3PP/R3KB1R b KQ -|c7e5 h6f8|1017|afy
00WZO|8/1R2B3/5p2/1k2bP1p/p6r/5K2/8/8 b - -|b5c4 b7b4 c4d5 b4h4|1017|i
1SBHw|2r1kb1r/1p3p2/pq3Rpp/4p3/4P3/2N3NP/PPPQ2P1/2KR4 b k -|b6f6 d2d7|1017|a
1fo1J|rn1qkbnr/pp2pppp/2p3b1/8/3PN3/4Q3/PPP2PPP/R1B1KBNR b KQkq -|b8d7 e4d6|1018|aeh
1ZkRh|2r4r/1Q4k1/1n3p1p/5Pp1/1p1P1qPP/2P5/1P5N/4R1K1 b - -|f4c7 e1e7 c7e7 b7e7|1019|gt
0uP2Z|2rr1k2/1RP2p1p/p5p1/1p6/8/1P1p4/P4PPP/2R3K1 b - -|d8d7 b7b8 d7c7 b8c8 c7c8 c1c8|1019|tA
1jajz|2Q5/2p2pk1/p1p1r1pN/4p1Pp/4P3/1P3P1P/P1P2K2/2q5 b - -|c1g5 c8g8 g7f6 g8f7|1019|b
1CSG8|5q2/6p1/p6p/6k1/4B1P1/4R1KP/8/8 b - -|a6a5 h3h4 g5f6 e3f3 f6e7 f3f8|1019|i
1KbWH|8/5pk1/7p/r4R1P/3K2P1/5P2/8/8 b - -|a5f5 g4f5 g7f6 d4e4 f6e7 e4e5|1020|vw
1iVgW|5R2/p4P2/3kb2r/b1nN4/P1P5/7P/6P1/7K b - -|e6d5 f8d8 a5d8 f7f8q|1020|nq
1Noye|2R3k1/p4pp1/7p/8/1P3Q2/P6P/6PK/3rq3 b - -|g8h7 f4f5 g7g6 f5f7|1020|b
01Pkt|8/p6p/6p1/1P2p3/Pk6/4KP2/6PP/8 w - -|e3e4 b4a4 e4e5 a4b5 f3f4 a7a5|1021|vz
0JFWi|2kr3r/2p5/3p3b/1Q2p2p/4P1qP/3R1nB1/PPP2P2/1K5R b - -|d8d7 b5a6 c8d8 a6a8 d8e7 a8h8|1021|i
0K2wp|r1b1q2r/pp2nkQ1/1bn1N3/3pPp2/3P3P/2P5/P4PP1/RNB1K2R b KQ -|f7e6 g7f6 e6d7 f6d6|1021|b
0IfsA|8/7p/6pk/8/2b1p2B/4P1PP/5P2/6K1 w - -|g1g2 g6g5 g3g4 g5h4|1022|lB
1PVkw|8/4R1p1/7p/2K2k2/P7/5r2/8/8 b - -|g7g5 e7f7 f5g4 f7f3 g4f3 a4a5 f3f2 a5a6 g5g4 a6a7 g4g3 a7a8q|1022|nuA
1cOer|1k1r3r/p3bp1p/2p5/q7/1p6/2N1PQP1/PP2KPnP/R1B3NR w - -|c3e4 a5b5|1022|a
1Yhc8|rnbk1b1r/ppp2P1p/3p2p1/3Q4/7q/2P5/PPP3PP/R1B2R1K b - -|b8c6 c1g5 h4g5 d5g5|1022|g
0HBGL|r3k2r/2p2pb1/pp1p3p/3Pp1p1/2P1Pnn1/1PN1B1Pq/P1QN1P1P/1R4RK w kq -|g3f4 h3h2|1022|ay
1dn6m|r3kr2/ppp5/2n1B2p/2b5/7B/8/P5PP/qN1Q3K b q -|a1d4 d1h5 f8f7 h5f7|1023|bx
0cw5p|2r2rk1/1b2qpp1/pp6/3p2R1/3p1n2/P1P5/1PQ1B2P/6RK b - -|d4c3 g5g7 g8h8 g7h7|1023|by
0ew3Q|r2q3r/1bpnbQpk/p3Bn1p/1p6/3P1B2/2N5/PPP2PPP/R4RK1 b - -|d8f8 e6f5|1023|a
1eu62|5k2/1p4pp/p7/2b1r2n/8/2N5/PPP3PP/R1B4K w - -|c1d2 h5g3 h2g3 e5h5|1024|bmq
0ky2U|4r3/1pp1kp2/1b2P2Q/5p2/2q2P2/r5P1/4R1P1/3R1K2 b - -|a3e3 d1d7|1024|a
1Jf89|1r4k1/b4pp1/P6p/5q2/4N3/3B1PPb/1rP2Q1P/R3R2K w - -|f2a7 f5f3 h1g1 f3g2|1024|b
0tJvY|2kQr3/ppp2pp1/1b5p/n4N1P/5PP1/P3P3/KPq5/3R2R1 b - -|e8d8 f5e7 c8b8 d1d8|1024|bdo
19UzY|4r1k1/5ppp/2p5/p7/P7/1Q3R1P/6PK/5q2 b - -|f1e2 b3f7 g8h8 f7f8 e8f8 f3f8|1024|cdm
0ih6l|rn1q1bkr/pp2p2p/2p3p1/4Q3/3P4/2N5/PPP3PP/R1B2RK1 b - -|f8g7 e5e6|1024|a
02U15|3rkbnr/pp1b1ppp/2n5/2pBP3/4NP2/5N2/PP4PP/R1B1K2R b KQk -|g8e7 e4d6|1025|ae
0j2CC|r2qkb1r/1p1b1ppp/p1pp4/3N4/3QP3/4B3/PPP2PPP/R3K2R w KQkq -|d5b6 c6c5 d4c3 d8b6|1025|s
1M8Ku|rn2kb1r/pp3ppp/2p1p3/4Pb2/3PP2q/2P5/PP4PP/R1BQKBNR w KQkq -|g2g3 h4e4 e1f2 e4h1|1025|g
0XcDb|8/7p/5kp1/4p3/4P2P/5PK1/8/8 w - -|g3g4 h7h5 g4g3 g6g5|1025|z
14ZpC|8/8/1p2bk2/8/1P3P2/5BKp/8/8 b - -|f6f5 f3g4 f5e4 g4e6|1026|ioB
0yxDm|8/8/1pk5/p1p5/P1P1p3/1P2PrpK/4R3/8 b - -|f3f2 e2f2 g3f2 h3g2 c6d6 g2f2|1026|A
1KmUC|7K/2B5/1p4P1/3bQ3/2kp4/5r2/8/8 w - -|g6g7 f3h3 e5h5 h3h5|1026|b
0vQcy|2rqkb1r/3bpppp/8/1p6/1pRPN3/5N2/PP2QPPP/4KB1R b Kk -|b5c4 e4d6|1027|aeh
0VSZe|8/p7/1pR2R1p/5p2/1P4kP/P1P5/3n1PPK/3r4 w - -|g2g3 d2f3 h2g2 d1g1|1027|b
068L3|r1bqr1k1/pp3ppp/2nb4/1Bpn2B1/8/3P1N2/PPPK1PPP/R2Q3R w - -|g5d8 d6f4|1027|a
1mP33|4QRqk/1p5p/p3b3/3pn3/8/7P/P1r3P1/6K1 b - -|g8f8 e8f8 e6g8 f8f6|1027|bf
0O3cJ|r2q1rk1/1b2bpp1/p1n1p2p/3p4/3P1PnB/2PBPN2/3N2PP/R2Q2RK w - -|h4e7 g4f2|1028|ae
1bPY0|8/2k2p2/3p4/1K1PPp1p/5P1P/8/8/8 w - -|b5a6 d6e5 f4e5 f5f4 a6b5 f4f3|1028|uz
0mGbP|2k2bnr/ppp3pp/2P5/4pp1q/6b1/2P2N2/PP2BPPP/RNBR2K1 b - -|b7c6 e2a6 c8b8 d1d8|1028|b
0v6s9|r5k1/2p2ppp/8/4P3/qPpP2PP/2P2Q2/1p1K4/rR3R2 b - -|a1b1 f3f7 g8h8 f7f8 a8f8 f1f8|1028|cdm
0Dq0T|5rk1/r1p2pp1/1nq2nNp/8/1b2p3/PBN1B3/1P3PPP/2KR3R b - -|b4c3 g6e7 g8h7 e7c6|1028|g
0HkM4|8/p5pk/5pp1/3Bp3/3b4/1P3KP1/2r2P1P/5R2 b - -|g6g5 d5e4 g7g6 e4c2|1028|g
1QPMl|3r2k1/5pp1/p6p/2p5/2R1P3/1P2Q3/P4PPP/q5K1 w - -|c4c1 d8d1 c1d1 a1d1 e3e1 d1e1|1029|ct
0uzFz|8/p7/1pk2p2/8/PKP1P1Bp/1P6/1b4P1/8 w - -|g4f3 a7a5|1029|aB
15A8C|r1b1q1k1/p4r1p/5R1p/1pb1p1N1/8/1QPB2P1/PP5P/R6K b - -|c8b7 d3e4 b7e4 g5e4|1029|hv
0LILo|r4rk1/p1b2ppp/1p1q1n2/3Pn3/8/P1N1BN2/5PPP/2RQ1RK1 w - -|c3b5 e5f3 g2f3 d6h2|1029|bjy
0nOAY|rnb1r1k1/pp3ppp/2pb4/3p4/3P2Pq/2N1B2P/PPPQNPR1/2K4R b - -|b8d7 e3g5 h4g5 d2g5|1030|l
1X2ac|6k1/1ppbQppp/p2p4/3P4/2PB4/1q1B4/6PP/6K1 b - -|b3d3 e7d8 d7e8 d8e8|1030|bg
0Iu3j|2r1r3/5pk1/4p1p1/1p1p3p/p1nP3q/P1P2Q1P/1P3PP1/1RB1R1K1 b - -|h4f6 c1h6 g7h6 f3f6|1030|o
13R2f|r1k5/pR6/7R/3p4/P1nP4/2PK1P2/6rP/8 w - -|b7e7 g2d2|1031|a
0cTqr|2k1r3/ppp2R2/7p/4q1p1/8/7P/PPP3P1/1K1Q4 b - -|e5g3 d1d7 c8b8 d7e8|1031|bg
15lLp|r5k1/pp3r1p/n2p1pQ1/3Pp3/4P3/2NB1P1R/PP3q2/2K4R b - -|h7g6 h3h8 g8g7 h1h7|1031|by
1RkHG|5rk1/pp3pp1/2p5/q2rR2p/P6P/1P3QP1/2P2P2/4R1K1 w - -|e5d5 a5e1 g1g2 c6d5|1032|fr
1SHjH|1Rr5/2r2ppk/2p4p/Q1Pp1q2/3P4/7P/5PP1/1R4K1 w - -|b8c8 f5b1 g1h2 c7c8|1032|fr
060cY|r1b1k1nr/ppn4p/5p2/8/8/2P1PN2/PP1B1KPP/RN1q1B1R b kq -|c8g4 f1b5 c7b5 h1d1|1032|j
0QIEQ|3r1q1k/pp3p1p/5p2/2b5/5Pn1/2Q1PP2/PP5P/R4R1K b - -|g4e3 c3f6 f8g7 f6d8|1032|o
0hFkj|8/kpr5/p7/3BQ1pp/4P3/4b1PK/3r3P/8 w - -|e5c7 g5g4 h3h4 d2h2|1033|bo
0lwKK|2r3k1/1p4pp/p2Bp3/3pn3/P2b4/1P5Q/5qPP/5RK1 w - -|f1f2 c8c1|1033|ah
0J22w|2r3k1/1b3pp1/p6p/1p2Pp2/1PpP1P1b/P1Q1B1N1/q5PR/6K1 w - -|h2h4 a2g2|1034|ay
15fZk|r3r1k1/ppp3pp/2p2p2/4B3/2PP2Q1/2q5/P1P1RPPP/4R1K1 w - -|e5f6 c3e1 e2e1 e8e1|1035|bdt
03U5L|r1b1k2N/pppp2pp/2n5/3Qp3/2B5/8/PPP4P/RNB1q1Kn w q -|c4f1 e1f2 g1h1 f2f1|1035|boy
0mP1c|6r1/p1p5/1p1pkB1q/8/2PPp3/P1P1P3/1K4PR/5Q2 b - -|h6h2 d4d5 e6f7 f6e5 f7e8 e5h2|1035|j
0y4zn|8/8/4Pkp1/7p/5P1P/5K2/8/8 w - -|f4f5 g6f5 e6e7 f6e7|1035|z
0EVvX|8/7r/2Q5/k2Pp3/4P3/4q3/P5PP/6RK w - -|h2h3 h7h3 g2h3 e3h3|1035|bm
1ivKk|5r1k/3R1Q1p/6pP/p3p2r/8/2P5/P5P1/6K1 b - -|f8f7 d7d8 f7f8 d8f8|1035|bA
1euRW|3Q4/4Qpk1/1p2r1pp/7q/8/6P1/PP4P1/6K1 w - -|e7d7 e6e1 g1f2 h5e2|1036|b
0p0QK|4Qb1r/ppqk1bp1/2pp2Bp/8/7B/2P5/PP3PPP/3RK2R b K -|f7e8 g6f5|1036|a
0pSaN|4r1k1/1qp2ppp/p5r1/8/2B2Q2/B1NP1b1P/2P2P1K/6R1 b - -|g6g1 f4f7 g8h8 f7e8|1036|bdg
0cpQv|5b2/5Pk1/p1rpN1p1/1p6/1P2PB2/8/5KP1/8 b - -|g7f7 e6d8 f7e8 d8c6|1036|g
1YSiW|4kb1r/5pp1/pQ1p1n1p/3Pp3/1p4PP/1N3P2/PP5q/K1R5 b k -|f6d7 c1c8 e8e7 b6d8|1036|b
0v6Wr|6k1/4Qppp/1pq5/8/P2P4/4P1BP/5Pb1/6K1 b - -|g2h3 e7d8 c6e8 d8e8|1037|b
1U2H1|r5k1/2p2ppp/1p2p3/r3P3/2P2P1Q/P2p4/1PnN3P/R2K2Nb w - -|a1c1 c2e3 d1e1 e3g2 e1f2 g2h4|1037|gy
1GP9x|r3k2r/1bp2pb1/pn2p1p1/4P1Bp/qn2NP1P/3B4/1PPQN1P1/2KR3R w kq -|e2c3 a4a1 c3b1 b4a2|1038|be
07Uaj|8/6pp/1p3r1k/4p3/4Q3/2q1p2P/4B1K1/8 b - -|c3d2 e4h4 h6g6 h4h5|1038|b
1iSk6|3r4/Qp3p1k/2p4p/8/4pbr1/1KP5/PP6/5R2 w - -|a7b7 d8b8 b7b8 f4b8|1038|h
07QDy|4r1r1/pp3p1k/5p1p/6q1/8/P1P2R2/5PPQ/4R1K1 w - -|e1e8 g5c1 e8e1 c1e1|1038|b
1LHxA|r4rk1/2p2ppp/p3b3/1P1p4/6n1/1B1P1P2/1PP3Pq/RNBQR1K1 w - -|g1f1 h2h1 f1e2 h1g2|1039|bo
0vAFG|1kq5/p1b5/2p5/2P1pKp1/1P6/2Q1P3/8/3R4 w - -|f5e4 c8g4 e4d3 g4d1|1039|g
1Svga|5k2/1p3Pp1/p3P3/8/3P1N2/8/PK1n4/4r3 b - -|g7g5 f4g6 f8g7 f7f8q|1040|n
1DNsJ|r4rk1/p1p2pp1/2p1b2p/8/8/2qB1Q2/P1P2PPP/R4RK1 b - -|e6d5 d3h7 g8h7 f3c3|1041|j
0jRnE|3r1rk1/p6p/1p3P2/4K3/PP6/6RP/3p4/8 b - -|g8f7 g3g7 f7e8 g7e7|1041|bA
0maJp|5r1k/1q4p1/p2P4/1p6/7p/P2Q2PP/1P6/3R3K w - -|h1h2 f8f2 h2g1 b7g2|1041|b
00piA|r3r1k1/pp3pp1/2p2q1p/3pP3/P3bP2/2P1N1P1/1P1Q1K1P/R3R3 b - -|e8e5 e3g4 f6f5 g4e5|1041|g
1O6uU|rn2kb1r/pQpqpppp/5n2/6N1/4p3/2N5/PPPP1PPP/R1B1K2R b KQkq -|d7c6 b7c8|1042|a
1Yxpq|3r2k1/Q4p1p/6p1/1p1q4/8/1P1p2P1/P4P1P/3R1K2 w - -|a7e3 d5h1|1042|a
0roO7|r5k1/pp2rpp1/2p3bp/3pPP2/6Q1/1Bq5/P1P3PP/R3R1K1 b - -|g6h7 f5f6 g7g5 f6e7|1042|n
1WBPF|4r1k1/5pp1/p1p4p/1p1q4/P2P4/2P3P1/2Q2P1P/1R4K1 w - -|c2b3 e8e1 b1e1 d5b3|1042|o
0uO9Q|4r2k/pp4pp/8/4B3/3PQ3/2P5/PP4PK/3q4 b - -|e8e6 e5g7 h8g7 e4e6|1042|j
1LhNg|2kr2r1/5pPp/2p1b3/1P6/8/6Q1/1Pp2PPP/q4RK1 w - -|f1a1 d8d1 a1d1 c2d1q|1043|bdn
0r2vA|1R6/8/8/8/P3p3/1Pk5/1r6/3K4 b - -|b2b3 b8b3 c3b3 a4a5|1043|vA
1PLD3|1k1r3r/1N3pp1/4p2p/8/2R5/R5P1/1pP1nPP1/1K6 b - -|b8b7 a3b3 b7a6 c4a4|1043|b
0YwWD|2R5/3r2pk/3b3p/5p2/1p2r3/4NQPK/1P1q3P/2R5 b - -|d2e3 f3f5 g7g6 f5d7|1043|g
0K6ik|R3r3/4rpkp/1N6/K1N3Pp/1P5P/2P5/3Rb3/8 w - -|a8e8 e7a7 c5a6 a7a6|1043|b
0E5J3|3Q4/1b4pk/p3p2p/3qBp2/8/P6P/1P3PP1/6K1 w - -|d8c7 d5g2|1044|a
0Yv7A|8/8/5R1p/6pk/2r5/7P/6PK/8 b - -|c4f4 g2g4 f4g4 h3g4|1046|A
1Nwse|2kr1b1r/ppp2ppp/1n3q2/2n5/3Np3/1NQ1P2P/PPP2PPB/2KR3R b - -|c5a4 c3c7|1046|a
0a3yc|k5r1/p3R3/3p4/2p5/P3P3/8/3r2P1/1R5K w - -|b1g1 g8h8 e7h7 h8h7|1046|bA
1dKZM|R7/4B3/1k6/7p/P6P/4P1Pb/4Kp1r/8 w - -|a8f8 f2f1q|1046|ajn
0TkqK|rn2k1nr/pp3ppp/4p1b1/4P1q1/2pP2Pb/2P2P2/PB2K2P/RN1Q1BNR w kq -|b1d2 g6d3|1046|a
0KhfO|3r1r1k/p1Q2B1p/1p4p1/8/3q4/8/P4PPP/4R1K1 b - -|d4d2 c7e5|1046|a
0jEXO|q4k2/1r4bQ/6R1/2p1p1N1/p1P5/3P2P1/5P2/6K1 w - -|g6g7 b7b1 g1h2 b1h1|1046|b
02AKn|7k/p4Qqp/3b2p1/3B4/8/5R2/PP3PPK/2r5 w - -|g2g3 g7h6 h2g2 h6h1|1046|b
1W0W0|8/5R2/3p2rk/8/1Pp5/P6P/2Q3PK/4q3 w - -|c2c4 e1g3 h2g1 g3g2|1047|b
1dF18|3kr3/2pp1Q2/1p3p2/pP1Bb3/4P3/P3q2r/2R1N1P1/5R1K w - -|g2h3 e3h3 h1g1 h3h2|1047|bg
0AKXX|r1bqkb1r/pp2nppp/2n1p3/1B6/3QN3/5N2/PPP2PPP/R1B1K2R b KQkq -|c8d7 e4d6|1048|ae
1J8SZ|2kr3r/Np2b1pp/1n3p1n/2pP4/2B5/5NBP/PPb3P1/R4RK1 b - -|c8d7 c4b5|1048|a
02zIn|2rR1Q2/2r2p1k/4bBpp/1p5q/8/8/P4PPP/5RK1 b - -|c8d8 f8g7|1048|a
1JUe9|4r1k1/ppq3pp/2p1rb2/2Pn4/3PN1QP/1PB3P1/P7/3RR1K1 b - -|d5c3 e4f6 e6f6 e1e8|1048|hjy
0OI5z|r3kb1r/pp2pppp/2n2n2/1N5b/5B2/1N2PP2/PP4PP/3RKB1R b Kkq -|a8d8 b5c7|1048|a
1O4JU|1k4rr/pp6/1qp2pn1/4p2N/PP5P/2PPPQP1/6K1/3R1R2 w - -|h5f6 g6h4 g2f2 h4f3 f6d7 b8c7|1048|h
1bCXC|b5k1/Q4pp1/p5np/1p3q2/4r3/1P4P1/P3RP1P/4R1K1 b - -|e4e2 a7a8 g8h7 e1e2|1049|fr
1DJaa|6k1/pb3p2/7p/4r1pQ/8/1N5n/PP4PP/1B1R2qK w - -|d1g1 h3f2|1050|ae
1LCpW|2r2rk1/1b2qpp1/pn2p2p/3nP3/1p1PN3/2pQ1N2/PPB2PPP/2R1R1K1 b - -|d5f4 e4f6 g7f6 d3h7|1050|bmqy
0GXxj|8/8/3k4/1KR5/8/P2p4/1PPr4/8 w - -|c2d3 d2b2 b5c4 b2c2 c4b4 c2c5|1050|A
00yIS|3r3k/p5p1/5q1p/8/P1b5/4Q1RP/6BK/8 b - -|d8d3 e3e8 c4g8 g3d3|1050|jo
0AiO7|r7/p3Q3/kppp4/2n2P1q/2P2Bp1/2P1N3/P2K1P2/R7 w - -|e7d6 c5e4 d2c2 e4d6|1051|g
1XW2q|6k1/5pp1/p3P3/1p1nQ3/2r5/P5PP/1P3q2/3R3K b - -|d5e3 d1d8 g8h7 e5h5|1051|b
0qEZC|2rq3r/1p3p2/p2p3k/6Rb/3QPnNP/P7/1PP2P1R/2K5 b - -|h5g4 d4g7|1051|a
0m0oG|r1b1kb1r/pp1pqp1p/2p5/4n1p1/2P2B2/1PN4P/P3PPP1/R2QKB1R w KQkq -|f4d2 e5d3|1052|aeh
0LN8Y|r2qk2r/ppp2ppp/8/2bQ4/4n1b1/1BP2P2/PP3P1P/RNB2RK1 b kq -|g4f3 d5f7|1052|ax
1m7eI|r2qrbk1/1b1n1p1n/pp2p3/3pN2Q/3P4/1BN4P/PPP2PP1/4RRK1 b - -|f8g7 h5f7 g8h8 e5g6|1052|by
1OKDP|8/4k3/5ppp/3K3P/5PP1/8/8/8 b - -|g6g5 f4g5 f6g5 d5e5 e7f7 e5f5|1053|wz
0zehN|2r1R1k1/1pq3p1/p6p/3pQB2/1Pr5/P6P/2P2PP1/6K1 b - -|g8f7 e5e6|1053|a
1cK8h|6rr/4qpk1/3p4/1B1Pp3/p5Q1/P1P5/1P3b2/1K3R2 b - -|g7h6 f1h1 e7h4 h1h4 f2h4 g4h4|1054|y
0ukTW|2r5/k6p/P3pp2/1P1p3b/5P2/4P2P/3K2P1/R7 b - -|c8c5 b5b6 a7b6 a6a7|1054|n
0OD3F|5k2/2p3p1/1pPb3p/1P3q2/2Q5/8/5PP1/4R1K1 w - -|e1e3 f5b1 c4f1 d6h2 g1h2 b1f1|1055|o
1hod3|8/p6p/1p2k3/2p2pK1/2Pr1P2/1P6/P6R/8 b - -|d4d7 h2h6 e6e7 h6h7|1056|sA
0bd00|2r1k2r/1p2p1bp/p2pp1p1/2n1P3/3BNP2/8/qPPQ2PP/2KR1B1R w k -|e4c3 a2a1 c3b1 c5b3|1057|beh
1c6dV|r2qk2r/ppp2pQp/3p1n2/4p3/1bB1P3/2NP3P/PP1B1PP1/n2K3R b kq -|h8g8 g7f7|1057|ax
1FdrL|rn1qkb1r/pp2pppp/5n2/4N3/2B2Nb1/8/PPQP1PPP/R1B1K2R b KQkq -|b8c6 c4f7|1057|ax
0OElv|3r2k1/p4ppp/1bp2q2/8/1P3B2/PQ2P2P/3r1PP1/R2R2K1 w - -|d1d2 f6a1 g1h2 d8d2|1057|fr
0Ef1B|8/8/3N4/2p5/2PkP1P1/p4R1B/6PK/r3r3 w - -|f3a3 e1h1 h2g3 a1a3|1057|r
13TZJ|2r2rk1/1p3ppp/pn2p3/3p4/3P2N1/q1PQ2RP/2P2PP1/5RK1 b - -|b6a4 g4f6 g8h8 d3h7|1057|bhy
0hEmB|8/8/1R3Pk1/5P2/1p4n1/8/6K1/1r6 b - -|g6f5 f6f7 f5g5 f7f8q|1057|n
0emL6|8/8/3p2p1/1R1k1p1p/1p1r1P1P/4K1P1/8/8 b - -|d5c4 b5b4 c4b4 e3d4 d6d5 d4d5|1057|oA
0LCbJ|8/pp3p1p/6p1/2P5/PPk5/R5P1/3Kp3/3b4 w - -|a3f3 e2e1q d2e1 d1f3|1057|jn
0yz5v|5rk1/p1r2ppp/R7/8/1n3P2/6P1/PPP1N2P/2K4R w - -|a6a3 c7c2 c1b1 c2e2|1058|g
0mHXf|3r4/7b/p4k2/1p2R3/1P3p2/P2p1K2/3R2P1/8 w - -|f3f4 d8d4 f4e3 f6e5|1059|o
1XUvd|8/1K6/8/p2B4/Pk6/8/7p/8 w - -|d5h1 b4a4 b7c6 a4b4 h1d5 a5a4|1060|vB
0n5Ka|r4r1k/1Q2N1pp/p3Nn2/2p1n3/4p3/PP2p1P1/KBq4P/5B1R b - -|f8b8 e7g6 h7g6 b7g7|1060|bjmy
0h6dR|6Q1/1p2k1P1/p7/P2p1r2/3BpP2/1P2P1R1/7K/5q2 w - -|g3g2 f5h5 h2g3 f1f3|1060|b
0IvFS|r3rn2/pp2qpk1/2p1b1p1/5pQN/3P4/2PB4/PP3PP1/R4RK1 b - -|g7h8 g5h6 f8h7 h6g7|1060|by
0cYy8|2bQ4/ppp2pk1/3nq1pp/3N4/2P5/PP4P1/5PBP/6K1 w - -|d5c7 e6e1 g2f1 c8h3|1061|hq
1Qt8o|5r2/1pk2q1p/p1n1b1p1/4p1B1/2PbN3/6Q1/PP4PP/3R1B1K w - -|h2h3 f7f1 d1f1 f8f1 h1h2 d4g1|1061|y
1Qr4h|8/8/5p2/1p1kp3/6Pp/1PPK3P/8/8 b - -|e5e4 d3e3 d5e5 c3c4 b5c4 b3c4|1062|vwz
1Oe7H|5r1k/p1Q3Rp/1p2q1pP/5b2/3pp3/8/PP1N4/K7 b - -|g6g5 g7h7 f5h7 c7g7|1062|bmq
04CtU|rn2k2r/pp1q1ppp/3bbn2/2pp2N1/8/6P1/PPPP1PBP/RNBQR1K1 w kq -|g2d5 f6d5 g5e6 f7e6|1062|f
1Apfa|r4Rk1/1p2p1b1/n1p1P1Qp/p7/8/P1q4P/6P1/5R1K b - -|a8f8 f1f8 g8f8 g6f7|1062|bhp
028b4|r1b2rk1/p4pp1/1bp1p2p/4N3/1PPq4/P2B3P/5PP1/R2QK2R w KQ -|e5c6 d4f2|1063|ax
0LD6t|2k1r2r/p1p2pp1/2p5/7p/3Pn1b1/2P1qN1P/P1P3PB/R3QR1K b - -|g4f3 e1e3 e4g3 h2g3|1063|f
16cNn|5r2/1p3bk1/5p2/pP2p3/P1P1Pq1p/3Q1P2/5BP1/5K1R w - -|h1h4 f4c1 f2e1 f7c4 d3c4 c1c4|1063|h
0Zo08|r2qk2r/p4pp1/1p6/2bpPn2/8/8/PP4PP/RN1Q1R1K w kq -|f1f5 h8h2 h1h2 d8h4|1063|bmpy
0R46M|8/p7/3p2p1/2p1k1P1/1pP2p1P/1P3P2/P2K4/8 b - -|e5d4 h4h5 g6h5 g5g6 d4e5 g6g7|1063|nz
0FVHD|8/8/p1p5/1p1pP1pp/1P1P4/2Pk1r1P/R4P2/6K1 b - -|d3c3 a2a3 c3d4 a3f3|1063|iA
06v4c|2kr1b1r/1p3p2/pq1p1p2/3bp2p/2B1P3/1P3P2/1PPQ2PP/2KR2R1 w - -|c4d5 f8h6 d2h6 h8h6|1064|h
17URc|2k5/2n5/4q3/4Pr1P/6Q1/8/6P1/1R5K w - -|b1e1 f5f1 e1f1 e6g4|1064|j
1ly0a|r2q1r1k/ppp1p1b1/2n2pQp/5P2/2BP4/2P4R/PP4PP/2K1R3 b - -|d8e8 h3h6 g7h6 g6h6|1064|by
0Zz8I|2r2k1r/1p6/p1p2n2/2P1R3/3P1q1p/8/PPQ2PP1/3R3K b - -|f6g4 e5f5 f8g7 f5f4|1064|g
1CFjf|8/8/8/8/3K4/1kp4r/1p2R3/1B6 w - -|e2e3 h3e3 d4e3 c3c2 b1c2 b3c2|1065|ln
0wIxO|8/8/8/p1p3kp/1pP5/1P3KP1/P7/8 w - -|f3e4 g5g4 e4d5 g4g3 d5c5 h5h4 c5b5 h4h3|1065|uz
0L6Te|r3r1k1/pR3ppp/2pqp3/3p4/3N4/2P2Q2/P4PPP/5K2 b - -|c6c5 f3f7 g8h8 f7g7|1065|by
05Pzc|rnb2rk1/pp4pp/2p5/3p1p2/3Pn2q/2NBPP2/PP4Pb/R1BQRNK1 w - -|f1h2 h4f2 g1h1 e4g3|1065|by
1Nt9U|4k3/KP2P3/5p2/5r1p/5P1P/8/8/8 b - -|f5a5 a7b6 a5a1 b7b8q|1065|nA
1QODB|8/2p1k3/6p1/R7/P1P2K1r/1P6/8/8 w - -|f4g5 h4h5 g5f4 h5a5|1065|iA
1ieBa|r1bqr1k1/1p2bp1p/p3p1pB/4Qn2/6N1/P2B4/1P3PPP/R4RK1 b - -|f5h6 g4h6 g8f8 e5h8|1065|by
1KpcI|r1b2rk1/3p1ppp/p1p5/6q1/2B1PR2/2P5/P1P3PP/R2Q2K1 w - -|d1f3 g5c5 f3f2 c5c4|1065|g
1XpT4|r2q1rk1/pbp2ppp/1pnb4/1B6/4n3/5N2/PPP2PPP/RNBQR1K1 w - -|e1e4 d6h2 g1h2 d8d1|1065|jy
0RcSk|3r2k1/2R3pp/3r1p2/3p3q/3Q2n1/1P2Pp2/PB3PP1/2R3K1 w - -|g2f3 h5h2 g1f1 h2f2|1065|b
1KgEj|1r4k1/1P3p1p/2r5/4p3/5p2/8/5PPP/RR4K1 b - -|c6c7 a1a8 c7b7 a8b8 b7b8 b1b8|1066|tA
1BDQT|2kr1b1r/p1p2ppp/1pb1p3/8/2P3q1/3B1N2/PP3PPP/R1BQ1RK1 w - -|d1e2 c6f3 e2f3 g4f3 g2f3 d8d3|1066|hk
0lCgN|r4r1k/p3pp2/1pn4P/2pq2B1/6Q1/2PP4/P4PP1/bN2R1K1 b - -|c6e5 g5f6 e7f6 g4g7|1067|bmqy
0fwvU|8/8/2bK2k1/p5P1/8/8/8/8 w - -|d6c6 a5a4 c6c5 a4a3 c5b4 a3a2|1067|nuz
0660Y|3r3k/3P2pp/4Q1p1/1pp5/3p1q2/pP1P3P/P1P3B1/6K1 b - -|f4c7 e6e8 d8e8 d7e8q|1068|bdn
0HoGu|1b3rk1/3Q2p1/p1p1p2p/2p1P3/2P1P2q/7P/P1B3P1/1R5K b - -|b8e5 d7e6 g8h8 e6e5|1068|g
1LbOE|5r2/5pk1/7p/3PN1p1/5p2/1P3Q2/r4qb1/2R3RK w - -|f3g2 f2h4 g2h2 a2h2|1068|b
1Rrii|6rr/ppp5/8/8/2K2k2/3B2pp/2P4R/5R2 b - -|f4e3 h2e2|1068|a
0XXHO|r1b1k2r/pp1p2pp/1qn5/8/6n1/2NBBN2/PPP2KPP/R2Q3R w kq -|f2g1 b6e3 g1f1 e3f2|1069|bfy
0SLq4|2rr3k/p3q1pp/b4p2/3Bp3/4Q2N/2p3P1/P3P2P/3R2K1 b - -|c3c2 h4g6 h7g6 e4h4|1070|bmqy
0m8gu|1r5k/3R3p/p5p1/8/2BPp3/r1n5/5PPP/R5K1 w - -|a1a3 b8b1 c4f1 c3e2 g1h1 b1f1|1070|cdho
1HLsX|8/8/4k2K/8/8/p2N4/8/8 w - -|h6g5 a3a2 d3c5 e6d5 c5b3 d5c4|1070|nvB
1GjTY|r3k2r/ppp2p2/3p3p/2bNp3/2B1P1P1/2PP2p1/PP2n1P1/R2QRKBq w kq -|f1e2 h1g2 g1f2 g2f2|1070|b
0n4Pi|8/p3b1Q1/4p3/4Bk2/3Pp2K/1P3q2/P7/R7 w - -|g7e7 f3g4|1070|a
1eI6o|2r2bk1/1q3p1p/3Q4/p3Pp2/Kp6/1P6/P7/6R1 b - -|g8h8 d6f6 f8g7 f6g7|1070|b
12dSj|4r3/pppk1p2/7Q/3B1p2/8/8/P3qPPP/3R2K1 w - -|d5b3 e2d1 b3d1 e8e1|1071|bdmq
1LoL2|r1b3k1/p4ppp/1qp5/1pN5/6n1/PB6/1P3PPP/R1B1Q1K1 b - -|b6c5 e1e8 c5f8 b3f7 g8h8 e8f8|1071|coy
0CtJt|5r1k/pp2b3/6p1/7p/2Q1R3/1B4q1/PPP3KP/5r2 w - -|h2g3 f8f2 g2h3 f1h1|1071|b
0CJLB|3qkbnr/p2r1ppp/2Q1p3/1NPpP3/8/2P1B3/P4PK1/1R3R2 b k -|g8e7 b5d6|1072|ae
0hYkB|1rr3k1/5pp1/p2Qp2p/P2p2q1/1p1P4/1PP5/2R2PPP/2R3K1 w - -|c3b4 g5c1 c2c1 c8c1|1072|bdt
0H2EI|r5q1/pp4pk/2p3Np/5Q2/4r3/8/6PP/R6K b - -|g8e6 g6f8 h7g8 f8e6|1072|gj
0hdhZ|r4rk1/p3Qp1p/2pp2p1/5bB1/5P2/2q5/P1P3PP/2KR1B1R w - -|e7f6 c3c2|1072|a
1JVuQ|3Q4/p4Npk/1p3n1p/8/1PP1q3/P5PP/5K2/8 b - -|e4c4 d8h8 h7g6 f7e5 g6f5 e5c4|1072|g
0Qk1z|r1r1bknQ/pp3pp1/1qn1p3/3pP1N1/1b1P4/2N5/PP3PPP/R1B2RK1 b - -|c6e7 g5h7|1073|ae
1B55j|r5k1/1p3r1p/3PQ1pb/p3p2P/4PqP1/8/PPNR4/4K1R1 w - -|d2e2 f4c1|1073|a
1fVGJ|r3k3/pp2q1p1/4p1r1/3p2n1/2pP1B1Q/2P5/PPN4P/R4RK1 w q -|f4g5 g6g5 g1h1 g5g1 h1g1 e7h4|1073|jy
1Sxqc|r3r1k1/1pBb3p/p5p1/2pP2qn/P2bPp2/2N1NP2/1P1Q2PP/R3RB1K w - -|e3c2 h5g3 h2g3 g5h6|1074|bm
0BLov|5rk1/5ppp/8/6r1/pQ6/3q1B2/PP3P1P/2R1RK2 w - -|f3e2 d3h3|1074|a
0Icfn|b1r3k1/4ppbp/2qp2p1/1N2n3/8/1QP1B2P/2P1BPP1/1R4K1 w - -|b5a7 c6g2|1074|ay
1Vvh0|4k1RB/2b5/3p1P2/1PpP1P1b/2P1p3/7K/4q3/6R1 b - -|e8d7 g1g7 h5f7 g7f7|1075|b
1HvoZ|6R1/ppkn4/4rpQ1/2p5/8/1P5P/1PPN1P2/2K4q w - -|g6g1 e6e1 g1e1 h1e1|1076|bgt
1Wfwa|2q2rk1/5p1p/b2p2p1/2pNp3/Q2PP2P/4PBP1/1b6/4R1K1 b - -|c5d4 d5e7 g8g7 e7c8|1076|g
0BqWb|3rn3/3r3k/2q4p/p1N1P1pP/1pB2p2/1P3b2/1Q3B2/R3K1R1 w Q -|a1c1 d7d1 c1d1 d8d1|1076|b
0r974|r4rk1/1pp2pb1/p2p2pp/3Pp3/2P5/1q2BQ2/1P3P1N/1R3R1K w - -|e3h6 b3f3 h2f3 g7h6|1077|r
1KNrI|4k3/pp4Rp/8/4B3/4n3/2P5/P1r1r1PP/4R1K1 w - -|e1e2 c2c1 e2e1 c1e1|1077|b
03Xkm|4rk2/4p3/4QPp1/2pP2N1/qp2P3/1p6/8/K2R3R w - -|a1b1 a4a2 b1c1 a2c2|1078|b
0EUFD|6k1/4q1pp/2b4N/2P5/p1Q5/R3rP1P/1r4P1/6K1 b - -|g8f8 c4g8|1078|a
0z1Og|8/4R3/p4r2/8/7P/P3n1K1/1P1kP3/8 w - -|h4h5 e3f5 g3g4 f5e7|1078|g
1EUMv|r1bqkb1r/p3nppp/1p2pn2/1Bp5/3PN3/2P5/PP2NPPP/R1BQ1RK1 b kq -|c8d7 e4d6|1079|ae
0Jo5h|5rk1/1p2Rp2/p4p1p/8/8/P2Q4/1q3PPP/2rR2K1 w - -|e7b7 c1d1 d3d1 b2b7|1079|r
0lwTi|8/8/p1k5/4p2p/PBK1Pp1P/5P2/8/b7 w - -|b4c3 a1c3 c4c3 c6c5 a4a5 c5b5|1079|B
1TQzP|5k1r/pp2R2r/4Np2/3N1pp1/8/3P2KP/P7/8 b - -|f8g8 d5f6|1079|a
0tqo6|1r4k1/p4ppp/8/3R1P2/P7/2P5/2P1r1PP/R5K1 w - -|a1a2 b8b1 d5d1 b1d1|1079|bA
0nHgQ|r1bq1rk1/p4ppp/3bpn2/1pp1N3/3P4/1P2P3/PB2BPPP/R2QK2R w KQ -|e2b5 d8a5 d1d2 a5b5|1079|g
1Supa|4r3/pp1R2k1/n1p1Pp2/P1b2P1p/8/2P4P/1B6/7K b - -|g7h6 b2c1 c5e3 c1e3|1079|b
1OPG6|8/3q1k1p/p4Qp1/Pp4P1/1P5P/6K1/8/8 b - -|f7e8 f6h8 e8f7 h8h7|1080|sC
1TwYw|8/8/1k3p1p/6p1/Pp4P1/5P1P/2K5/8 w - -|c2b3 b6a5 b3c4 a5a4|1080|wz
0C63K|rn2r1k1/pppb1ppp/4p3/4b3/2P1N2R/BP2q1P1/P1Q1P1BP/1N5K b - -|d7c6 e4f6 g7f6 c2h7|1080|bjmy
1OQXS|2r3k1/4qp1p/p3p3/1p1pQnp1/3P2N1/P4P1P/1Pr3PK/1R1R4 b - -|f5h4 g4h6 g8f8 e5h8|1080|by
0xrOX|8/8/p1p5/1p1p1kp1/1P1P4/P1P3KP/8/8 b - -|f5e4 g3g4 e4d3 g4g5 d3c3 h3h4|1082|vz
1OtcE|r2q2k1/2p3p1/ppb1pb1p/3p4/P2P2QN/2N1P1P1/1PP4P/R5K1 b - -|f6h4 g4e6 g8h8 e6c6|1082|g
1Ctp5|5r1k/3B2pp/8/2Q5/1P1p4/P2P2P1/3qrP1P/5RK1 b - -|e2f2 c5f8 f2f8 f1f8|1083|bdt
1L8ys|6B1/b3q1p1/6kp/pQ2Pp2/2p2P2/8/1P4PP/7K b - -|e7c5 b5e8|1083|a
0yGFv|r2k3r/2p3Qp/2pqp3/p1bpN3/2P2P2/8/PP6/R4R1K b - -|d6f8 g7d7|1083|a
10Yz3|8/1p6/p1p5/P2p4/1P1P4/4kp2/4r3/3K3R b - -|f3f2 h1h3 e3d4 d1e2 f2f1q e2f1|1084|oA
0HZb6|2b4k/p5pp/5p2/1Q6/2Bp2P1/1P3P1K/P6P/4q3 b - -|h7h5 b5h5|1084|a
0Ked3|r1bq1rk1/ppp1bppp/3p1n2/4p3/2PnP1P1/P1NP3P/1P3P2/R1BQKBNR w KQ -|g1e2 d4f3|1084|a
0fTxT|r3r1k1/1p4bn/p2pp1qB/2pPn2Q/P5R1/7P/4B1P1/5R1K b - -|g6h5 g4g7 g8h8 e2h5|1084|jy
0Y24m|1k6/ppp5/1q6/4Q3/5Pp1/3rP3/2K5/8 b - -|d3e3 e5h8 e3e8 h8e8|1084|bd
1b6YG|6k1/2QP2pp/p7/1p2p3/3r4/5PN1/P2q2PP/2R4K w - -|g3e4 d2d1 c1d1 d4d1|1085|bdm
0JCvT|3R1bk1/5pp1/7p/p4N2/8/1brB2PP/5P2/6K1 b - -|a5a4 f5e7 g8h8 d8f8|1085|bho
05soY|r3kb1r/pppbppp1/nq3n1p/1N2Q3/1PP5/8/P2P1PPP/R1B1KBNR b KQkq -|a6b4 b5c7 e8d8 c7a8 b6f2 e1f2|1085|g
0GRNc|5rk1/p5p1/1p5p/3p1q2/3P4/P1P5/6PP/R3Q1K1 w - -|e1e5 f5f2 g1h1 f2f1 a1f1 f8f1|1086|cdm
17Pmu|8/3kbQ1p/p3p3/3p1p2/5q2/7R/PP4PP/2rR3K w - -|h3d3 f4f1 d1f1 c1f1|1087|bdmt
1Af8j|3r4/2RPrpk1/2p3p1/7p/6pP/8/PP6/2KR4 b - -|g7f8 c7c8 e7d7 c8d8 d7d8 d1d8|1087|tA
0NnZp|b7/2p2rk1/p7/b1pqP3/P2p2p1/1P1Q2B1/2P1R1PN/3K4 w - -|e2f2 f7f2 g3f2 d5g2|1087|k
0DE8N|2r3r1/pp3p1k/1qn1pBp1/3pPbQB/P2P3P/2P5/5PP1/R4RK1 b - -|g6h5 g5h5|1087|a
1QqrR|7Q/kp6/5p2/p3p3/PnBq4/KP6/7Q/8 w - -|h8f6 d4a1 h2a2 a1a2|1087|b
0u641|r4rk1/pp5p/4QppB/3n4/4b3/1P1q4/P4PPP/2R3K1 b - -|f8f7 c1c8 a8c8 e6c8 f7f8 c8f8|1088|cy
0MtG8|rn1q1rk1/pp3pp1/2p1p3/4P2p/5B2/2n3Q1/PPP2PPP/3R1RK1 w - -|d1d8 c3e2 g1h1 e2g3 h2g3 f8d8|1088|g
0f4pD|2r1nrk1/5ppp/pR2p3/8/4PBP1/2n2N1P/B1P2P2/2K3R1 w - -|c1b2 c3a4 b2b3 a4b6|1088|g
0cbos|8/8/4k3/1p1p3p/p2PP1P1/P4K2/1P6/8 b - -|h5g4 f3g4 d5e4 g4f4 e6d5 f4e3|1089|wz
0Ji9h|r2qk2r/pp3ppp/8/3pn3/3P2n1/8/PPP3PP/RNBQR1K1 w kq -|d4e5 d8b6 e1e3 g4e3 c1e3 b6e3|1089|y
1flJQ|k3r3/pp6/3Q3p/8/3P4/5Rp1/P5Pq/5K2 w - -|d6g3 h2h1 f1f2 h1e1|1089|b
1IKKJ|8/7k/6p1/p7/1bK3n1/5PP1/7P/1R6 b - -|g4h2 b1h1 h7g7 h1h2|1089|h
0Fhlb|3r2k1/2R3pp/8/1N6/1P6/P1Nn2P1/3n1r2/1K5R w - -|b1a1 d2b3 a1b1 f2b2|1090|b
1OibL|2r2rkR/pp1bnp2/1q2p1p1/n2pP1N1/1b1P2P1/2N1B3/PP3PB1/R3KQ2 b Q -|g8h8 f1h1 h8g7 h1h7|1090|b
02ccm|8/8/r3k2p/4p1p1/4P1P1/RK3P1P/8/8 b - -|a6a3 b3a3 e6d7 a3b4 d7c6 b4c4|1091|vw
0ECTq|6k1/6b1/3pQ2p/2pP4/2n5/2P3BP/1P4PK/3q4 b - -|g8h8 e6e8 h8h7 e8e4 h7g8 e4c4|1091|gy
1QVU4|6rk/pp4q1/3P4/8/PP1Q4/8/2N3P1/6K1 b - -|g8d8 d4h4 h8g8 h4d8|1092|g
1i0Ke|7k/3b2rP/2p2b2/1p1p1p1Q/p7/8/PPP2P2/2K2N2 w - -|h5h6 f6g5 h6g5 g7g5|1092|g
1VTLC|r1bq1rk1/ppp2pb1/2n3pp/4p3/1nPPN3/8/PP1BNPPP/R2QKB1R w KQ -|d4d5 b4d3|1093|ae
1GpfZ|4k3/1p4Q1/2b4p/8/6P1/2N3KP/P5q1/8 w - -|g3f4 g2f3 f4e5 f3c3|1093|s
1bola|r4rk1/1p2q2p/2p1p1b1/p1PpN3/Pn1P1pP1/1P3P2/3Q2BP/R3R1K1 b - -|b4c2 e5g6 h7g6 d2c2|1093|k
0Fasr|8/1r4pp/1P2kp2/1R6/3r3P/4N1P1/5PK1/8 b - -|e6d6 e3f5 d6e6 f5d4|1093|g
0KN4Z|r1b2k1r/pp4pp/nq6/3QR1B1/8/P1N5/1PP2PPP/R2K4 w - -|d5d8 b6d8 g5d8 c8g4 f2f3 a8d8|1093|j
0pnXp|1r1qk2r/p1p2p2/1pn1pbpp/6B1/3P1P2/P2Q4/1PP3BP/2KR3R b k -|f6g5 g2c6 e8f8 f4g5|1094|fr
07CmO|3q1rk1/pp2bppp/2rp1n2/1N2n3/2P2B2/1P3PP1/P5BP/R2Q1RK1 w - -|b5a7 d8b6 g1h1 b6a7|1094|g
0jGDa|4R1k1/p4ppp/3q1n2/1Q6/8/1Br2P1P/P2p1KP1/8 b - -|f6e8 b5e8 d6f8 b3f7 g8h8 e8f8|1094|co
0dZez|1r4k1/R5R1/6p1/KBb4p/2P3r1/8/8/8 b - -|g8f8 a7f7|1094|a
0QxtI|1k1r4/ppp2p2/4p3/7p/8/1P4PP/P5Q1/2br1R1K w - -|f1d1 d8d1 h1h2 d1d2 g2d2 c1d2|1094|h
0Pemh|6k1/p2n1ppp/1p1p4/8/1qP1QPP1/1P1B3P/P6K/8 b - -|d7f6 e4a8 f6e8 a8e8|1094|b
1Fa0x|8/2R2K2/1r6/3k2P1/2p5/8/8/8 b - -|b6c6 c7c6 d5c6 g5g6 c6b5 g6g7 c4c3 g7g8q|1094|nA
1PJxe|8/8/4Nk2/5p2/2P3np/5R1K/7P/7r w - -|e6f4 h1h2|1095|a
0W1BP|r3r2k/pp4pp/1np1B3/8/8/6QP/PPq2PP1/3RR1K1 w - -|b2b4 e8e6 e1e6 c2d1|1095|o
0VUfw|rn2kb1r/pp2pp1p/1q3p2/3p1b2/3P4/1PN5/P3PPPP/R2QKBNR w KQkq -|c3d5 b6a5 d1d2 a5d5|1095|g
0qsca|r2q1r1R/pp2bpk1/2p3p1/8/2P1n3/4p3/PQ1PK1P1/7R b - -|f7f6 h1h7|1095|a
0jB2R|r3kb1r/ppp2ppp/3p4/3N4/2PQ2n1/1P2P1Pq/PB3P1P/R4RK1 w kq -|f1d1 h3h2 g1f1 h2f2|1095|by
0fwoo|8/5p1p/p2Qp3/8/4k3/2p2PP1/P5K1/2q5 b - -|e4e3 d6f4 e3d3 f4c1|1096|iC
0c1E5|8/1p3pk1/pp1Q1p1p/3P4/2P4P/Pq4P1/5PK1/8 w - -|d6b4 b3b4 a3b4 a6a5|1096|C
0yLuD|3r1b1r/Q1pkp2p/2p5/6p1/8/2P3P1/P2P1P1P/R1BqNK2 b - -|d1h5 a7d4 d7c8 d4h8|1096|g
0Jfja|2k1r3/4n3/1pR5/3Q4/pqP2B1P/8/8/7K b - -|e7c6 d5c6 c8d8 c6c7|1096|bg
0DwiV|6rk/4R3/p6p/1P3p2/3q4/P4P2/1PP3P1/5QK1 w - -|g1h1 d4h4 h1g1 h4e7|1096|g
0IA1R|8/5k2/p4p2/1pq5/2P5/7b/3Q3P/2R3K1 w - -|d2f2 c5g5 f2g3 g5c1|1096|g
0U5KZ|3r2k1/1pR2ppp/4p3/4P3/1p6/1P6/1P3PPP/1qb1Q1K1 w - -|e1c1 d8d1 c1d1 b1d1|1097|bdgt
02zyG|r4rk1/ppp3pp/1bnq1p2/1B2p3/2P5/1QP1nN2/PP3PPP/R4RK1 b - -|e3f1 c4c5 g8h8 c5d6|1097|j
1Rpdq|r3r2k/p1p3p1/bpQ4p/2b5/8/2p2NN1/PP3PPP/R1B1q1KR w - -|f3e1 e8e1 g3f1 e1f1|1097|by
07UmD|8/8/6K1/4kP2/8/5r2/7R/8 b - -|f3f5 h2e2 e5f4 e2f2 f4e4 f2f5|1097|A
0zuO6|3QRbk1/5p1p/6p1/8/P6P/1r6/3p1PPK/2r5 b - -|d2d1q e8f8 g8g7 f8g8 g7h6 d8g5|1098|c
09O0B|r2qk2r/ppp1npbp/3pb1p1/4n3/2P5/1P2PN1P/PB3PP1/RN1QKB1R w KQkq -|f1e2 e5f3 e2f3 g7b2|1098|j
1WgTh|1r6/4p1k1/1P4p1/1Qp4p/4P3/1BP5/2KP1qP1/8 b - -|c5c4 b5e5 g7h7 e5b8|1098|g
1Vmij|8/5p1k/2Bnp2p/p5p1/P2Pn1P1/1R1NP2P/2r2P2/5K2 w - -|c6a8 e4d2 f1g2 d2b3|1098|g
0QS8v|1r6/p3k2Q/b3p3/3pq3/8/P1p1P1P1/5P2/1R4K1 b - -|e7f8 b1b8 e5b8 h7h8 f8e7 h8b8|1099|iy
1ZpcX|3r4/1pp2k1p/p4n1Q/5p2/3q1P2/P7/6RP/4R2K b - -|d4d5 h6g7|1099|a
1d4qf|4rrk1/pppq1ppp/3b4/n2p3b/3P4/1QP1BN1P/PP1N1PP1/R3R1K1 w - -|b3d5 d6h2 f3h2 d7d5|1099|j
0CkXi|4r1k1/pp3pp1/2p4p/3p1B2/8/P3rPqP/1PPQ1R2/1R4K1 w - -|f2g2 e3e1 b1e1 e8e1 d2e1 g3e1|1099|y
1THWF|4r3/8/2P2kp1/1P3pbp/B7/2Nn4/3p2PP/3R1K2 w - -|b5b6 e8e1 d1e1 d2e1q|1099|bn
02jGG|Q1bqk2r/5ppp/4p3/1p2n3/1b1Pp3/8/PP2KPPP/R1B4R w k -|d4e5 d8d3|1099|a
0BUpl|8/1bp3rk/1p2QN1p/p7/P7/5qP1/5P1P/1R4K1 b - -|h7h8 e6e8 g7g8 e8g8|1099|b
0quHA|8/5k2/7p/p2Q4/7q/8/6P1/6K1 b - -|f7f6 d5d8 f6e5 d8h4|1100|iC
1Bb1D|4brk1/4b1p1/1Rp5/q1PpN2p/3Bp3/4P3/2Q2PPP/6K1 w - -|e5c6 a5e1|1100|a
1V8Tu|2R5/1P3p1p/6p1/3p2k1/8/5QKr/5PP1/2q5 w - -|g3h3 c1h1 h3g3 h1h4|1100|b
0KiSo|r2qkbnr/pp1b2pp/2n1pp2/1B6/3pN2B/8/PPP2PPP/RN1Q1RK1 b kq -|g8e7 e4d6|1100|a
0lGH9|r5k1/1R3ppp/2p5/1p6/5P2/1P6/1PP1r1PP/3R2K1 w - -|d1d7 a8a1 d7d1 a1d1|1100|bA
10SWS|r5k1/7p/5npP/r2pq3/1n1Np3/1P2P1P1/1B3Q2/1K1R3R w - -|d4c6 a5a1 b2a1 e5a1|1101|bmt
0ISpP|3r4/2p5/1kP2p2/pN2p3/Pn5p/1Q2n2P/1P1q3R/1K4R1 b - -|d2h2 b3e3 d8d4 b5d4 e5d4 e3d4|1101|f
1IKKu|8/8/8/2k1K2p/3p1P2/8/6P1/8 w - -|e5e4 c5c4 f4f5 d4d3 e4e3 c4c3 f5f6 d3d2 e3e2 c3c2|1101|nvz
1QWMW|5k2/5ppp/8/3pP3/pPpK1P2/6P1/PP5P/8 w - -|d4d5 a4a3 b2a3 c4c3|1101|z
0MtH4|2r3k1/1Q3ppp/p3pn2/4q3/2r5/2N5/P5PP/2R2R1K b - -|c4c3 b7c8 c3c8 c1c8 f6e8 c8e8|1102|ct
0ibg7|4r3/6k1/pQb2qp1/8/1p1p4/PB1N3R/1PP5/2K1rnR1 w - -|d3e1 e8e1|1102|a
1lWoW|rn1qkbnr/pp2p1pp/2p5/5p2/3PB3/8/PPP2PPP/R1BQK1NR w KQkq -|e4f5 d8a5 c1d2 a5f5|1103|g
0ydMv|8/8/p7/3pK3/8/2P4k/8/8 b - -|a6a5 e5d5 a5a4 d5c4 a4a3 c4b3|1103|z
0Zz5m|r3k2r/pp3p2/2p3p1/4p1q1/2B1Pbp1/2PQ1NP1/PP3P2/3R1RK1 b kq -|g4f3 d3d7 e8f8 d7f7|1103|b
0UYdb|r5k1/1bpp2pp/pp2p3/4P3/BN5q/2P2r2/PP3P1P/R2QK1R1 w Q -|a4d7 h4f2|1104|ax
0KTxB|r3k1nr/ppp2pp1/1bp2q1p/4P3/3p1BQ1/7P/PPP2PP1/RN3RK1 b kq -|f6e6 g4g7 e8c8 g7h8|1104|l
0NTU9|6Q1/1k6/2pq4/1p6/8/1K5P/8/8 b - -|d6d5 g8d5 c6d5 h3h4 b7c6 h4h5|1105|uvC
1Xskz|2r1rk2/p4ppp/8/3P4/1P4b1/P1N2RB1/1n3PPP/R5K1 w - -|f3e3 e8e3 f2e3 c8c3|1106|k
12Ni4|8/8/pp6/2p4p/P1P1pPk1/2P1K1P1/8/8 b - -|g4g3 f4f5 h5h4 f5f6 h4h3 f6f7|1106|nuz
0yamp|4r3/pQpq1kpp/3b1n2/1N6/2Pn4/6P1/PP1P1P1P/R1B2K1R w - -|b5d4 d7h3 b7g2 e8e1 f1e1 h3g2|1106|o
0M5CF|r2q1rk1/2p1ppbp/p1npb1p1/1p6/1n1PP1P1/3B1N1P/PPPBQP2/1NKR3R w - -|d4d5 b4a2|1107|ae
03Q6i|r5k1/2p2ppp/1q6/2p1P3/r7/5QB1/P4PPP/R5K1 b - -|a4a2 f3a8 a2a8 a1a8 b6b8 a8b8|1107|cdt
0VQ6X|2r1r3/6pk/p7/1p2N2P/3PK3/1P3P2/P7/4R3 w - -|d4d5 e8e5 e4e5 c8e8 e5f5 e8e1|1107|imp
1G1hU|r4r2/1p3pbk/p1pq1R1p/3p4/3Pb1NP/1PP5/1P1Q2P1/R5K1 b - -|g7f6 d2h6 h7g8 g4f6 d6f6 h6f6|1108|r
0iNwq|4B1b1/p5p1/3k2P1/5K2/P7/8/8/8 w - -|e8f7 g8f7 g6f7 d6e7 f7f8q e7f8|1108|B
1Gu6C|8/6k1/4R1p1/r3p2p/1N2P3/1nPK1P1P/1P4P1/8 w - -|b4d5 b3c5 d3c4 c5e6|1109|g
0Tpq3|8/8/8/8/p4p2/2pkNK2/3r2P1/R7 w - -|f3f4 d2f2 f4g3 d3e3|1109|o
0dPT5|r3k2r/pp2pp1p/1q1p2p1/2pB4/4P1bP/P2P2Q1/1b3PP1/R1B1K1NR w KQkq -|a1b1 b2c3 e1f1 b6b1|1109|hj
06eep|8/8/1K2p3/5p2/P2P1k2/8/8/8 b - -|f4e4 a4a5 e4d4 a5a6 f5f4 a6a7 f4f3 a7a8q|1110|nuz
1bKUC|r1bqk1nr/pppn1pbp/3p2p1/4p3/2PPP3/2N1B3/PP3PPP/R2QKBNR w KQkq -|f1d3 e5d4 e3d4 g7d4|1110|g
1Ev5l|3R4/5p1k/4p3/p3N1pp/1P6/P4PPK/2r1n2P/8 w - -|e5f7 e2g1|1110|a
0Te90|rn1qkb1r/pp2pppp/2p2n2/8/4N3/8/PPPPQPPP/R1B1KB1R b KQkq -|b8d7 e4d6|1111|aeh
1Varn|2r2rk1/ppqn1ppp/4p3/3pb1PP/8/1P1PBQ2/PP2NP2/1K1R3R w - -|h5h6 c7c2 b1a1 c2b2|1111|b
02T47|r3k1nr/pp1qppbp/2p3p1/4B3/3P4/2N2Q2/PPP3PP/R3R1K1 b kq -|g8f6 e5f6 g7f6 f3f6|1111|h
1Fw7S|3rr1k1/p4ppp/1p6/5bn1/Nq1P3Q/bP2B3/P3RPPP/4R1K1 w - -|e3g5 b4e1 e2e1 e8e1|1112|bdt
1VYpf|4rrk1/p4pp1/1ppb3p/3p4/3P1q2/1PNQ3P/P1P1RPP1/4R1K1 w - -|e2e8 f4h2 g1f1 h2h1 f1e2 f8e8|1112|sy
0Okvz|8/1p2rpk1/p1b3p1/P2pP1Pp/1P1R3P/3K4/3R4/8 w - -|d2e2 c6b5 d3d2 b5e2 d2e2 e7e5|1112|ikp
0WbvP|3B4/8/p1p2pkp/Pb2p1p1/1P2P1P1/4KP2/7P/8 b - -|h6h5 g4h5 g6h5 d8f6|1112|B
03jES|6r1/4k3/R3P3/p2p1R2/P2Pn2r/6P1/6K1/8 b - -|h4g4 f5f7 e7e8 a6a8|1112|b
0iBIh|3R3R/5p1k/2p1p3/1pP1P3/4r3/6P1/5PK1/1r6 b - -|h7g6 d8g8 g6f5 h8h5|1112|bA
1m0M0|8/7p/3p1kp1/8/1p2rP2/1R3KPP/8/8 b - -|f6f5 g3g4 f5e6 f3e4|1112|oA
1evnw|8/8/6pp/p1k1p3/P3P1PP/2K5/8/8 b - -|c5c6 c3c4 c6d6 c4b5|1113|wz
18XzL|8/5p2/8/5k2/5P1p/4K2P/8/8 b - -|f7f6 e3f3 f5e6 f3g4|1113|wz
1GJZA|8/8/4pkpp/3p4/p1p2P2/P1P1P3/1rP5/2K3R1 b - -|b2a2 c1b1 a2a3 b1b2 a3c3 b2c3|1113|lA
0GIjw|3r2k1/1p3pp1/1Q2p2p/p4q2/8/P2r2RP/5PP1/2R3K1 b - -|d3g3 b6d8 g8h7 f2g3|1114|fr
1GkH1|8/8/4p2k/p2b3P/2n1p1N1/P7/1r2BK2/6R1 b - -|h6h7 g4f6 h7h8 g1g8|1114|b
0Q47e|r1bqkb1r/1pppnp2/p1n3p1/3N3p/B2pP2P/5N2/PPP2PP1/R1BQK2R b KQkq -|b7b5 d5f6|1115|ae
07eNj|2Q5/8/4pp2/1k1p1p1p/3P3P/pqP1P1P1/5P2/6K1 w - -|c8b7 b5c4 b7c8 c4d3|1115|vC
16TtF|r1b1r1kb/p3pp2/3p1np1/2p5/4P1P1/2q2P2/P1P4Q/R1BK1B1R b - -|g8g7 h2h6 g7g8 h6h8|1115|b
1YyjM|r2qkb1r/pp2pppp/2n2n2/4N3/2BP2b1/8/PP3PPP/RNBQ1RK1 b kq -|g4d1 c4f7|1116|ax
0uGWu|7q/6k1/5p2/p4Q2/1pp3nr/2P3N1/PP3PP1/1R3RK1 w - -|b1d1 h4h1 g3h1 h8h2|1116|bmq
0hLsm|1q2r3/2p2k2/2n2bp1/pr2N2p/4P2P/2PP1P2/Q5P1/2RR2K1 b - -|f7g7 a2f7 g7h6 f7g6|1116|b
09kPv|r4rn1/1pp3kp/p5p1/3P4/1PP1n1q1/2N5/P6P/1RQ1NR1K w - -|f1g1 e4f2|1116|a
0pkrG|1r3rk1/5Rpp/8/p1p1pQP1/4P2P/1B6/1KP2P2/4q3 b - -|c5c4 f7f8 b8f8 b3c4 g8h8 f5f8|1116|co
0oExp|4r3/4q1pk/3p4/3Q3p/3pP3/3P3r/PP6/R2K2R1 b - -|e8b8 d5f5 h7g8 f5h3|1116|g
1GcTr|8/8/8/8/8/1K6/4R3/qk6 b - -|a1d4 e2e1 d4d1 e1d1|1117|bC
0R64H|8/8/8/8/7P/1kr5/1r6/4Q1K1 b - -|c3h3 e1e6 b3c2 e6h3|1117|gC
0bylr|8/6k1/p4p2/1p3P2/3bqB1p/1Q3RP1/PP5P/7K w - -|b3e6 e4f3|1117|af
1FSuW|r2qkbnr/pp1npppp/2p5/5b2/4NP2/5N2/PPPPQ1PP/R1B1KB1R b KQkq -|h7h5 e4d6|1118|aeh
1O88J|8/8/1p6/1P2k2p/P5p1/4K1P1/8/8 b - -|e5f5 a4a5 b6a5 b5b6|1118|z
07dR6|4k1n1/6p1/4N1p1/1p1pPp2/1PbP1P2/2B1K1P1/1Q5P/5q2 w - -|b2f2 f1d3|1118|a
16J2U|r2qkb1r/1b1pnppp/p1n1p3/1p2P3/3NN3/4B3/PPP1BPPP/R2QK2R b KQkq -|c6e5 e4d6|1119|ae
1GPZR|8/pp3pk1/5p2/3P3p/1P1b4/PP2R2P/6K1/2r2N2 b - -|c1f1 e3g3 g7f8 g2f1|1119|r
1jb7M|6k1/1p3p2/p2N2p1/P2Pn2p/1P1Q3P/5P2/4q1PK/8 w - -|d6e4 e5f3 h2g3 f3d4|1119|h
0dUUQ|r6k/6p1/6Pp/1pp1Q3/4P2P/P2q4/1P6/6RK w - -|e5d5 d3h3|1119|a
1JAyX|rn1qkb1r/pp2pp1p/2p2np1/4N1B1/2BP2b1/2N5/PPP2PPP/R2QK2R b KQkq -|g4d1 c4f7|1121|ax
1I3IQ|rnb1kb1r/pp3ppp/2p5/q2np1B1/2B5/2NP1Q2/PPP2PPP/2KR2NR b kq -|d5c3 f3f7|1121|ax
115BQ|5r2/5r1p/p2R4/kp2R3/8/2P4b/PP3P1P/7K b - -|f7f2 b2b4 a5a4 d6a6|1121|bo
13dwV|3r2k1/2Q2p1p/p5pB/P1p5/3b1P1q/7P/4R1P1/7K b - -|d4f6 c7d8 f6d8 e2e8|1121|bm
1kJK0|8/2p1Q2p/p5pk/1p6/2nP1q1b/P7/1PP5/1K5R b - -|f4g5 h1h4 g5h4 e7h4|1122|t
0fhnM|8/6R1/8/8/8/5K1k/1rp5/8 b - -|c2c1q g7h7 c1h6 h7h6|1122|bC
0hRUh|8/8/6P1/nK6/8/2k5/p7/N7 b - -|c3b2 g6g7 b2a1 g7g8q|1122|nB
0MVCJ|r5k1/ppp4R/6p1/5bN1/2r5/8/PB2nKPP/2R5 b - -|e2c1 h7h8|1122|a
0iBR6|8/8/1R1b2p1/4kp2/1p5P/3PpK2/8/8 w - -|f3e3 d6c5 d3d4 c5d4 e3d2 d4b6|1122|g
0TyyS|r4rk1/1p2ppbp/pq4p1/3PP3/6bn/1BN2N2/PP3PPP/R2QR1K1 w - -|d1d4 h4f3 g2f3 b6d4|1122|y
0xzZt|1b6/1P1R4/5k2/3K2p1/4B1P1/8/1r6/8 w - -|d7d8 b2d2 d5c4 d2d8|1123|i
1Vhhs|q5k1/1pp1Rp1p/4n1p1/1PPB1P2/8/r6P/2Q3P1/6K1 b - -|a3a1 g1h2 a1h1 h2h1 a8a1 h1h2|1123|v
12v93|q3k2r/p4ppp/4pn2/1p6/2pPb3/5PP1/PP1Q3P/RN2K2R w KQk -|f3e4 a8e4 d2e2 e4h1|1123|g
1NXMW|2r1r1k1/p2Qqp1p/1p2p1p1/8/8/1P3P1P/PP1R2P1/5RK1 b - -|c8d8 d7e7 e8e7 d2d8|1124|jky
01luH|2k5/p7/8/4P2p/5Q2/1PPqP1PK/7P/8 w - -|f4c4 d3c4 b3c4 a7a5 h3h4 a5a4 h4h5 a4a3|1124|uC
126tR|qr6/2k3Q1/1rpbP2p/3p3P/1p1P4/PR6/K1Pp4/1R6 b - -|c7c8 g7d7|1124|a
0J33L|r7/2k3pp/2p2q2/p1Q5/1r1n1P2/6P1/P6P/3RR2K b - -|f6d6 e1e7 d6e7 c5e7|1125|t
0pg6v|2rr3k/4R3/5p1p/8/8/1P3P1P/P2p1P2/3R2K1 w - -|e7e2 c8c1 e2d2 c1d1 d2d1 d8d1|1125|tA
1WslB|r1b1kb1r/1pqnpp1p/p2p1p2/8/2BN4/4P3/PPPN1PPP/R2QK2R b KQkq -|b7b5 c4f7 e8f7 d1h5|1125|mpx
0NXDO|rnbqkb1r/ppp2ppp/8/2pBP3/8/2P5/P4PPP/R1BQK1NR b KQkq -|c7c6 d5f7 e8f7 d1d8|1125|jox
0jX3Y|r1b1rk2/5ppQ/p2p1q2/1p1P4/5n2/P6P/1PB2PP1/4RRK1 b - -|e8e1 h7h8 f8e7 f1e1|1125|r
0EpPu|r1b5/1p3Nrk/4p2p/p7/P3P2Q/1q6/1P4PP/5R1K b - -|b3c2 h4h6 h7g8 h6h8|1125|b
04H0e|4r1k1/pp2qppp/2p5/2bN3P/3Q2n1/1P2P3/1P1K2P1/R3R3 b - -|c5d4 d5e7 e8e7 e3d4|1126|ry
1EFN7|8/8/5pk1/4p1p1/6r1/1r6/2Q2K2/8 b - -|g6h5 c2h7|1126|aC
1hPUL|6k1/pp2rp1p/5npQ/1B1pb1N1/1B3PbP/4p1K1/P5P1/2r5 b - -|f6h5 g3g4 e5g7 h6h7|1126|fy
0BAKu|4r1k1/5ppp/p3rn2/1p3q2/1P1B1P2/P5Q1/6PP/1R2R2K w - -|e1e6 f5b1 g3e1 b1e1 e6e1 e8e1|1128|ft
0YQc3|1r1r2k1/p4pbp/6p1/8/5Nn1/2P1P1P1/P4P1P/R1B1K2R w KQ -|e1g1 g7c3 c1a3 c3a1|1128|l
0lqE6|8/2Q5/8/p2pk3/7P/3q4/6PK/8 b - -|e5f5 c7h7 f5f6 h7d3|1128|iC
1GdaA|8/8/2Q3kp/4P1b1/1p1P2p1/4P1q1/6N1/6K1 b - -|g6h5 c6e8|1128|a
17eZC|rnbq1rk1/pp3pp1/2p4p/4N3/2PP1p2/3Bn3/P2Q2PP/R1B1R1K1 b - -|d8d4 d3h7 g8h7 d2d4|1128|j
074Ux|r1b1kr2/pp1n2pp/1q6/3pn3/8/5N2/PP1B1PPP/R2QKB1R w KQq -|f3e5 b6f2|1129|ax
1Dgeb|r4rk1/3qbppp/p1ppb3/8/Q1PP4/5N2/P4PPP/R1B1R1K1 b - -|c6c5 a4d7 e6d7 e1e7|1129|k
1JWLD|8/4n3/1p1p4/pPpPp3/P1P1P3/4k1N1/8/5K2 b - -|e3d4 g3f5 d4c4 f5e7|1129|B
1bZCb|rnbqk2r/1p2ppbp/p5p1/2p1P2n/P1B5/5N2/1PPP2PP/RNBQ1RK1 w kq -|f3g5 d8d4 f1f2 d4c4|1129|g
1YsYq|6rk/1R6/p2N4/P1pPp1n1/4Pp1r/2N3n1/1PP3K1/2B3R1 w - -|d6f7 g5f7 b7f7 g3e2|1130|j
1ErE9|r3kb1r/pp3ppp/4p3/4n2q/4N1n1/5N2/PP1PBPP1/R1BQ1RK1 w kq -|e4g3 e5f3 g2f3 h5h2|1130|by
13M5L|4R3/5Bpk/8/1p3Pp1/p2p1b2/P2P3P/1PP4r/5K2 b - -|h2h3 f7g6 h7h6 e8h8|1130|b
1iX9K|r4r1k/p6p/2pq1bR1/3b4/8/3B3Q/P1P3PP/5R1K b - -|d5g8 g6g8 f8g8 h3h7|1131|b
1COB4|8/5p2/6pp/1N2k3/n6P/P2K4/6P1/8 b - -|e5d5 b5c3 a4c3 d3c3|1132|B
1EkFm|3r4/5k2/8/R5pP/P3pp2/1P1p2P1/1P1K1P2/8 w - -|a5g5 e4e3 f2e3 f4e3 d2e3 d3d2|1132|nyA
1SSgL|8/4qkp1/4p3/3pR1p1/P1pP4/2P2rP1/KPQ5/8 b - -|f3g3 c2f2 g3f3 f2f3|1132|g
15nMO|r1b1k2r/pp1pbppp/5n2/q1p1p3/2PnP3/2NP2P1/PP1BNP1P/R2QKB1R w KQkq -|c3d5 d4f3|1133|ae
15ZNx|r4rk1/p3bpp1/bpn1p2p/4P3/1P2N3/5N2/1PQ2PPP/qBBR2K1 b - -|c6b4 e4f6 g7f6 c2h7|1133|bmqy
0wZOG|2r2bk1/Q4ppp/1p2pn2/4N3/3P4/8/1q3PPP/4R1K1 b - -|c8c1 a7f7 g8h8 f7f8 f6g8 e5f7|1134|ceo
1lxLl|r1b1k2r/pppp1ppp/8/2q2P1Q/7n/1B6/PPP2RPP/RNB4K b kq -|c5f2 h5f7 e8d8 c1g5|1134|bx
07lMV|2R5/5kpp/2K5/8/1P6/p1p4P/8/8 w - -|c6b5 a3a2 c8c3 a2a1q|1134|nA
0dj0L|3n1r1k/4q1pp/3bp3/1p1pNr1P/p2PpPQ1/P1P1B1R1/1PR3P1/6K1 b - -|e7e8 g4g7|1135|ay
1GCXS|r2q1rk1/1p3p2/p1b3N1/8/PpPb4/1P5P/2Q3P1/RB3R1K b - -|f7g6 c2g6 d4g7 g6h7|1135|by
1KneI|2Rr1r2/3pkpQ1/pq2p2P/1p2Pb2/8/6P1/PP3P2/2R3K1 b - -|d8c8 g7f6 e7e8 c1c8 b6d8 c8d8|1136|crs
1kIbI|4r3/1k6/2R3p1/2Br4/3N4/6P1/5P2/6K1 b - -|d5d4 c6b6 b7c8 c5d4|1136|r
0RXCQ|8/2p2k2/5P2/p3P3/7K/7P/8/8 w - -|h4g4 a5a4 g4f5 a4a3|1136|uz
0Pi2z|6rk/pbp4p/1pnqpP1Q/4P3/2P5/2PB3P/P5r1/3R1R1K b - -|d6e5 h6h7|1136|ay
13P8B|r3k2r/pp2bpp1/1qn1p2p/3pNb2/3Pn3/1PPB1N1P/P2B1PP1/R2QK2R b KQkq -|e4f2 e1f2 f5d3 e5d3|1137|f
0lgQI|8/5K1p/8/6kP/8/8/8/8 w - -|f7g7 h7h6 g7f7 g5h5 f7f6 h5g4|1137|uz
11Y5c|r1bqkb1r/p5pp/p1p2n2/4pp2/R7/2NP1Q2/1PP3PP/2B1K1NR b Kkq -|f8d6 f3c6 c8d7 c6d6|1138|gs
1it0F|r2k1r2/1pp2Bpp/1bbpN3/p7/6nP/2P3P1/PB3P2/4RRK1 b - -|d8d7 e6f8 a8f8 f7e6 d7d8 e6g4|1138|gq
035m4|4r3/5k2/6R1/5PP1/8/r4K2/4p3/4R3 w - -|f3g4 e8e4 g4h5 a3h3|1138|bA
1klXj|k5rr/Pb6/5n2/4p2p/8/1Q4PP/1P3B1K/5R2 w - -|f2g1 f6g4 h3g4 h5g4|1138|bjm
0Hamc|1k1r3r/pp1qn1p1/3p1p1p/8/2QP4/2P3P1/PP1N2PP/R3R1K1 w - -|d2e4 d6d5 c4f1 d5e4|1138|g
1cTdF|3q2k1/p5p1/b3R2p/3B3P/3P2Q1/6P1/r1r2P2/6K1 b - -|d8d5 e6e8 g8f7 g4g6|1138|b
0GH7T|5rk1/pp3pp1/4p1N1/3q3R/6QP/1P1p2P1/P1r1p2K/4R3 b - -|d5h5 g6e7 g8h7 g4h5|1139|br
1Rp7e|1rb2rk1/5pp1/2p1p1np/p3P3/1qP1N1PP/1P1Q4/P1B5/1K1R3R b - -|g6e5 e4f6 g7f6 d3h7|1139|bmqy
0k58d|5r1k/pp4pp/8/3p1q2/P2P4/1PP1Q3/6PP/4R1K1 w - -|e3e5 f5f2 g1h1 f2f1 e1f1 f8f1|1140|cdm
0MT0S|3rr2k/p6p/6RR/1ppp4/4P3/3K4/PPP4P/8 w - -|e4d5 d8d5 d3c3 e8e3|1140|bA
0qeGk|8/p1k1b3/Pqp1bnr1/5p2/2P1p2p/2Q1P1P1/5P2/R2R1BK1 b - -|h4g3 c3e5 c7c8 e5e6|1140|g
1dl0N|8/8/5k2/B3pP1p/2PbK3/8/8/8 b - -|h5h4 a5d8 f6g7 d8h4|1141|iB
1PDfb|3q1r2/2p2pk1/pr4np/1p2P2R/2pP4/P1n3P1/3Q1P1P/5RK1 b - -|c3e4 d2h6 g7g8 h6h7|1141|b
1UNgx|4kb1r/3p4/p3p3/1p2qpp1/3r4/P1P2PPp/1P3Q1P/R4RK1 w k -|f2d4 f8c5 d4c5 e5c5|1141|h
1AfPT|3q1rk1/5ppp/8/1pB2Q2/1p3P2/8/6PP/R5K1 w - -|c5f8 d8d4 g1f1 d4a1|1141|g
0IE5U|8/2RPk3/6p1/5p1p/1p1K3P/1P4r1/6P1/8 w - -|d4c4 g3c3 c4b4 c3c7 d7d8q e7d8|1142|iA
1XaWy|Q4R2/6p1/6kp/2r2q2/3p1n2/6P1/4PPK1/8 w - -|g3f4 f5g4 g2f1 c5c1|1142|b
02Nya|3k3r/ppp2Bb1/2nRQ2p/q5p1/5p2/8/PPP2BPP/3N2K1 b - -|c7d6 e6d6 d8c8 f7e6|1142|b
1UYhz|6k1/1p3p1p/4p1p1/8/3Q4/q1r5/2r1RPPP/2R3K1 w - -|e2c2 a3c1 c2c1 c3c1 d4d1 c1d1|1143|cdt
0Pmj8|rnb1k1r1/pp2np1p/2pp1q1b/5N2/2B1PBQ1/2NP4/PPP3PP/R4K1R w q -|g4h4 f6h4 f5h4 h6f4|1143|k
03ney|2R2rk1/5ppp/3qpn2/n7/3P4/r3PPPP/4N1B1/2Q2RK1 b - -|a3e3 c8f8 d6f8 c1e3|1143|r
0KmfW|8/1p4pp/1pk1Qp2/5P2/6P1/1P5q/1K6/8 b - -|c6b5 e6c4 b5a5 c4a4|1143|bC
1F3ad|3k4/1p6/6p1/1R3b1p/2P2B1P/2K2P2/8/5r2 w - -|b5b7 f1f3 c3b4 f3f4|1143|g
1OSnC|rnb2rk1/ppqp1ppp/5n2/4N3/2B1P3/2Q5/PP3PPP/R1B2RK1 b - -|f6e4 c4f7 f8f7 c3c7|1143|j
13T9A|8/1p6/p6k/4p1p1/1PP1P1Kp/4P3/8/8 b - -|b7b6 c4c5 b6c5 b4c5 h6g6 c5c6 g6f6 c6c7|1143|nz
1gFcF|3r4/p3bkpp/2p5/8/8/2B5/PP3P1P/2K1R3 w - -|c3g7 e7g5 c1b1 f7g7|1144|r
1OR4U|3rr1k1/ppq2ppp/4b3/4n3/6n1/2NPN3/PPP1QPPP/R1B2RK1 w - -|h2h3 e5f3 g2f3 c7h2|1144|bmqy
1LxtV|r3k2r/1b3pQ1/p3p2p/B1p1P3/3P4/2P2P1P/q5P1/4R1K1 b kq -|e8e7 g7f6 e7e8 f6h8|1145|s
1dP71|8/kpp4p/1p6/nq6/8/2P5/PP6/KR1Q4 w - -|d1f1 a5b3 a2b3 b5a5|1145|bmq
0cyPU|8/p7/3K2p1/8/1P3P2/6k1/8/8 w - -|d6c6 g3f4 b4b5 g6g5 c6b7 g5g4 b7a7 g4g3 a7a6 g3g2 b5b6 g2g1q|1145|nuz
0IWnA|1r3r1k/5Npp/5p2/1p1Qp3/p2p4/P2n3P/1q3PPK/R1n2R2 b - -|h8g8 f7h6 g8h8 d5g8 f8g8 h6f7|1146|cejmy
1iZJl|8/4kpp1/1p2pb2/pPr5/1r2pP2/1Q5P/4B1PK/3R4 w - -|b3a2 b4b2 a2a4 b2e2|1147|s
0md9A|3r3k/p2P1Qpp/1p6/2p3P1/8/P4P1q/5b1P/3R3K b - -|f2g3 f7e8 d8e8 d7e8q|1147|bdn
18GIr|8/5pk1/p3p1p1/1p5P/1P3b1K/P1P2b1P/8/3B4 w - -|d1f3 g6g5 h4g4 f7f5|1147|bB
1ZdgN|7Q/p1p5/6p1/4R3/6k1/6pP/Pr1q2P1/6K1 b - -|g4f4 h8f6|1147|a
15r3g|3k4/2b5/4Q3/3P1p2/8/5R2/2P2RKP/qr6 w - -|d5d6 b1g1 g2h3 a1h8 e6h6 h8h6|1147|c
1DBZP|6k1/6p1/5p2/3Pp2p/3nP2P/2R2PP1/1r3N2/6K1 w - -|d5d6 d4e2 g1f1 e2c3|1147|g
0oxex|r1bqk1nr/2ppb1pp/p1n2p2/1p2p2Q/B3P2N/8/PPPP1PPP/RNB2RK1 b kq -|g7g6 h4g6 h7g6 h5h8|1148|hl
07hih|3r1rk1/ppp1qp1p/6p1/4P3/1P1n4/P4B2/1Q2RPP1/RN4K1 w - -|e2e3 d4f3 e3f3 d8d1|1148|qy
0tEtC|1br3k1/p4pp1/1p3q2/2p2P2/2Pp1p2/3P3P/PP2RPB1/4R1K1 b - -|f6f5 e2e8 c8e8 e1e8 g8h7 g2e4|1148|gh
1MSij|8/8/5r2/8/8/2k5/KR6/8 w - -|b2b1 f6a6|1148|aA
19IoP|r4k2/pp3p1p/6r1/1P2Q1n1/5p2/P2P1P2/2P3PP/R4RK1 w - -|e5f4 g5h3 g1h1 h3f4|1148|h
02FIQ|3r2k1/p4ppp/8/8/8/1Q5P/2Pq1PP1/4R1K1 w - -|e1e7 d2d1 g1h2 d1d6 f2f4 d6e7|1148|g
1EEGe|2kr4/1ppnQ3/5qp1/pP3p1p/P7/6P1/5PBP/3R2K1 w - -|d1d7 f6a1 g2f1 d8d7|1149|r
14ZNY|r3k1nr/pppq1ppp/1b1p4/3Pn3/5P2/1P4Pb/PBP1N1BP/RN1QK2R w KQkq -|g2h3 e5f3 e1f1 d7h3|1149|br
0rTEn|r4rk1/ppp2pp1/1bn1q2p/3nP2b/4NB2/3Q1N1P/PPB2PP1/R3R1K1 b - -|d5f4 e4f6 g7f6 d3h7|1149|bmqy
0zNmS|6k1/5p1p/2Q3p1/P7/8/2P1P1PK/7P/5q2 w - -|h3g4 f1f5 g4h4 f5h5|1149|bC
0esRi|1k6/8/p1R1pr2/3pb3/3Np2p/P6P/1P3PP1/6K1 w - -|c6e6 e5d4 e6f6 d4f6|1149|f
17gp4|3r3k/p3RQbp/1p4p1/2qB4/2P3P1/7P/P5K1/8 b - -|c5d4 e7e8 d8e8 f7e8 g7f8 e8f8|1149|c
1DPEc|8/1p6/p2p4/P2P4/1pP5/2K1k3/8/8 w - -|c3b4 e3d4 b4b3 d4c5|1150|wz
0XCMs|6k1/pp4p1/4p2p/3p1r2/8/6Q1/PP5K/8 w - -|h2h3 f5h5 h3g2 h5g5 g3g5 h6g5|1150|hC
1MjBw|8/1p6/p1pN1p2/P1P5/3Ppk1p/6pP/6K1/8 b - -|f4e3 d6f5 e3f4 f5h4|1150|B
0MoZQ|2kr4/2p3pp/p7/2R1p3/3nPp2/2N2P2/PP3P1P/6K1 w - -|c5e5 d4f3 g1g2 f3e5|1150|g
1XvjW|8/8/1k2p2P/1pQpP3/3P1PK1/1rq5/8/8 b - -|c3c5 d4c5 b6c5 h6h7 b3a3 h7h8q|1150|n
0XqIO|2kB4/1ppb4/p1n1p2r/2bN4/2P5/P2B1Q2/1P3PPq/R3RK2 w - -|d8c7 h2h1 f1e2 c6d4 e2d2 d4f3|1150|g
0bhaa|4r2k/p6P/8/8/2R5/5bp1/P2p1N2/1R4K1 w - -|c4d4 e8e1 b1e1 d2e1q|1150|bn
0EgHp|r5k1/4Qp1p/pr3p2/8/2q5/6R1/5PPP/4R1K1 b - -|g8h8 e7e8 a8e8 e1e8|1150|bm
0egnd|r1b1rk2/pp1qn1pp/8/2QB2B1/8/2P3P1/PP3P1P/RN4K1 b - -|d7d5 g5e7 e8e7 c5d5|1151|r
0WheK|2r1r1k1/pbq2p2/1p2p2p/3pP1P1/8/2P3n1/PPQ3PK/1BR2R2 b - -|c7e5 c2h7 g8f8 f1f7|1151|by
0TcjV|8/8/8/4k1p1/R3Pr2/6KP/8/8 b - -|f4e4 a4e4 e5e4 g3g4|1152|A
06XV4|3qkb1r/pb1pppp1/1p3n2/nN4B1/2r5/P3QNP1/1P2PPB1/R4RK1 b k -|a7a6 b5d6|1153|aeh
1HSqi|r1b1kbnr/ppp2pp1/3p2qp/4p1BP/2BnP3/2NP1N2/PPP2PP1/R2QK2R b KQkq -|d4f3 d1f3 g6g5 f3f7 e8d8 f7f8|1153|ox
0jUhu|3q1rk1/6bR/p1pp2P1/1p2p2Q/2P1P3/1P1P4/P7/2KN1r2 b - -|d8f6 h7h8 g7h8 h5h7|1153|bmqy
0kr9f|5r2/2p3p1/p2k3p/1p1pp3/1P6/2PP3P/P2N1BK1/8 b - -|c7c5 f2c5 d6e6 c5f8|1153|i
1MUJk|6k1/1p5p/4b1p1/p2p1nP1/P2p2Q1/1B1P3P/1P4PK/5r2 w - -|g4e2 f1h1 h2h1 f5g3 h1h2 g3e2|1153|gmp
0QuO4|r4knR/1pp1qpp1/6P1/6P1/4p3/4P1N1/1KPP4/q2R3Q w - -|d1a1 e7b4 b2c1 a8a1|1154|bos
1eOz1|4k1nr/p1q2pQp/8/1r2N3/3Pb3/2N5/P4PPP/R2K3R b k -|c7c3 g7f7 e8d8 f7d7|1154|bx
0slii|r1bq1rk1/1p2pp1N/3p1npQ/2pPn3/p3P1P1/2N5/PPP2P2/R3KB1R b KQ -|f6g4 h7f6 e7f6 h6h8|1154|bmqy
1m9HX|8/p1p5/8/1B4pp/P3bk2/1P6/2P1RK1P/3r4 b - -|d1h1 e2e4 f4e4 b5c6 e4f4 c6h1|1154|imp
10Qqk|r1br4/3pk2p/1ppN2p1/4Pp2/1nPR1P2/1P4P1/1K4BP/4R3 w - -|e1a1 a8a1 b2a1 b4c2 a1b2 c2d4|1154|gp
1Mx3d|5r1k/p4Npp/1p4n1/3Q4/5PP1/6K1/P6P/q7 b - -|h8g8 f7h6 g8h8 d5g8 f8g8 h6f7|1155|cejm
0oLLt|5r1n/1R1R1ppp/p3pk2/1p1p3B/5PP1/7P/Pr6/6K1 b - -|f8c8 d7f7 h8f7 b7f7|1155|b
1V4tN|2Q5/6pp/p4pk1/1p2p3/3q4/1P4P1/P4nBP/5R1K w - -|h1g1 f2h3 g1h1 d4g1 f1g1 h3f2|1156|cejm
1WwyH|2r1r1k1/1p2pp1p/3p2p1/q2P4/3P4/P2Q3P/5PP1/2R1R1K1 w - -|c1c8 a5e1 d3f1 e1f1 g1f1 e8c8|1156|f
07WSb|5K2/7p/5k2/7P/8/8/8/8 w - -|f8g8 h7h6 g8f8 f6g5 f8e7 g5h5|1156|uz
1hVnb|6k1/1p3pb1/2p3p1/2n3Np/1P5P/6P1/1r6/1K1R3R w - -|b1c1 c5b3|1156|a
1Fn2x|5r1k/pp1q1p2/5R1p/3pP1R1/4r3/2P3Q1/PP4K1/8 b - -|h6g5 f6h6 h8g7 g3g5|1157|br
02FdM|3rr1k1/5ppp/8/R7/2QP4/P1P2qPP/1P3P2/3R2K1 w - -|c4d3 e8e1 d1e1 f3d3|1157|o
01NfS|r3k2r/pp2bppp/2pQ4/2Bn4/6P1/3P4/PPP4P/1K2R1Nq b kq -|a8d8 e1e7 d5e7 d6e7|1157|b
0S8an|8/5n1p/2k2Pp1/1Np5/P1K3P1/7P/8/8 w - -|a4a5 f7e5 c4c3 c6b5|1158|oB
1QfuY|4nB1k/1p3Qpp/8/3Pp1PP/8/3r4/P1nqK3/R5R1 w - -|e2f1 c2e3|1158|a
07YSy|8/1K3p1p/3P1kp1/4P3/3b4/2pB4/6PP/8 b - -|d4e5 d6d7 f6e7 b7c8|1159|nvB
0Ea2R|7r/5k2/pb2Np2/1p2pP1p/3pN3/4n2P/PPr5/2R1R2K b - -|h8c8 e4d6 f7e7 d6c8 c2c8 c1c8|1160|gt
1llOL|rnbq1rk1/pp2ppbp/4n1p1/2P5/2P5/3B1N1P/PP3PP1/RNBQ1RK1 w - -|c1e3 g7b2 d1c2 b2a1|1160|l
1gc4n|4r1k1/ppp3p1/4q2p/5b2/5Q2/5N2/PP3PPP/R4K2 w - -|a1e1 f5d3 f1g1 e6e1 f3e1 e8e1|1160|cdo
1XArn|1Q6/p1p3kp/3p2p1/3B2r1/2Pb2b1/3P2n1/P3r2P/5R1K w - -|h2g3 g5h5|1160|a
01yds|2r3k1/5p2/4b1p1/2Q1P2p/4KP2/6P1/7P/8 w - -|c5d4 c8c4 d4c4 e6c4|1160|h
0GpyZ|5Bk1/6pp/p7/1p6/4R3/2P4n/P4qPP/R6K w - -|f8d6 f2g1 a1g1 h3f2|1161|bem
0cEHV|7r/6pk/r5bp/pQqN1p2/P1P5/5PP1/5nBP/R4R1K w - -|h1g1 f2h3 g1h1 c5g1 f1g1 h3f2|1161|cejmy
123Kg|1k1r3r/1pp2p2/p1nbp2p/3p2p1/3P2R1/2PB1P2/PP1N1P1q/2K2QR1 b - -|h2h5 g1h1 h5h1 f1h1|1161|l
15gpn|8/5rk1/6pp/1Q1p1p2/3b4/1Np4P/3q1PP1/5RK1 b - -|d2b2 b3d4 b2b5 d4b5|1161|f
0mgwt|7Q/1p2kpp1/p3b3/3p4/1P6/5NP1/6BP/q1r3BK b - -|e6g4 h8h4 a1f6 h4g4|1161|g
0o4Dp|3r2k1/6pp/R2Bnp2/4PK2/8/7P/6P1/8 b - -|g8f7 a6a7 f7g8 f5e6|1161|o
1BekD|1r3r1k/5Nbp/4Q1p1/8/5P2/6P1/Pq1N1P1P/3nK2R b K -|h8g8 f7h6 g8h8 e6g8 f8g8 h6f7|1162|cejm
0fAbc|2r5/2pQ4/8/4p1k1/5p2/2P3q1/P4RBr/6K1 b - -|c8h8 d7g7 g5h5 g7h8|1162|s
1a9D6|8/4kp2/2K1p3/3pP1p1/3P2P1/5P2/8/8 b - -|f7f6 e5f6 e7f6 c6d6|1162|wz
0RVKO|4rr1k/pR4Rp/3p4/3q1b2/3p3P/6Q1/P5P1/7K b - -|e8e3 g7h7 f5h7 g3g7|1162|bmq
13CyW|2q3k1/1Qbb2p1/p1p4p/P7/2P5/6P1/5P1P/1R4K1 b - -|c7a5 b7c8 d7c8 b1b8 g8f7 b8c8|1162|hq
1jFPq|3r1r2/ppp2ppk/2n1n3/4pN2/4P2P/P2P2R1/qPPQ2P1/5RK1 b - -|c6d4 g3g7 e6g7 d2h6 h7g8 h6g7|1162|cm
0cw8z|4nr1k/1q3rp1/p4pQR/1ppNp3/4P3/P2P2RP/1PP3P1/6K1 b - -|g7h6 g6h6 f7h7 h6f8|1162|boy
0svwp|5r1k/p3R2p/3P3p/4R3/8/1B4Pb/PP5P/2r3K1 w - -|e5e1 f8f1 e1f1 c1f1|1163|bt
0LFOu|8/8/1p1bk3/2pp4/p2P1pp1/P1P3P1/1P2KPB1/8 w - -|d4c5 f4f3 g2f3 g4f3|1163|gB
1bSgu|6k1/5R2/6KP/5p2/8/pprp4/8/8 b - -|d3d2 h6h7 g8h8 f7f8|1165|bnA
10mgZ|r5k1/pp4pp/2n1b3/3p2q1/3B4/1P1BPQ2/P5PP/4R1K1 b - -|a8f8 d3h7 g8h7 f3f8|1165|oy
0ijtE|8/8/6p1/1pk1p1P1/p3P3/P1K4N/1P2n3/8 w - -|c3d3 e2f4 h3f4 e5f4|1166|wB
1fC8S|6k1/pR1b1rp1/4p3/3pPp2/3n1Q2/3B4/r4P1P/3K4 w - -|f4d4 d7a4 d1c1 f7b7|1166|j
02qUN|7r/ppp1k1p1/7p/4N3/8/2P5/P1P2PbP/2KR4 b - -|g2h3 e5g6 e7f6 g6h8|1166|g
0n9Kz|r4r1k/pp4p1/2p2P1q/3p1QN1/3P4/1P2P2P/P5P1/5R1K b - -|f8f6 g5f7 f6f7 f5f7|1167|gt
16Zhz|1r4kr/2p1q2p/2BpN3/p2Pnp2/Pp2pP2/8/2P3PP/1R2Q1K1 b - f3|e5c6 e1g3 g8f7 g3g7 f7e8 g7h8|1167|sy
0Q91p|2k5/pp1b1r2/2p1p3/3p2Q1/3q4/8/P4RPP/2R3K1 w - -|c1c2 d4d1 f2f1 f7f1|1167|b
1VvXv|r3r3/3q1p1k/1p1p4/pPpPp1Qp/P3P2P/5P2/1P5K/1B4R1 b - -|e8g8 g5h5|1167|a
1cvbs|4r3/bp3kpp/p2Q1p2/4n3/4PBq1/6P1/PP5P/R4R1K w - -|f4e5 g4e4 f1f3 e4f3|1167|b
04ZkB|5Q2/3q3k/p1rP1pp1/1p2b2p/1B6/P6P/6P1/3R3K b - -|a6a5 f8e7 d7e7 d6e7|1167|n
1aFAa|1rb3k1/p2pr1p1/1p1b3B/2p5/3PB2R/8/PPQN2PP/4qRK1 b - -|e1h4 e4h7 g8h8 f1f8|1168|by
14bqG|r2qk2r/ppp1ppb1/2np4/4Pbp1/3P4/6B1/PPPQ1PPP/2KR1BNR w kq -|d2g5 g7h6 g5h6 h8h6|1168|h
1FFuA|8/7p/6pk/3R4/1P3p2/P3nR1K/8/6r1 w - -|d5d4 g1h1|1168|a
0ecrD|2k5/7R/2K3p1/P4p2/4p2P/4P3/1r6/8 b - -|b2a2 h7h8|1168|aA
0wZTL|5r1k/4pNbp/p2pQ1p1/1p6/5p2/3n2P1/4R1KP/3q4 b - -|h8g8 f7h6 g8h8 e6g8 f8g8 h6f7|1169|cejm
1Rw0k|8/1k6/4p2p/Pp1pP2P/3P4/2K5/8/8 w - -|c3b4 b7a6 b4c5 a6a5 c5d6 b5b4|1169|vwz
1M0sB|4r1k1/Q4pp1/4q2p/5b2/5B2/2P5/P1r2PPP/R4RK1 w - -|f1c1 c2c1 a1c1 e6e1 c1e1 e8e1|1169|cdm
134eC|2r1r1k1/p4q1p/bp4pP/3R4/P1n3N1/4N3/4QPP1/2R3K1 b - -|f7d5 g4f6 g8f7 f6d5|1169|g
0fEzb|r3rbk1/pp3qp1/5p1p/2Pb4/5B2/1Q4PP/PP3P2/R2R2K1 w - -|b3d5 e8e1 d1e1 f7d5|1169|o
0caHa|4r1k1/4qpp1/pp1p1B1p/2nP1B2/2P5/3Q4/PP4PP/5RK1 b - -|c5d3 f6e7 e8e7 f5d3|1170|r
0TKtQ|5r2/p5pk/1n5p/1p4NQ/3P4/4q1P1/P5KP/5R2 b - -|h7g8 f1f8 g8f8 h5f7|1170|bp
1DzRy|3k4/5n2/4PK2/r5p1/6P1/4BP2/8/8 b - -|f7d6 e3b6 d8c8 b6a5|1170|g
09KlA|6rk/6p1/5nQ1/2p1q2p/1p6/1P4RP/P7/2K3R1 w - -|g6h6 g7h6 g3g8 f6g8|1171|f
0xt5g|8/7p/6Qk/8/8/KP6/8/8 b - -|h7g6 b3b4 g6g5 b4b5 g5g4 b5b6 g4g3 b6b7 g3g2 b7b8q g2g1q b8h8|1171|nuz
0uh1M|rn2kb1r/pQpqpppp/5n2/8/4pB2/2N5/PPP2PPP/R3K1NR b KQkq -|d7c6 b7c8|1171|a
0ggzH|2rr2k1/4npp1/p3p2p/1p1b4/1P1N4/P3PP2/4B1PP/2RR2K1 b - -|e7c6 d4c6 d5c6 d1d8 c8d8 c1c6|1171|j
1a5Rw|3R2k1/6p1/2b1r1Np/1p4p1/1P6/6P1/5KPP/8 b - -|g8h7 g6f8 h7g8 f8e6|1171|gj
0nr98|6k1/p4r2/1pp2rpp/4BP2/1PP1P3/P4K2/8/3R4 b - -|f6e6 d1d8 f7f8 d8f8 g8f8 f5e6|1171|y
1UBmG|5k2/8/p4n2/1p2RPN1/3P1r2/7K/8/8 b - -|b5b4 g5e6 f8f7 e6f4|1172|g
0Ps4Q|1k6/pp3Q1p/3p1p2/2p2q2/P5r1/6P1/5P1P/2R3K1 b - -|g4a4 f7e8 f5c8 e8a4|1172|g
1TiWN|r3r1Qk/1b4p1/ppn2N1N/2b5/5P2/4p3/PP4PP/2R2RK1 b - -|e8g8 h6f7|1172|a
11XM9|r2q1r2/1bp1n2k/p2pB1pp/1p6/3Bn3/2PQ1N2/P1P2PPP/R3R1K1 b - -|e4c5 f3g5 h6g5 d3h3|1173|bmq
05nsE|r4rk1/ppn3p1/1np1p1B1/4p3/2PP1q2/1P4R1/PB4PP/R2Q2K1 w - -|d1h5 f4f2 g1h1 f2f1 a1f1 f8f1|1173|cdgm
0jEyx|6k1/p7/6K1/2p2P2/4R3/7P/P5r1/8 w - -|e4g4 g2g4 h3g4 c5c4 f5f6 c4c3|1173|uA
10yHo|6r1/k7/1R6/1KP5/8/8/8/8 w - -|c5c6 g8g5 b5b4 a7b6|1174|oA
0dSHH|r1b2rk1/4qppp/p4n2/8/4p3/2P1BP2/PP2B1PP/R2Q1RK1 w - -|e3g5 e7c5 d1d4 c5g5|1174|g
1M1CH|2r3k1/2r2ppp/Q3p3/3n3q/P1p2P2/1R2P2P/5PB1/2R3K1 b - -|c4b3 a6c8 c7c8 c1c8|1175|bdt
0W8hL|3rkbnr/pp3ppp/4b3/2p5/1nP5/2N1PN2/PP3PPP/R1B1KB1R w KQk -|a1b1 b4c2 e1e2 e6c4|1175|bs
0iLMS|r4rk1/ppp1nppp/1bnp2q1/6B1/3P2b1/2P2NP1/PP1NPPBP/R2Q1RK1 w - -|d2c4 g4f3 g2f3 g6g5|1175|k
1LF1C|8/8/6p1/8/5k1P/4p3/4K1P1/8 w - -|e2f1 f4g3 f1e1 g3g2|1175|wz
1k2Xn|1r4k1/3n1ppp/Bp2b3/4p3/q2pP3/5PP1/1B1Q3P/R5K1 b - -|a4b3 a1a3 b3a3 b2a3|1175|l
1ZTt5|1kb2R2/pp2n3/8/2p1p3/P1PnP2q/Q2P1Bp1/1P4P1/R5K1 w - -|a3c5 h4h2 g1f1 h2h1|1177|by
0NDFz|1k5r/pp2pp2/6p1/3Pp1q1/4Pb1r/2N2Q1B/PP3PP1/R4RK1 w - -|c3e2 h4h3 f3h3 h8h3|1178|hl
09K7c|6rk/1p4b1/2p1P1Rp/3p3Q/Kp1Pp3/4q3/8/8 b - -|e3d4 g6h6 g7h6 h5h6|1178|b
04fJP|r5k1/4bppp/ppN1b3/2pr4/4N3/P3R3/1P3PPP/4R1K1 b - -|e7f6 e4f6 g7f6 c6e7 g8f8 e7d5|1178|g
0R0wR|4k3/p1R1np2/3np2p/Pq1pN2Q/2RP4/4P2P/6rr/5K2 b - -|d6c4 h5f7 e8d8 f7e7|1179|bx
0fmp8|1k5r/p1p5/8/6q1/1PP5/P2P1Br1/5Q1p/1R3R1K w - -|f2d4 g3g1 f1g1 h2g1q|1179|bjn
12oLl|2r2r1k/pp1Rqp2/4p1p1/7p/2B1NQ1P/8/P4PP1/6K1 b - -|e7d7 f4h6 h8g8 e4f6|1179|b
1fWmX|8/8/5k2/1K1R4/8/P2p1r2/8/8 w - -|a3a4 f3f5 d5f5 f6f5 a4a5 d3d2 a5a6 d2d1q|1179|hnA
0HcMp|r7/4pk2/p2p4/2p1bQ2/2P4r/N3P2p/PP4P1/6K1 b - -|e5f6 f5d5 f7g7 d5a8|1180|g
0eGVd|3kr3/pBpn1ppp/3b4/4n3/1NP2B2/8/PP3PPP/4R1K1 b - -|e5c4 b4c6|1180|a
0rP3r|r2qkb1r/3n1ppp/4pn2/1Bp1Nb2/3P1B2/4P3/PP3PPP/R2QK2R w KQkq -|d4c5 d8a5 d1d2 a5b5|1180|g
0MoMa|2k3r1/ppp5/1q2pp2/8/P2Q4/1P3P2/2P1N1rp/3R1R1K b - -|g2e2 d4d7 c8b8 d7d8 g8d8 d1d8|1181|cdm
0twue|3r1rk1/5p2/1p4pp/p1p1P3/4QPbq/3BP3/PPK1N2P/6R1 b - -|g4e2 g1g6 f7g6 e4g6 g8h8 g6h7|1181|cmy
1eEMN|r1b3k1/pp6/4p3/2Pp4/1P1b2q1/P4r2/4N1P1/2RQRK2 w - -|g2f3 g4h3|1181|a
0Mtuy|r1b3k1/5pbp/p1Nq2p1/2pB4/8/8/PP3PPP/2RQ2K1 b - -|c8b7 d5f7 g8f7 d1d6|1181|jy
0Nmon|8/8/7p/1p2k3/1P4P1/2p1K2P/8/8 b - -|e5d5 e3d3 c3c2 d3c2|1181|z
0VmQK|6qk/2p5/R1n3rp/1p2p3/1P1r4/3PQ1PP/2P2P2/5RK1 b - -|g8c8 a6c6 g6c6 e3e5 h8g8 e5d4|1182|gky
0h0o6|8/8/8/2B1b3/pPk5/8/2K5/8 w - -|c5e7 a4a3 c2b1 c4b3|1182|B
06skk|4k3/r1p5/5Kpp/2N2b2/2BR4/1Pr4P/8/8 b - -|c3f3 c4f7 e8f8 d4d8|1183|b
0qxrH|r2q2k1/1bpn2bp/1p1p4/p3prn1/1PP4N/P2P2P1/1BQN1P1P/R4RK1 w - -|h4f5 g5h3|1183|a
0lONK|r2r4/1pp3pk/7p/3PpPN1/2B5/8/P1P5/1K3R2 b - -|h6g5 f1h1 h7g8 d5d6 g8f8 h1h8|1183|cj
1Wy2K|r1b2rk1/5p1p/2pp1p2/4p3/1P1bP3/p2P3P/BPP1NPP1/R4RK1 b - -|a3b2 a2f7 g8f7 a1a8|1183|j
0I1wj|R3bk2/5n1R/6K1/8/5r1P/8/8/8 b - -|f4b4 h7f7 f8g8 a8e8|1183|bho
1LJ9k|r4rk1/1pp2pp1/p3b2p/2b5/4P1n1/2N2N2/PPP1B1PP/R1BR3K w - -|f3d4 g4f2 h1g1 f2d1 c3d1 c5d4|1184|ghk
1SkJJ|5rk1/1Qbr1pp1/pp1q3p/2p1nP1n/2Pp4/1P4NP/P4PP1/2BRRBK1 w - -|g3e4 e5f3 g2f3 d6h2|1184|bmqy
0SvnV|6n1/3k4/p2p4/Pp1Kp1Np/1P2P3/6PP/8/8 w - -|g5h7 g8e7|1184|aB
0xU45|6k1/8/4NR2/4p3/8/3nPKP1/1r5P/8 w - -|h2h4 b2f2 f3e4 f2f6|1184|i
0O2Dq|4r3/p1k5/8/5R2/2B2Kp1/P3Pb2/8/8 w - -|f5h5 e8e4 f4g3 e4c4|1184|g
0BrHk|8/8/2R5/8/5Kpk/5N2/5rP1/8 b - -|g4f3 c6h6|1184|aA
0PYDl|8/1q5k/1b5p/5p2/1P3P2/1QBr3P/6P1/5R1K w - -|f1d1 d3h3|1184|ah
0vYnJ|1nk5/p5q1/1p1p4/1PpPp3/2P1P3/P1Q5/4KBPr/6R1 b - -|h2g2 c3h3 g7g4 h3g4 g2g4 g1g4|1185|ty
0Th1T|r1bq1b1r/pp1k2pp/3p1n2/3N1P2/2pp1B2/5Q2/PP3PPP/2K2BNR b - -|c4c3 f1b5|1185|a
00kWx|8/8/1p2pk2/p1p5/P1Pp2PK/1P1P4/8/8 w - -|g4g5 f6g6 h4g4 e6e5|1186|vwz
1f72f|r1bqk3/1ppp1p2/p5pr/2b1P3/4n3/1BN5/PPP3PP/R1BQ1R1K w q -|c3e4 h6h2 h1h2 d8h4|1186|bmpy
0FuFJ|4k3/1pN2rpp/p1n5/8/2Q5/4q3/PP4PP/3R3K b - -|f7c7 c4g8 e8e7 g8g7|1187|s
1EH2y|1r4k1/2Q2ppp/4b3/p2p4/3q4/1P6/P1P5/1K2R3 b - -|b8c8 c7c8 e6c8 e1e8|1187|bdm
1HcuU|r5rk/p1R3pp/4p3/8/3P1N2/6QP/Pn3PPK/1q2B3 b - -|b1e1 f4g6 h7g6 g3h4|1187|bm
0fK4v|1R6/6p1/1p4kp/p7/6R1/1P4KP/2r2rP1/8 b - -|g6f6 b8f8 f6e5 f8f2|1187|A
0fkRt|3r1r2/pp3p2/1b2k1n1/3R2pQ/q5N1/6B1/P4PPP/3R2K1 w - -|h5g5 a4d1 d5d1 d8d1|1188|bt
1JTIv|5r1k/Q2R1n2/4qPp1/1p2p1P1/2p1P3/2P2B2/P5K1/8 b - -|f7g5 d7h7 g5h7 a7g7|1188|bmq
11ZzX|4r1k1/p1R2ppp/2Q3n1/4P3/5P2/1Pp4P/P1r3PK/4q3 b - -|e1f2 c6e8 g6f8 e8f7 g8h8 f7f8|1188|cfo
0W0TD|r3k2r/5pp1/4p1p1/2n1P3/Pp3PP1/4P2P/2PK4/RR6 b kq -|a8a4 a1a4 c5a4 b1b4 h8h3 b4a4|1189|k
1Nioy|8/3k2pp/4p3/4KpPP/5P2/5P2/8/8 w - -|h5h6 g7h6 g5h6 d7e7|1189|vwz
0YOrc|r1b2rk1/p1p2ppp/2p5/8/2BPp3/2P1nq2/PP1K1P2/RN1Q2R1 w - -|d1f3 e3c4 d2e2 e4f3|1189|fr
0qY1n|r5k1/p5pp/2n5/1p1b2B1/2pP4/2P3Q1/PP2r1PP/5RK1 w - -|g3d6 e2g2 g1h1 g2g5 d6d5 g5d5|1189|gj
1ZK1x|6k1/5ppp/4pn2/1p1qN2Q/p1pr4/6PK/1P3P1P/8 b - -|d4e4 h5f7 g8h8 f7f8 f6g8 e5f7|1190|ce
0CAZh|3r3k/4b1p1/5p1p/3Bp3/1p6/2p3P1/1B3P1P/3RK3 w - -|b2a1 c3c2 d1c1 d8d5|1190|n
1ElhB|3r4/p2P1pkp/4pn2/1B4B1/8/P7/6P1/6K1 b - -|d8d7 g5f6 g7f6 b5d7|1191|r
1WqP2|5rk1/2p2Qpp/p1B5/8/3PR1Pq/2P4b/Pr3P1P/R5K1 b - -|f8f7 e4e8 f7f8 c6d5 g8h8 e8f8|1191|cdo
1NTph|7r/p1k5/P1R2p2/5Pp1/3R4/3P2qp/1PP3B1/7K b - -|c7b8 d4b4 b8a8 c6c8|1191|bj
0FETs|2b5/4k3/4p1p1/3p1rNp/1p1K1P1P/1P1NR1P1/8/3r4 b - -|c8a6 e3e6 e7f8 e6a6|1191|g
14prN|3k1r2/4R3/2p2P2/6P1/pp6/5K2/P1P5/8 w - -|g5g6 f8f6 f3e4 d8e7|1191|A
0DC0x|r4b1r/pp1Nkp2/4bp1p/1np5/8/6N1/PPP2PPP/2KRR3 b - -|a8d8 g3f5 e7e8 d7f6|1191|bho
1T2NJ|r2qr1k1/1p3ppp/p4n2/8/Pb3P2/1PNQ3P/1BP1n1P1/2KR3R w - -|c3e2 d8d3 d1d3 e8e2|1192|kr
07zSM|5r1k/6pp/6p1/3Q2P1/2B4q/pP6/Pb6/1K5R b - -|h4f4 h1h7 h8h7 d5h1 f4h2 h1h2|1192|cmp
0R3dh|1k1r4/1P6/2Bp4/R7/2b2p1p/P5rP/7K/5R2 b - -|c4f1 a5a8 b8c7 a8d8 c7d8 b7b8q|1192|np
0FAkv|rnb2r1k/ppRpNQpp/1b5n/4P1N1/8/8/Pq1BK1PP/5B1R b - -|h6f7 g5f7 f8f7 c7c8 b6d8 c8d8 f7f8 d8f8|1193|cd
0MjyZ|8/8/1KP3p1/7p/1k5P/5bP1/8/8 b - -|f3c6 b6c6 b4c4 c6d6 c4d4 d6e6 g6g5 h4g5|1193|f
1VB0b|8/2p2ppk/1p2p2B/p3Pn1P/6Q1/2Pr1P2/qP5P/6RK b - -|g7h6 g4g8|1193|a
03JlF|5rk1/2p3p1/p1q1pn1p/1p2p3/4P2P/1QP2N1P/PP4P1/3R2K1 w - -|f3e5 c6c5 d1d4 c5e5|1193|g
1X0zu|5k2/p4pp1/1pp5/8/1q4P1/3P4/PPP2Q1r/2K1R3 w - -|f2g3 b4d2 c1b1 d2c2 b1a1 c2b2|1193|c
02cdm|r2qk1nr/p2b1ppp/2pbp3/2ppN3/5P2/1P2P2P/PBPP2P1/RN1QK2R b KQkq -|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1194|hl
0Qor6|k7/P2R4/4K2p/8/8/8/7r/8 w - -|e6d6 h2d2 d6c7 d2d7 c7d7 h6h5 d7d6 h5h4 d6d5 h4h3|1194|uA
0LmpF|3r2k1/p4pp1/1p5p/4p3/1P1q4/P4QP1/3r2BP/R2R3K w - -|d1d2 d4a1 g2f1 d8d2 f3a8 g8h7|1195|fhj
1Yfuh|r6k/ppp3p1/6Q1/3pqr2/6R1/2B4P/PPP1pb1P/2KR4 w - -|c3e5 f2e3 d1d2 e2e1q|1195|bhno
0QTq5|8/8/1p3p2/1p2k1p1/pP2P1P1/P2KP3/8/8 b - -|e5d6 d3d4 d6e6 e4e5 f6e5 d4e4 e6d6 e4f5 d6d5 f5g5|1196|vwz
04JQd|8/8/5p1p/5R2/2K5/2P3k1/Pr6/8 b - -|b2f2 f5f2 g3f2 a2a4 f6f5 a4a5 f5f4 a5a6 f4f3 a6a7|1196|nuA
0gOxy|6r1/3kr1p1/2R4p/8/8/8/2R3PP/6K1 b - -|d7e8 c6c8 e8f7 c2f2 f7g6 c8g8|1196|oyA
0VyK5|2b5/2P2p2/5Bpk/3BP2p/7P/6P1/r7/6K1 b - -|a2d2 f6g5 h6g7 g5d2|1196|g
1mrue|3r2k1/pp3rpp/2p1p3/2p1B3/2PnPP2/1P5P/P5P1/3R1RK1 w - -|d1d3 d4e2 g1f2 d8d3|1196|j
0Jfs3|rn2k3/ppp1Np2/5np1/3P4/2BN4/6qr/PPP2KP1/R1BQR3 w q -|f2e2 g3g2|1196|a
0WzKz|8/8/1p1kp3/3p1p2/8/2QK2P1/PP4r1/8 w - -|d3d4 e6e5 d4d3 g2g3 d3d2 g3c3|1197|isC
1HxUz|2r3k1/p4pb1/6p1/3P4/8/PP4P1/2r2R1P/1N3R1K w - -|d5d6 c2f2 f1f2 c8c1 h1g2 c1b1|1197|gq
1fvgI|2k1r2r/1p2pQ1p/p1qpp1p1/6P1/2n1PP2/2N5/PPP4P/2KR3R b - -|c6b6 f7e6 c8b8 e6c4|1197|g
0E2YV|r4r1k/pR2Nppp/3q4/3B4/Q2n4/8/P4PPK/5R2 w - -|h2g1 d4e2 g1h1 d6h6 a4h4 h6h4|1197|c
1dlwn|r2qk2r/ppp2ppp/8/3nn3/1b4b1/2N1P3/PP1BNPPP/R2QKB1R w KQkq -|c3d5 e5d3|1198|ae
1MzhP|5rk1/3b1ppp/p3p3/Q7/3Bn2b/4P3/PP2BPqP/3RKR2 w - -|a5h5 h4f2 f1f2 g2f2|1198|bx
0H27F|3r2k1/5ppp/p3p3/8/4N3/8/QP1p1qPP/2R4K w - -|c1d1 f2e1 d1e1 d2e1q|1198|bdn
0Ji57|5r2/P1k4p/3Np1p1/3bP1P1/R2K3P/8/8/8 w - -|h4h5 f8f4 d4c5 f4a4 h5g6 h7g6|1198|i
1E4Cc|2rk3r/pRq1np2/4pNp1/3pQ2p/7P/P7/1P3PP1/5RK1 b - -|c7b7 e5d6 b7d7 d6d7|1198|b
07Qdz|r1b1k1nr/1pp1qppp/1p6/4n3/1P1p4/P4N2/1B1NPPPP/R2QKB1R w KQkq -|b2d4 e5d3|1199|aeh
0Wk7N|6k1/1p2pp1p/1Nnp1qp1/p2N3P/Prn1P1P1/1P2QP2/1KPR4/5R2 w - -|b2b1 f6b2|1199|a
1QuvG|r4rk1/2q3pp/p1p1pp2/1p6/4Nn1Q/6R1/PPP2PPP/4R1K1 b - -|e6e5 e4f6 f8f6 h4f6|1199|hy
1ZvRV|2r2k2/3R1p1r/p4Q2/2q1p2p/2P4P/1P6/PK4P1/N7 b - -|h7g7 d7d8 c8d8 f6d8|1199|b
0Q0Pd|r3r1k1/p2n1pp1/1ppb1q1p/3p3b/3P4/3BPN1P/PPQN1PP1/R4RK1 w - -|c2c6 d6h2 g1h2 f6c6|1199|j
1hdGX|2r3k1/1b3pp1/1p2pn1p/1B2N3/Pq2p3/2b3QP/4R1PB/4R1K1 w - -|e1c1 c3d4 g1f1 c8c1|1200|j
0BTSe|r2r1nk1/1q4bp/p3p3/2p1B2Q/2NpR3/8/PPP3PP/5RK1 b - -|b7e4 h5f7 g8h8 f7g7|1200|by
0OvMp|2b5/6kp/p2P1p1q/PppQb3/7p/6P1/1P3P1K/1R1R4 w - -|d6d7 h4g3 h2g2 h6h2 g2f3 h2f2|1200|j
0y9oO|3rrk2/3q1ppQ/b2Np1N1/p3P3/3P4/P1p3n1/2B2PPK/2n5 b - -|f7g6 h7h8 f8e7 h8g7|1201|bos
0qVne|8/2p1k3/1p1p1r2/pP4rp/2P1P2R/P3KB2/5PP1/8 w - -|h4h5 f6f3 e3f3 g5h5|1201|r
13MMQ|4k2K/p4q2/2p1p3/5p2/1Q4P1/8/P7/8 b - -|f7f8 b4f8 e8f8 g4g5 f8f7 h8h7|1201|uvC
07YoN|6rk/1p6/p7/3N4/3Pp3/2P1P2p/Pn2KRrR/8 b - -|b2d3 h2h3 h8g7 f2g2|1202|s
1L8dV|2kr3r/pp4pp/1nnqbp2/8/5B1Q/2P5/PPB2PPP/R3R1K1 b - -|g7g5 f4d6 g5h4 e1e6|1202|k
1WUjy|8/2p3kp/1p3Rp1/p2r4/P2PN3/2P3P1/1P3K1P/2b5 w - -|b2b3 d5f5 f6f5 g6f5 e4c5 b6c5|1203|l
1gk0g|r1bq3r/p3pQbk/2p3pp/3p4/8/3BB3/PPP2PPP/R4RK1 b - -|d8e8 d3g6|1203|ah
0rAZT|2r2rk1/pp1bpp1p/3p2p1/q4P2/1n2P1QP/1PN5/PBP3P1/1K1R1B1R w - -|c3d5 a5a2 b1c1 c8c2|1203|b
1gs8Y|r2qk2r/p1pnbp1p/4P1p1/2p1P2Q/3p4/2NBB3/PPP3PP/R4RK1 b kq -|g6h5 e6f7 e8f8 e3h6|1204|bnx
0VTAN|r3k1nr/3n1ppp/2p1p3/q1Pp4/3Q4/4P3/P2N1PPP/R3K1NR b KQkq -|a5c5 d4g7 e8e7 g7h8|1204|l
0qSah|8/5p2/p3p1pk/4P3/5P1K/2P5/P2Q1PqP/8 w - -|f4f5 g6g5 d2g5 g2g5|1204|C
0D8vH|rn1qkb1r/pp2pp1p/3p2p1/2n1N3/2B3b1/2P5/PP3PPP/RNBQK2R b KQkq -|g4d1 c4f7|1205|ax
1H29Z|8/2p2P2/p1P5/2k3R1/6KP/1p6/8/5r2 b - -|c5b4 g5f5 f1f5 g4f5|1206|A
1mtrF|3rr1k1/pp3q1p/3p1pp1/2p5/3nPP2/1P1BR3/P2Q2PP/4R1K1 b - -|a7a6 d3c4 d6d5 c4d5 d8d5 e4d5|1206|h
0NCST|2rr2k1/1pq2ppp/1n2p3/pP6/P1pN4/4P3/1Q3PPP/R1R3K1 b - -|f7f6 d4e6 c7e5 b2e5 f6e5 e6d8|1206|g
1UaBH|R4rk1/5ppp/1p3b2/5b2/8/Q2p1PB1/1Pq5/4R2K b - -|f8c8 e1e8 c8e8 a8e8|1207|bdt
0a4Yx|8/8/8/4kp1p/7P/5KP1/8/8 b - -|e5f6 f3f4 f6e6 f4g5 e6e5 g5h5 f5f4 g3f4|1207|wz
03Xd6|r1b1r3/ppp2p2/3pk3/4n1B1/8/2N4Q/Pq4PK/5R2 b - -|f7f5 h3f5|1207|a
09V7o|8/2K3k1/7p/1R4pP/5rP1/5P2/8/8 w - -|b5f5 f4f5 g4f5 g7f6|1207|A
0M79r|5r2/3R1Bbk/Q5p1/1p2qp1p/4p3/7P/5PP1/6K1 b - -|e4e3 a6g6 h7h8 g6h5 g7h6 h5h6|1207|c
0uS5h|3r2k1/4bppp/8/Q2b4/6q1/P3B3/B4PPP/3R2K1 w - -|d1d5 g4d1 d5d1 d8d1 a5e1 d1e1|1208|cdmt
05HoS|r3k1nr/pp2npp1/2p4p/4q2P/6b1/2N1B3/PPPQB1P1/3R2KR b kq -|g4e2 d2d7 e8f8 d7d8 a8d8 d1d8|1208|cdm
0oKrB|3r3k/1p4p1/3Nn2p/8/PR3QP1/3R3P/1P4BK/2r1q3 w - -|f4g3 e1g1|1208|a
131bq|1n3rk1/6pp/7N/8/3q4/8/Q4RPP/1q3BK1 b - -|g8h8 a2g8 f8g8 h6f7|1209|bem
1f9se|1r4k1/4qppp/4p3/3pQn2/p1pP4/PrP4P/1P1NRPP1/1R4K1 b - -|b3b2 e5b8 b2b8 b1b8 e7f8 b8f8|1209|ty
19keZ|2r3k1/3q1pp1/1P2p1p1/p7/1n6/Q3P1B1/P2r1PPP/1RR3K1 w - -|a3a5 c8c1 b1c1 d2d1 c1d1 d7d1|1209|cd
0r0Bu|3BR3/6pk/3r3p/1P3p2/P1p5/2b5/2P2PPP/5K2 w - -|d8c7 d6d1 f1e2 d1e1 e2f3 e1e8|1209|i
19wMX|3r4/3r1pp1/1pk1p1p1/p3P3/P2pKP2/1P1R3P/1P4P1/3R4 b - -|c6c5 d1c1 c5b4 c1c4|1209|bA
0nlK7|8/p2r1k1p/1b3p2/8/3r1P2/3B3P/PPP4P/R1K3R1 w - -|a2a3 d4d3 c2d3 b6g1|1209|j
1Licw|r1b2rk1/pp4pp/4p3/3p1p2/1q1PnP2/3BPNPP/1P6/R2QKNR1 w Q -|e1e2 b4b2 f1d2 e4c3 e2f2 c3d1|1210|g
12MfB|8/5pk1/4pq2/7Q/4P2p/PP1B2p1/6P1/6K1 w - -|e4e5 f6f2 g1h1 f2e1 d3f1 e1f1|1210|c
1RPDv|2kr1b1r/2p3pp/p7/qp3p2/4NB2/6Q1/PP3PPP/2R1n1K1 b - -|f8d6 e4d6 d8d6 f4d6|1211|h
0MzWy|QR6/6k1/8/6K1/6P1/8/r7/5q2 w - -|a8a2 f1f6 g5h5 f6h6|1211|b
0attP|3r3k/1p1b1Qbp/p5p1/3R4/8/8/PP2q1PP/3R3K w - -|d5d7 e2d1 d7d1 d8d1 f7f1 d1f1|1212|cdt
1hqSp|3r2k1/5pp1/p6n/1b5Q/2pB4/q3P1PP/5PB1/2R3K1 w - -|c1c3 a3a1 g1h2 d8d4 e3d4 a1c3|1212|k
1Q1wq|1R6/8/r1k5/p4P2/1p6/8/6K1/8 b - -|a6b6 b8b6 c6b6 f5f6 b4b3 f6f7|1212|nA
1VVfh|8/7Q/p3Rr1p/6pk/4n1P1/1P2rq1P/1P4RK/8 b - -|h5h4 h7h6 f6h6 e6h6|1213|bmt
0pLin|r7/2q1k3/3pP3/1p1N1p2/4pP2/1p5P/1PP4K/6R1 b - -|e7d8 g1g8|1213|a
1IiLA|2r5/4k1pp/p2b4/1p6/3Pq3/4Pb1P/Q2K1R2/5R2 w - -|f2f3 d6b4 d2e2 c8c2 a2c2 e4c2|1213|cg
1IrFg|r2q1rk1/pb1n1ppp/1p2p3/3n4/1b1P4/1QN2NP1/PP1B1PBP/R4RK1 b - -|d7f6 c3d5 b7d5 b3b4|1214|k
0dwZT|8/8/1pbk4/p1p2p1p/P1P1pP1P/N1P1K1P1/8/8 w - -|a3b5 c6b5 c4b5 d6d5 e3e2 d5c4|1215|w
1Wflh|r1bqk1nr/p2pbppp/2p1p3/2p1N3/4P3/2N5/PPPP1PPP/R1BQK2R b KQkq -|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1215|hl
0CBr6|3Q4/n7/pk1p4/3Pb3/1p6/q2B4/2P1K3/8 b - -|b6c5 d8c7 a7c6 c7c6 c5d4 c6c4|1215|cg
0bg6I|3R4/3k2P1/1p2p3/p1p3K1/8/8/8/r7 b - -|d7d8 g7g8q d8d7 g8g7 d7c6 g7a1|1216|gny
0MSUP|8/8/7p/1p1pk1pP/1P3pP1/2PK1P2/8/8 b - -|e5d6 d3d4 d6e6 d4c5 e6e5 c5b5|1217|wz
1T63f|r4r2/bp2R2k/p5n1/3q1pQN/1P1P4/P5P1/5P1P/6K1 b - -|f8f7 h5f6 h7g7 f6d5|1217|gh
1bf6h|r1bQ2nr/pp3kpp/3p4/8/8/8/P4PPP/qNB1R1K1 b - -|a1f6 d8e8|1217|a
0DJnC|5q1k/ppp4p/3p3b/4p3/4P1Q1/3B2P1/PPP4P/7K w - -|g4d7 f8f3 h1g1 h6e3|1217|b
0Qm4h|8/1p2bpQ1/3p3p/2p1p2k/4P3/3Pq1PK/P7/8 b - -|e3g5 g3g4 g5g4 g7g4|1218|bt
1jGfy|4B3/p1p5/7p/4b2P/2R3k1/6p1/P1P2r2/6K1 b - -|g4f3 e8c6 f3e3 c4e4 e3d2 e4e5|1218|g
0IOe0|rnb1k2r/pp1n1ppp/8/q1bQP3/8/5N2/PP2BPPP/RNB1K2R w KQkq -|c1d2 c5f2 e1f2 a5d5|1219|jx
0auSX|r7/2q3k1/2pb3r/1p1pNQ2/3P3p/P3P3/4B1PK/R7 b - -|a8f8 f5g5 g7h8 g5h6|1219|o
0UQCT|r6r/pppk1pQp/2bn4/5P2/7q/1N6/PPP3PP/R1BK2R1 b - -|h4h2 b3c5 d7c8 g7h8|1220|s
1la0Z|8/6k1/8/PpP1bp1p/7P/6PK/8/8 b - -|e5d4 c5c6 d4e5 a5a6|1220|B
0XHZi|8/4kp2/r2p2p1/1qpPp3/4P3/1P3P1R/P7/K1Q5 w - -|a1b2 b5e2 c1c2 a6a2 b2a2 e2c2|1220|op
1agzY|r1b2r2/ppp1Npbk/3p2n1/6B1/2PN4/7P/PP1nB1P1/4RRK1 w - -|g5d2 g7d4 g1h1 g6e7|1221|f
0mXah|8/5r1k/q5p1/2P4p/P6P/4Q1P1/2P1R2K/8 w - -|e3e6 f7f2 e2f2 a6e6|1221|o
067XK|2b5/p1p2kqp/1p1p2p1/3P4/1PP5/4QPn1/P2K2P1/R2R4 w - -|d1e1 g7b2 d2d1 b2a1|1222|s
14sg7|8/8/8/P1k4p/2P1pp1P/4p3/4K1P1/8 w - -|e2e1 f4f3 g2f3 e4f3|1222|wz
0GrCZ|r5k1/6bp/p1p3p1/2NbB1q1/2pQ4/5r2/PP4PP/R3R1K1 w - -|e5g7 f3f1 e1f1 g5g2|1222|bmy
11fjA|r1bqkb1r/ppp2ppp/2n2n2/8/4N3/1BPp1Q2/PP1P1PPP/R1B1K1NR b KQkq -|f6e4 f3f7|1223|ax
0nzwf|8/8/pPkNp3/n3Pp1p/3K1P2/7P/6P1/8 w - -|d6c4 a5c4 b6b7 c6b7|1223|B
0IyHm|1q6/6p1/4ppk1/2Rp4/pP1P1PP1/P3PNK1/3R4/7r w - -|g3g2 b8h8 f4f5 e6f5 g4f5 g6f5|1223|u
0H7xu|8/8/8/8/8/1p2kN2/1Kp5/8 w - -|f3e1 e3d2 e1f3 d2d1 b2b3 c2c1q|1224|nvB
0seVK|1R6/8/8/p1k4r/P1P2p2/1K2bP2/8/8 b - -|e3d2 b8b5 c5d6 b5h5|1226|i
03BAr|2rq2k1/1p3p1p/p3p1pP/3pP1Q1/1P1P4/5N2/2R2PP1/6K1 b - -|d8g5 c2c8 g5d8 c8d8|1226|bf
1lhf7|3r1k2/p4pp1/5N1p/1rq5/4Q3/6P1/P4PKP/3R4 b - -|c5e7 f6h7 f8g8 e4e7|1226|o
0ZowD|8/8/3k2p1/2p1p2p/p1P1K1P1/P6P/8/8 w - -|g4h5 g6h5 e4f5 h5h4|1227|vwz
1kbJP|r4rk1/p1p3pp/2p5/3p2q1/3Q1b2/2P3RP/PP3PP1/1RB3K1 b - -|f4g3 c1g5 g3f2 d4f2 f8f2 g1f2|1227|f
1SCWy|8/3N4/8/4p3/2p2nPR/8/1k5P/3K4 w - -|g4g5 c4c3 d7e5 c3c2|1227|n
0ueqf|2N5/1p6/k7/3p1R2/PP4p1/2n5/6r1/2K5 b - -|g4g3 f5f6 b7b6 f6b6|1227|b
1JNiL|Q7/7p/6p1/4bp2/P2pk2P/1q4P1/5PK1/8 b - -|b3d5 f2f3 e4d3 a8d5|1227|o
0v3Rb|8/1p6/p1p1k3/P4p1p/1P1P1P1P/2K5/8/8 b - -|e6d6 c3c4 d6d7 c4c5 d7e6 c5b6 e6d6 b6b7|1228|wz
0zzxy|8/1Q6/p3p1k1/4b3/P4qP1/8/6R1/R4r1K w - -|a1f1 f4f1 g2g1 f1h3|1228|b
1SrKI|7k/R6P/4p3/6K1/8/6P1/p7/r7 b - -|e6e5 g5g6 a1c1 a7a8 c1c8 a8c8|1228|cyA
0gmXL|2rb2k1/pp4pp/2n1b2r/1P6/4N3/P4N2/6PP/1BRR2K1 b - -|c6e7 c1c8 e7c8 d1d8|1229|hk
0iaqp|8/8/p3k3/Pp3r1p/3R3P/2PK4/8/8 w - -|d4d8 f5d5 d8d5 e6d5|1229|wA
12RNR|Qnr3k1/p3pp1p/3p2p1/qp6/8/2b2N1P/1P3PP1/1BKR3R w - -|b2c3 a5c3 b1c2 c3c2|1229|b
0S6m6|4rkr1/3R3p/6p1/8/8/4b2P/3N2P1/4R2K b - -|e3d2 e1f1 d2f4 f1f4|1229|b
0ngtQ|6k1/3R4/6pB/2b2p2/7P/5KP1/r7/8 w - -|d7c7 a2f2|1229|a
0IUHG|8/R4pk1/4p1p1/3pP1P1/2pP4/2P2KP1/1r6/8 w - -|a7a3 b2b3 a3a1 b3c3|1230|sA
0Ib8u|2k4r/ppp5/1qn2p2/4rp2/2QP1b2/1NPK1P1P/PPN1p1P1/R6R w - -|d4e5 c6e5 d3e2 e5c4|1230|g
0fmUM|7Q/1pk5/2q2pNn/2r1p2p/6p1/8/P4PPP/3R2K1 b - -|h6f5 h8d8|1230|a
1eCPE|5r2/5pk1/p2p2r1/4pQ2/P1P5/4PK1P/6P1/8 w - -|g2g4 g6f6 f5f6 g7f6|1231|hC
1KuYy|8/1pR4p/4b1pk/pp3P1q/4p3/P3P1QP/3r2PK/8 b - -|e6f5 g3f4 h5g5 c7h7 h6h7 f4g5|1231|o
1hrcb|1r1rb1k1/4n2R/p1p3p1/2Np1pQ1/3PnN2/qP6/P1B2PP1/1K2R3 w - -|g5h6 e4c3 b1a1 a3a2|1232|b
1c3M6|2krr3/ppp2pp1/2n3bp/8/4P1P1/2qBQN1P/P1P2P2/2KR3R w - -|d3b5 c3a1|1232|a
1lIkc|rn3k1r/pb2q1p1/2p2p1p/3np2Q/p1B5/1P2B3/P1P2PPP/3R1RK1 b - -|d5e3 d1d8 e7d8 h5f7|1232|bm
0J54E|5rk1/5p2/2Q4p/2P3p1/4P3/5P2/1b1p2PP/1Rr2RK1 w - -|b1b2 c1f1 g1f1 d2d1q f1f2 d1d4|1233|npC
0Jkyy|8/8/3p4/1K2pp2/2P1P1k1/3P4/8/8 w - -|b5c6 f5f4 c6d6 f4f3 c4c5 f3f2 c5c6 f2f1q|1233|nuz
0QQpg|4r2k/1p3rpp/p7/3BPb2/P2p3Q/6P1/1P2q2P/2R2R1K w - -|c1e1 f5e4 d5e4 f7f1 e1f1 e2f1|1233|cjy
0YfNt|2kr1b1r/pppnp1p1/6Bp/3q4/3P2PP/2B5/PPP2P2/R2QK2R w KQ -|h1h3 d5e6 d1e2 e6g6|1234|g
1jjzA|rnb2rk1/ppp1ppbp/6p1/3qN3/3P4/7P/PPP1BPP1/R1BQK2R b KQ -|d5g2 e2f3 g2h1 f3h1|1235|l
0sNZI|r1bq2kr/pp2p1bp/2np1p2/7Q/4P3/R7/2PPNPPP/1N2K2R b K -|d8b6 h5e8 g7f8 a3g3 c8g4 g3g4|1235|cy
0fK15|4r1kb/p3pp1p/2N3pB/q7/1r3P2/2N5/PPPQ2K1/1R1b4 b - -|a5f5 c6e7 e8e7 d2d8 e7e8 d8e8|1235|cgm
0fXmA|N1b2b1r/ppBk1p1p/2n1pq2/3p2p1/3P4/2n5/2Q2PPP/R3KBNR w KQ -|c2c3 f8b4 c7a5 b4c3|1235|h
08mt3|N1bk3r/1p1p1ppp/p1n5/3Q4/2q5/2P1B3/P1P2PPP/R3R1K1 b - -|c4d5 e3b6|1235|a
1i5b9|r2r2k1/3R1pp1/1p2p2p/2p3q1/P1P1Q3/1P3P2/6PP/3R2K1 b - -|d8d7 e4a8 g8h7 d1d7 g5c1 g1f2|1236|fr
1FZLk|5r2/1p1kb3/p1pp4/3Pp1p1/2P2rRp/4NP1K/PP1N4/5R2 w - -|f1g1 f4f3 d2f3 f8f3 h3g2 f3e3|1236|gy
1Z809|8/4k3/3b4/5PP1/1p6/1BpK4/8/8 b - -|d6f4 f5f6 e7f8 g5g6|1237|B
0tMv4|6k1/5pbp/8/p1RN4/1pp1PP2/4r3/PPK5/8 b - -|e3e4 c5c8 g7f8 d5f6 g8g7 f6e4|1237|g
0AAwI|5k2/2R5/p4K1P/2p5/8/8/8/6r1 b - -|g1h1 c7c8|1237|aA
0GPqB|4r1k1/p4p2/3R2pp/2p5/8/Prq1PQ2/5PPP/1R4K1 w - -|b1b3 c3e1|1238|a
0ELzp|8/1k6/p1p1p3/P1P1P2p/2Q3p1/3r2K1/3r3N/8 w - -|g3f4 d3d4 c4d4 d2d4|1238|g
0afzg|5k2/1p3p2/3b3r/3K3P/4p3/6n1/1B2B1R1/8 b - -|g3e2 b2g7 f8e7 g7h6 e2f4 h6f4|1239|g
1ZTK6|r3nrk1/pbq2p1p/1p1bp1p1/2np2P1/5PN1/1P1BPQ2/PBPN3P/R4RK1 b - -|c5d3 g4h6|1239|a
0Fl0Q|4Q3/pp2b1rk/4p1B1/8/1nPP3P/q7/3R4/5K2 b - -|h7h6 e8h8 h6g6 d2g2|1240|m
0OIxJ|5k2/8/7p/1B2n1p1/P7/6PK/1r3P1P/5R2 w - -|f2f4 g5g4 h3h4 b2h2|1241|bo
18chW|3r2k1/1p1q1p1p/p2P1pn1/P1p5/5p2/3Q3P/1P1B2P1/4R2K b - -|d7d6 e1e8 d8e8 d3d6|1241|o
1eEwZ|5R2/p6r/2p1k3/1p2p3/4P2p/8/PPP2KP1/8 b - -|h7f7 f8f7 e6f7 f2f3|1241|vA
1GDrb|6rk/1pR2p1p/p4Pqp/8/8/3r1Q1P/P5P1/6RK w - -|f3b7 d3h3 g2h3 g6g1|1241|b
1cY26|2r3k1/1b3pp1/7p/Q3R3/3p4/P2P2P1/1qP2P1P/6K1 b - -|c8c2 e5e8 g8h7 a5f5 g7g6 f5f7|1241|c
0ZLJ4|4r3/p1p1r3/7p/1bN1Pk2/5p2/1P3K2/P1P2PP1/3RR3 w - -|a2a4 b5c6 f3e2 e7e5|1242|s
0FMl9|2r3k1/1Q3pp1/3p1q1p/p3n3/Pp2P3/1P4PP/5PB1/2rR1RK1 b - -|c1d1 b7c8 g8h7 f1d1|1242|fr
1iJJo|8/8/8/7B/3k1p2/8/2r2PK1/8 b - -|d4d3 h5g6 d3c3 g6c2 c3c2 g2f3|1242|i
0JkJ7|2r3k1/p1r2p1p/1q2pQp1/2n5/2R3N1/4P2P/5PP1/5RK1 b - -|c5d7 g4h6 g8f8 f6f7|1242|b
11lBy|8/pp1n3p/4k1p1/Pq6/2NQ1pP1/1P3P1P/6K1/8 b - -|b5b3 d4d6 e6f7 d6d7|1242|o
1GMUu|Q2b3r/p2nkppp/4b3/q3p3/2P1P3/8/P2B1PPP/2R1KB1R w K -|d2a5 d8a5 e1d1 h8a8|1242|j
0kuMo|r1b1k2r/ppppqppp/8/3PN3/1b1n4/6P1/PP1PPP1P/R1BQKB1R w KQkq -|e5d3 d4f3|1243|aeh
1HxMN|rn3rk1/4ppbp/p1p3p1/1pPq2B1/1P1P2b1/5N2/P3BPPP/R2Q1RK1 w - -|h2h3 g4f3 e2f3 d5g5|1243|k
0pwjJ|r4r2/pQ5k/2nbqn2/2p1p1Bb/2PpP1N1/3P3P/PP3PB1/R3K1R1 b Q -|e6d7 g4f6 f8f6 b7d7|1243|g
02fdp|4r2k/p1p3p1/Q6p/8/3q4/3B4/P1P2PPP/3K3R w - -|h1e1 d4a1 d1d2 a1e1|1243|b
0OujE|4r1k1/2p2ppp/3pq3/3b4/Q7/4bP1P/1P3BP1/4R2K b - -|e3f2 a4e8 e6e8 e1e8|1244|bdt
1Oy2s|3r1k2/p4pq1/1p2p3/PPnn4/7Q/5B1P/5PP1/3R2K1 b - -|g7f6 h4f6 d5f6 d1d8|1244|k
1LUcw|8/8/4kp2/6p1/3KP1P1/8/8/8 w - -|d4e3 e6e5 e3d3 e5f4|1244|wz
1PnVu|r3nrk1/pp1n1pp1/2p1b1q1/3pp2N/7Q/2PP1N2/PP2PPB1/R3K2R b KQ -|g6g4 h5f6 g7f6 h4h8|1244|bmqy
1SNLr|8/1n6/3p1N2/p2Pp3/P3Pp2/5P1p/8/5K1k b - -|h3h2 f6g4 b7c5 g4f2|1244|bB
00NUS|4rk2/pbp2pp1/1p1b4/3P1q2/QPBPN3/1KP2P2/P5r1/R3R3 w - -|e4d6 f5c2 b3a3 c2b2|1244|b
0Wgvy|5rk1/1b3r1p/p1n3p1/1pNB4/6nq/P1PP4/1P2Q2N/R3R2K w - -|c5b7 g4f2 e2f2 h4f2|1244|y
1TsQj|3r2r1/2p5/1p1p1k1p/p3n1bR/2P1B3/1PB2p2/P4P1P/3R3K b - -|g5f4 h5f5 f6e7 f5f4|1244|g
16OIG|r4rk1/p1p2ppp/1p2p3/5q2/3Pn3/4P3/PPQBBP2/R4K1R w - -|h1h2 e4g3 f1e1 f5c2|1244|hj
1bnkG|rn2k2r/p1pp1pp1/1p3q2/3P3p/P1b1p1nN/2b1P1P1/3NQP1P/1RB1KB1R w Kkq -|e2c4 f6f2 e1d1 g4e3|1245|bhx
0jjCi|8/6Kp/8/8/8/5k2/5P1P/8 b - -|f3f2 h2h4 f2g3 h4h5 g3g4 h5h6|1245|uz
0pYbv|8/8/6b1/p5P1/7P/1k6/1BpK4/8 w - -|b2a1 b3a2 a1e5 a2b1|1246|vB
0WC3o|5r1k/pppq4/6R1/4p1NP/2P1P1p1/P2P2K1/1P6/8 b - -|f8g8 g6h6 h8g7 h6h7 g7f6 h7d7|1246|iy
1S5AJ|8/6RN/2p5/8/7P/2p3Pk/5rr1/4R1K1 w - -|g1h1 g2h2 h1g1 f2g2 g1f1 h2h1|1246|cy
0sepz|r4r1k/1b3pqP/pp1Q4/4p3/2Pn4/1P1B3P/PB4P1/1R3RK1 w - -|d6b6 g7g2|1247|ay
0nLtC|r2r2k1/1R3pp1/p6p/3p4/1P1P2bn/PB2PNq1/4Q1P1/5RK1 w - -|e2f2 h4f3 f2f3 g4f3|1248|hy
0yPKd|r2r1bk1/p1R2ppp/4p3/3pP3/5P2/P7/1P3BPP/5RK1 w - -|f2a7 a8a7 c7a7 f8c5 g1h1 c5a7|1249|gmp
0LIYZ|r2r2k1/1Q2Rp1p/p5pB/8/2n3NP/2b5/PPP2P2/1K6 w - -|e7f7 d8d1 h6c1 c4d2 b1a1 d1c1|1249|co
1SEtU|r1b2rk1/p5np/2pQ2p1/2p3q1/4P1pb/2NP4/PPP2p1P/R3NR1K b - -|f2e1r d6f8|1249|ay
0glEF|5rk1/pp3q1p/2p3p1/2np3n/1P1N2Q1/4P2P/P1P5/R1B2BK1 w - -|c1b2 f7f2 g1h1 h5g3 g4g3 f2g3|1249|y
0aAKX|4r1k1/1p4pp/p3qp2/6Q1/3B4/P1P4P/1P2nPPK/3R4 w - -|g5e3 e6d6 h2h1 e8e3|1249|j
17f9X|1n1r2k1/1b4pp/1p1Rpb2/4Np2/1PP1p3/4P1P1/5PBP/B5K1 w - -|d6b6 d8d1 g2f1 d1a1 b6b7 f6e5|1250|gk
0VMPr|8/1kp5/p7/P3K2p/7P/8/8/8 b - -|c7c6 e5d6 c6c5 d6c5|1250|wz
0ZWCv|2rr4/3nkp2/1p2p1p1/pP4Np/1b1P1B2/1P5P/4KP2/2R3R1 b - -|b4d6 f4d6 e7d6 g5f7 d6e7 f7d8|1250|gp
0beko|7Q/8/6p1/6kp/1P3P2/P5P1/6K1/2qq4 b - -|g5f5 h8e5 f5g4 e5e6|1251|bC
06tZw|5r1k/6pb/2p3np/pp6/3Qn3/P1NPP2P/BPP3Pq/R3RK2 w - -|f1e2 h2g2 e2d1 g2d2|1251|b
10jVo|8/1p6/2p2k2/1pPp3p/3P3P/P3P1K1/8/8 b - -|f6f5 g3f3 f5f6 f3f4|1252|vwz
03DTp|8/2B2pk1/5q1p/1p1r2p1/pQ6/P6P/5PP1/6K1 b - -|f6d4 b4d4 d5d4 c7e5 g7g6 e5d4|1252|gp
1X8NL|rnb2bnr/4pNpp/p1p1k3/1p1q4/4P3/5Q2/PP1P1PPP/RNB1K2R b KQ -|d5d4 f3f5|1252|a
0r8PH|1r5k/p3qQpn/3N3p/1ppBP1b1/3p4/6PP/PP6/3R2K1 b - -|e7e5 f7g8 b8g8 d6f7|1253|bemy
1VtmX|rr4k1/1p1q1ppp/4p3/2Pp4/1P6/4P3/5PPP/2RQ1RK1 b - -|a8a4 c5c6 b7c6 d1a4|1253|s
07wr7|6k1/5pp1/3p1q1p/3P4/1p3P2/1P3QP1/4R1KP/1r6 b - -|f6c3 e2e8 g8h7 f3e4 g7g6 e4b1|1253|g
1e0Bn|2r3k1/5ppp/p3bn2/3p4/3Q4/1P2P1P1/PBq2PBP/5RK1 w - -|f1c1 c2c1 b2c1 c8c1 g2f1 e6h3|1253|h
0W0U5|3r4/p1q3kp/2p3p1/1p2bp2/1PQ5/P3P2P/R1R2PP1/3r1NK1 w - -|c4c6 e5h2 g1h1 d1f1|1254|boy
1hgmO|r6k/p2b4/2nP1r2/2p1pnBP/2P3R1/Pp6/1P1RN3/1K3B2 b - -|f6d6 d2d6 f5d6 g5f6 h8h7 g4g7|1254|y
04G9v|8/p1r3pk/8/3R4/2pp4/3r1P2/P1R1K1PP/8 w - -|c2c4 d3e3 e2d2 c7c4|1255|rA
0T1Jg|5r2/2k4p/1pp1Rp2/4p3/4P3/8/PP3PPP/6K1 w - -|g2g3 c7d7 e6c6 d7c6|1255|lA
1Dv0d|2b4k/8/p5Q1/2pB3p/7q/2P3p1/6P1/6K1 b - -|h4g4 g6h6|1255|a
0PYff|2r1r1k1/p2q1p2/1p4pp/3pPb2/3Qn3/P1B3P1/1P4PP/RB3RK1 b - -|c8c4 e5e6 c4d4 e6d7 f5d7 c3d4|1256|ns
0xiyp|8/1p6/p1q2pp1/6kp/1Q6/P5PP/6PK/8 b - -|c6d5 b4f4|1256|aC
1dr4V|8/2b5/1p1k3p/1K1N1p2/P7/7P/8/8 w - -|d5b6 c7b6 b5b6 f5f4 a4a5 f4f3 a5a6 f3f2|1256|nu
0ynQC|5bk1/2q3pp/3p1pP1/p2Pr2P/Pp6/4BQ2/1PP2R2/1K6 w - -|e3d4 e5e1 b1a2 c7c4 f3b3 c4d4|1256|g
18D69|r1bq1r1k/1pp3p1/pb5p/4Q3/4B3/P1PP3P/1P4P1/R1B1K2R w KQ -|c1h6 d8h4 e1d1 h4h6|1256|g
0jyX5|2r3k1/4Rp1p/1B4p1/3p4/8/6P1/1p2bP1P/1R5K w - -|b1b2 e2f3 h1g1 c8c1 e7e1 c1e1|1256|c
1RVtm|r2qkbnr/ppp2ppp/3p4/4N2b/2BnP3/2N4P/PPPP1PP1/R1BQ1RK1 b kq -|h5d1 c4f7 e8e7 c3d5|1257|bx
1UIMc|2r5/R7/1p3n2/4p3/3p3k/5KN1/Pr6/7R b - -|h4g5 a7g7|1257|a
06geb|5r1k/ppp3pp/2p5/8/3qr3/1Q6/PPP2PPP/R1B2RK1 w - -|c2c3 d4f2 f1f2 e4e1 f2f1 e1f1|1257|cmy
0oKh5|Q6k/6p1/p2p2Rp/5q2/2Pp1P2/1P5R/r3r3/7K b - -|h8h7 h3h6 g7h6 a8g8|1257|bm
0CWTj|3R3k/6pp/p1q3r1/4rp2/1Q2bR2/P3P3/6PP/6K1 b - -|e5e8 b4f8 e8f8 d8f8|1258|bdmt
0jKWQ|r1b5/1pp1kp1Q/p3p1r1/7P/8/P1q1p3/2PR1PP1/4KBNR w K -|h5g6 c3d2|1258|a
1iczh|r2q1k2/5n2/1p4Q1/pP1p1N2/8/6P1/1P4K1/8 b - -|a8a7 g6g7 f8e8 g7g8 e8d7 g8f7 d7c8 f7a7|1259|iosy
1V9B8|2krr3/p1p2Rpp/2p3n1/N3P3/8/2Pb2B1/P5PP/R5K1 b - -|g6e5 g3e5 e8e5 a5c6|1259|k
0J7az|r3k2r/3q4/p1pb1p2/2p5/2PpPpb1/1P1P1N1p/P1Q2P1N/R1B2RK1 w kq -|g1h1 g4f3 h2f3 d7g4 f1g1 g4f3|1259|qy
01NPD|8/5p2/6pk/3PQp2/8/p3PP2/6PK/4q3 b - -|a3a2 e5h8 h6g5 f3f4 g5g4 h8h3|1259|cC
1fQc3|r2q1rk1/p2b1pp1/4p2p/2bnNP2/2B3P1/8/PPQB3P/2KR3R b - -|d5e3 d2e3 c5e3 c1b1|1259|v
0u8qV|5r1k/5Pp1/p4q1p/1p1B3Q/P7/4P3/1Pr2PR1/n2K4 b - -|f6b2 h5h6 g7h6 g2g8 f8g8 f7g8q|1259|cmn
03CGT|r5k1/5p2/7p/4Q3/3P1Ppq/4P2P/5RPK/8 w - -|f2b2 g4g3 h2g1 a8a1 b2b1 a1b1|1259|c
0XF4i|4r3/p2qbk2/1p3p1B/3p4/1P1Qp1P1/8/7P/2R4K b - -|d7g4 d4d5 f7g6 c1g1|1259|h
1aSAu|r1b2rk1/ppp2ppp/1bn2q2/4p3/1P1P4/P1PB2N1/5PPP/R1BQK2R w KQ -|d4e5 f6f2|1260|ax
1RLAP|4rQk1/p5pp/1bN5/3pN3/2pPb2P/2P3P1/PP1q2P1/R4RK1 b - -|e8f8 c6e7 g8h8 f1f8|1260|bdo
1CybE|2r5/2P5/1pR1p3/pP3k2/P6r/2R2K2/8/8 w - -|c6b6 h4h3 f3e2 h3c3|1260|iA
0Qvwh|3r1k2/p1R1Qp2/1p4p1/3r1p1p/1p5P/3P4/Pq2B1P1/6K1 b - -|f8g8 e7f7 g8h8 f7h7|1260|b
0ymbI|8/8/8/p2k4/6p1/1P1K2P1/8/8 w - -|d3c3 d5e4 c3c4 e4f3 c4b5 f3g3|1260|z
0nHUZ|8/8/2n2k2/2Ppp1p1/3P2P1/4KN2/8/8 w - -|e3d3 e5e4 d3e2 e4f3|1261|gB
1Tn2Y|5k2/8/2pR2p1/1p4Pp/p4P2/P5q1/1PP5/KB6 b - -|g3f4 d6f6 f4f6 g5f6|1261|g
0jLgz|8/1p4p1/1p4p1/1Pk3P1/PR1R1K2/2p2P2/2r3r1/8 b - -|c2d2 b4c4|1261|aA
1Ut6m|5r2/p1pR1P1p/1p1b1kp1/8/1PP4P/PB6/6P1/7K b - -|f8f7 d7f7 f6f7 c4c5 f7e7 c5d6|1261|j
1YGJw|8/1Rr2p2/2Pk4/3p2p1/6P1/4K2P/8/8 b - -|c7b7 c6b7 d6c7 e3d4 c7b7 d4d5|1261|n
1DMG9|2r5/p5kP/bp1p2pQ/3Ppr2/2q5/2P2P2/P4K2/2R4R b - -|g7f6 h7h8q c8h8 h6h8 f6e7 h1h7 f5f7 h7f7|1262|n
0Bzxd|8/6k1/8/5p1p/7P/5KP1/8/8 b - -|g7f6 f3f4 f6e6 f4g5 e6e5 g5h5 f5f4 g3f4 e5f4 h5g6|1263|wz
1IGmm|8/7p/5K1k/p5p1/8/1P3p1B/8/8 b - -|g5g4 h3g4 f3f2 g4e2 f2f1r e2f1|1263|uB
0XDt7|2rr2k1/p4p1p/1pN3pb/1PPR4/P7/1Q2P1qP/1B2B3/2R3K1 w - -|g1h1 g3h3 h1g1 h6e3 b3e3 h3e3|1263|gy
07tpU|r5k1/1pR3Rr/p5Qp/6q1/6b1/8/PP3P1P/6K1 b - -|h7g7 c7g7 g8h8 g6h7|1263|b
1VAK9|3r2k1/5p1p/p5p1/1p6/3qB1n1/8/PPQ1R1PP/R4K2 w - -|a1e1 g4h2|1264|a
03NlW|r2q2k1/p1p1b1pn/2pp3p/5r1P/8/2N5/PPPBQPP1/R3K2R b KQ -|e7f6 e2e6 g8h8 e6f5|1264|g
1HlMH|1Q6/8/5pkp/6p1/1b2P3/3b1PK1/2q3PP/8 b - -|c2e2 b8g8 g6h5 g8f7|1264|b
0gI5S|r2q1bkr/pp1n2pp/1n2P3/3p1QP1/3p4/8/PPP4P/RNB2RK1 b - -|d8e7 f5f7 e7f7 e6f7|1264|bny
0YPGX|r4rk1/1pp3pp/p3Q2N/8/8/7P/Pq3PPK/RN6 b - -|g8h8 e6g8 f8g8 h6f7|1265|bem
018Iz|8/3P4/8/1kP2pbP/8/5K2/8/8 b - -|b5c5 h5h6 c5c6 h6h7 c6d7 h7h8q|1265|nB
1S8rA|3r2k1/ppb3pp/2pqbpn1/8/3N4/1PQ1P3/P3BPPP/2RR2K1 w - -|d4e6 d6h2 g1f1 h2h1|1265|by
023GF|5k2/R5pp/4pp2/8/2p5/1p2N1P1/1P3PKP/2r5 w - -|a7d7 c4c3 b2c3 b3b2|1265|n
0lNO8|2r3k1/p5b1/8/3Q4/P3Pp2/6qP/6P1/3R3K b - -|g8h7 d5f5 g3g6 f5c8|1265|g
12xzS|3r1r1k/1R2N1pp/p3p3/8/3BQ3/8/P2q1PPP/4R1K1 w - -|d4a1 d2f2 g1h1 f2f1 e1f1 f8f1|1266|cdm
0UVfO|8/pk6/3r3p/4Q1p1/1P2p3/P5PP/3r1KP1/8 w - -|f2e3 d6d3 e3e4 d2e2 e4d3 e2e5|1266|iyC
03BPz|8/2Q2kpp/p4q2/1p1P4/1P6/7P/6PK/8 b - -|f6e7 d5d6 e7c7 d6c7|1266|nC
0V8Fr|rnbqkb1r/1p1pnpp1/p1p1p2p/4P1B1/2PPN3/5N2/PP3PPP/R2QKB1R b KQkq -|h6g5 e4d6|1268|ae
08fwr|8/1p3p1k/6p1/2P5/1P5p/5P2/3KQP2/1q6 w - -|e2e4 b1e4 f3e4 h4h3 d2e3 h3h2|1268|nC
0n9vz|3k4/3P4/2P3p1/3K2Pp/8/p6P/2n5/8 b - -|a3a2 d5d6 h5h4 c6c7|1268|bnB
1kxy1|r7/2b2knR/pn1p1p2/2pPpNp1/2P1P1P1/P1N2P2/2KB4/8 b - -|f7g6 h7g7|1268|a
1TPud|8/8/8/1k3p1p/2p2P1P/2P5/3K4/8 w - -|d2e3 b5a4 e3d4 a4b3 d4e5 b3c3|1269|wz
0Wvti|r7/6pp/P1k2p2/8/2K5/4R3/6PP/8 b - -|a8a6 e3e6 c6b7 e6a6 b7a6 c4d5 a6b5 d5e6|1269|A
0KJ2C|r1b3k1/1p3ppp/4p3/pP4Q1/rq6/3B2P1/5PP1/2R1R1K1 b - -|h7h6 g5d8 b4f8 d3h7 g8h7 d8f8|1269|oy
1jhP2|3k4/2r2p1p/P3p1p1/1B6/1KP5/R5P1/5P1P/3r4 b - -|d8c8 a6a7 d1b1 b4c3 c7a7 a3a7|1269|nv
0SLeq|5b2/5k2/2R1b3/8/7P/2PP4/1r5K/6R1 w - -|g1g2 b2g2 h2g2 e6d5 g2g3 d5c6|1270|gpy
0Wpwd|r4rk1/2q1bp2/1p1npn1p/pP4P1/P2R2Q1/2B5/5P1P/6RK b - -|c7c3 g5f6 g8h8 g4g7|1270|bjy
0Qojk|5rk1/ppp2ppp/1n6/8/5RP1/q2P3P/2P1QPK1/4R3 w - -|e2e7 a3e7 e1e7 b6d5 e7e4 d5f4|1270|g
0G5it|6k1/1R1Q3p/2p1np2/p7/2P2Pp1/2K2qP1/PP6/8 w - -|d7d3 f3d3 c3d3 e6c5 d3d4 c5b7|1270|gp
0SI1d|8/8/8/1R6/6K1/1pk3P1/7r/8 w - -|g4f5 h2h5 f5f4 h5b5|1271|iA
1MZSt|8/p6p/4p1pk/1BQb4/P5PK/8/3p2r1/8 b - -|d2d1q c5f8|1271|a
0DMYN|6rk/R4Qp1/2p3p1/7p/3P4/2Pq3P/P4PP1/6K1 w - -|f7f3 d3b1 g1h2 b1b8 f3g3 b8a7|1271|g
1OizF|r1bq2r1/pp1kp3/2n4Q/3p4/3P4/5N2/PPP2PPP/2KR3R b - -|g8g2 h6h3 d7c7 h3g2|1271|g
04fWN|1r2kb1r/3q1ppp/1B2pn2/8/8/5Q2/PP3PPP/3R1RK1 b k -|d7b7 d1d8 b8d8 f3b7|1271|o
1Z6q6|r1b1kb1r/ppppqppp/2n5/4n3/8/2P2NB1/PP2PPPP/RN1QKB1R w KQkq -|b1d2 e5d3|1272|aeh
1Wl1U|r1bqkb1r/pp2pp1p/3p1np1/4R1N1/2B5/8/PPP2PPP/RNBQ2K1 b kq -|d6e5 c4f7|1272|ax
1mTKF|2r1r1k1/1p2pQ1p/p2pN1pB/2pPb1P1/P1P1P3/1q5P/6K1/5R2 b - -|g8h8 h6g7 e5g7 f7g7|1272|by
1bce4|2r1r1k1/1p1b3p/3p1QqB/p3pp2/P2nP3/1P6/7P/6RK b - -|e8e6 g1g6 h7g6 f6g7|1272|by
0P7hV|8/6k1/3p1qp1/2pQ3n/1p1P3P/pP2r3/P1P5/2K1R3 w - -|e1e3 f6f1 c1d2 f1f2 d2d1 f2e3|1272|o
10YRd|r1b2rk1/pp1p1ppp/2n4n/q1bQN3/8/2N5/PPPBPPPP/R3KB1R w KQ -|c3e4 c5f2 e4f2 a5d5|1273|jx
1S7xf|8/8/6RP/3pp1K1/3k2P1/5r2/8/8 b - -|e5e4 h6h7 f3h3 g6h6 h3h6 g5h6|1273|nqA
1UZwJ|4r1k1/1p3ppp/p7/7b/1q5P/1PN3Q1/P4PP1/3R2K1 w - -|g3e5 e8e5 d1d8 b4f8|1273|f
0NYHQ|8/1R6/6kp/2B3nn/6N1/7P/2Pr2K1/8 w - -|g2f1 h5g3 f1e1 g5f3|1273|b
0NtlP|R7/4Qp1k/2pP2pp/2Pr1q2/8/7P/P4PP1/6K1 w - -|e7f8 d5d1 g1h2 f5f4 g2g3 f4f2|1273|c
0eoyM|8/1R5p/5p1k/5Pp1/6PK/7P/6r1/8 w - g6|f5g6 h7g6 b7b5 g6g5 b5g5 f6g5|1273|cA
1m7yQ|8/p1br1r1k/1pR4R/2pP4/2P3K1/2P1p3/P6P/8 b - -|h7g7 c6g6 g7f8 h6h8 f8e7 g6e6|1273|cy
0sumM|r4r1k/5pB1/6p1/1p1p4/6NP/2P1Q3/pq3P2/3R2K1 b - -|h8g7 e3h6 g7g8 g4f6|1273|b
1kSBc|4r1k1/5p1p/6p1/3R4/5q2/1p6/1P3PPP/2RQ2K1 w - -|d1b3 f4c1 d5d1 e8e1 d1e1 c1e1|1274|cft
0WVKO|4k2r/1bq2ppp/p3p3/3rn3/1p2B1n1/1N3N2/PQP2PPP/1R3RK1 w k -|e4d5 e5f3 g2f3 c7h2|1274|bjy
1UF3f|r1bq2k1/1pp3pN/2n1rbQp/p7/3PB2P/4B3/PPP2PP1/2KR3R w - -|d4d5 f6b2 c1b2 e6g6|1274|j
0TV4F|r1bqkb1r/pp1nppp1/2p4p/6B1/4N3/8/PPP1QPPP/R3KBNR b KQkq -|h6g5 e4d6|1275|aeh
083ET|1k5r/1p3p2/2b2r2/n3N2p/7P/1PPB4/P1K5/4R3 b - -|h8e8 e5c6 b8c7 e1e8|1275|j
0Sn2e|1k6/p2R1p1p/1p6/1P6/4KP2/P7/1P4q1/3R4 w - -|e4f5 g2g6 f5e5 g6e6 e5d4 e6d7|1276|sC
1mOaX|1k1r4/1p3p2/p1pp1R2/4p3/4P2r/PBPP2p1/1P4P1/R5K1 w - -|f6f7 d8h8 g1f1 h4h1 f1e2 h1a1|1276|iu
044fo|8/2k5/2b1P3/8/P1B2r2/1KP5/1P6/3R4 w - -|c4d5 c6a4 b3a3 a4d1|1276|i
1KFd7|r1bq4/ppp1k1pp/2np1r2/4p1B1/3P4/1BP5/PP2K1PP/RN1Q3R w - -|d4e5 c8g4 e2e1 g4d1|1276|i
1ZTpK|2r2rk1/1b3pp1/p3p3/3n2qB/8/P5N1/1PQ2PPP/2RR2K1 w - -|c2d2 g5d2 d1d2 c8c1|1277|k
0swKF|r4nk1/4qRpp/2p1P3/3p4/p1pP4/P1N1Q1P1/1P5P/6K1 b - -|e7e6 f7f8 g8f8 e3e6|1277|r
1jt0G|r1b1k2r/ppp2ppp/8/3qp1Qn/7B/2nB4/P1P3PP/R3K1NR b KQkq -|h5f6 g5g7 h8g8 g7f6|1277|g
0Em3k|r2k4/ppp2B2/2np1p2/2P4p/4P3/7q/PP3PrN/RN1Q1R1K w - -|d1h5 g2h2 h1g1 h2h1|1277|by
01EUl|r2qk2r/ppp2pp1/2p2n2/7p/3bP1b1/2N3Q1/PPP2PPP/R1B1KB1R w KQkq -|h2h3 d4c3 g3c3 d8d1|1278|bq
0BmZC|2k4r/ppp2Qp1/8/4P3/6rp/2P3Bq/PP3P2/3R1RK1 b - -|h4g3 f7d7 c8b8 d7d8 h8d8 d1d8|1278|cdm
1FAC7|2kr1b2/pp4p1/2p2nB1/3qn3/5B2/6Q1/PPP2PP1/2K4R w - -|f4e5 d5d2 c1b1 d2d1 h1d1 d8d1|1278|cdm
0JUXG|8/6p1/ppn2p2/2k1pP1r/8/P7/2PN1P1P/3R2K1 b - -|h5f5 d2e4 c5c4 e4d6 c4c3 d6f5|1278|g
12Bvf|r2k2nr/p6p/1p2p1p1/Q2Nbq2/8/8/PP3PPP/R1B2RK1 w - -|d5b6 e5h2 g1h2 f5a5|1278|j
1buQU|5knQ/1p1b1ppR/2n1p3/3pP3/2pP2P1/q1P5/1p3PKP/r4B2 b - -|b2b1q h8g7 f8e7 g7f7 e7d8 f7d7|1278|cg
0wNBc|2kr1b1r/ppp3p1/2n2n1p/8/4q1b1/2Q4N/PPB2PPP/RN2K2R w KQ -|c2e4 d8d1|1278|a
0LAiq|r1q2rk1/1pp2pp1/pn1b2bp/3PN2n/3P1B2/1BN3QP/PP3PP1/R3R1K1 w - -|g3g4 c8g4 h3g4 h5f4|1279|k
1H9o8|8/6pk/2RK3p/2p2r2/p1P2P2/P7/1P1r3P/5R2 w - -|d6e6 f5f6 e6e5 f6c6|1279|iA
0R4Tb|r1bq1rk1/1p2bppp/p3pn2/8/3Q1B2/1BN1P3/PP3PPP/R4RK1 w - -|c3e4 d8d4 e3d4 f6e4|1280|k
1C757|4r1k1/2q2ppp/R7/2bQ4/2pn4/7P/5PP1/R6K b - -|c7e7 a6a8 d4e6 a8e8 e7e8 a1a8 e8a8 d5a8|1280|hq
1jQyF|8/8/8/2R5/1p4pk/1Pb5/P2pK3/8 w - -|a2a3 b4a3 c5c3 a3a2 e2d2 a2a1q|1280|mn
0m8KZ|4k2r/3p1p2/1qp1p3/2b5/1rb1P3/2N1BQP1/2P2R1P/3R2K1 b k -|c5e3 f3f7 e8d8 f7d7|1281|bx
1JGDQ|r1b1r1k1/pppq3p/1Nn3pB/5p2/4n3/3BPN1P/P1P2PP1/Q4RK1 b - -|a7b6 d3c4 e8e6 c4e6 d7e6 a1g7|1281|cy
0ffhc|4K3/p4R2/8/2P5/7k/7p/P5p1/8 w - -|f7g7 h3h2 g7g2 h2h1q|1281|nA
0KFHa|5n2/6kp/2p1b1p1/p1PpP3/Pp1P3q/3B2NP/5QP1/6K1 b - -|f8d7 g3f5 e6f5 f2h4|1282|j
1kihr|r2qkbr1/1p1npp1p/p2p4/3N1b2/B2P2Q1/3N2Pp/PPP2P1B/R3R1K1 b q -|f5g4 d5f6|1283|aeh
157QP|r6r/2pq1k2/1p1p1pnp/p2PpN1Q/4P3/P5PP/1P3P1K/R3R3 w - -|f5h6 h8h6 h5h6 a8h8 h6h8 g6h8|1283|mq
1XGnz|1k3b1r/pp4p1/8/P2qNp2/8/1P5P/5PP1/2RR2K1 b - -|d5a5 e5d7 b8a8 c1c8|1283|bd
1k8RW|2q3k1/1R2Qp2/4pPp1/p3P2p/8/7P/2r3P1/7K b - -|c8f8 e7f8 g8f8 b7b8 c2c8 b8c8|1283|cp
0Sjd1|r3kr2/1ppqnNpp/p6B/2bN4/2BnP3/8/PPp3PP/R4R1K b q -|g7h6 d5f6|1283|a
06hFC|4rr1k/pp3pb1/3p1N1P/2p1nRQ1/3qP3/3P2P1/P1P3BK/8 b - -|g7f6 g5f6 h8h7 f6g7|1283|by
05Apb|4r3/pp1Q1pk1/2p3p1/8/2pP4/2N1qP2/P1K4R/8 w - -|h2e2 e3d3 c2b2 e8e2|1283|j
0Ejy9|2kr1br1/1bp2p1p/pp1q1n2/2npN3/1BPN1P2/Q7/PP4PP/2KR1B1R w - -|e5f7 d6f4 b4d2 f4d4|1284|s
1hlRz|8/6p1/p3n2p/1p1k1p2/1P3P2/PN1KP3/7P/8 w - -|b3d4 e6d4 e3d4 g7g5 f4g5 h6g5|1284|wB
0nsp8|r1b1k2r/p2p1ppp/1qp1pn2/2b5/4P3/P1N2P2/1PPB2PP/R2QKB1R w KQkq -|c3a4 c5f2 e1e2 c8a6 c2c4 a6c4|1284|cy
1MpIq|r5r1/1q2bp1k/p2p1np1/1p1P2R1/3BBp2/P2Q4/1PP4P/6RK b - -|f6e4 d3h3|1284|a
17nQx|rn2k1nr/pp3pp1/1qp1p3/3pPb1B/5P1b/3P4/PPP1Q1P1/RNB2KNR b kq -|h4e7 h5f7 e8f7 h1h8|1285|jx
0XIZS|8/8/8/6r1/5pPR/2K1k3/6P1/8 w - -|c3c4 e3f2 c4d3 f2g2|1285|A
0wu5F|2R5/5p2/pp2ppkp/3p3N/P1nP2P1/1r6/5PKP/8 b - -|c4d6 c8g8 g6h7 h5f6|1285|bo
0SzV4|1R6/1P2k3/4p1p1/7p/5P1P/1r1p1PK1/8/8 w - -|b8g8 d3d2 b7b8q b3b8 g8b8 d2d1q|1285|nA
1GLD6|2r1kb1r/5ppp/4p3/p7/3P1B2/1q6/1Pn1QPPP/2R2KNR w k -|e2a6 c2e3 f2e3 c8c1|1286|js
14Lkd|4nrk1/1q3p2/3p3p/p1pPpQbP/4P1P1/4P1N1/1P2RRK1/8 w - -|f2f3 e8g7 f5g5 h6g5|1286|l
0iVkb|r3k2r/5ppp/b1Pppq2/p7/2P1P3/1QNn4/PP1BNnBP/R4K1R w kq -|f1g1 f2h3 g2h3 f6f2|1286|bmqy
0kpiD|r5k1/p2R1ppp/1p6/4r3/2p5/P4P2/1QPBn1PP/R5qK w - -|a1g1 e2g3 h2g3 e5h5|1286|bmy
1QUsz|1rb1k1r1/5ppp/2N1p3/1p1p4/1Pp5/7P/1BPP1qP1/1R1Q3K b - -|b8b6 b2d4 f2f4 d4b6|1287|gs
0oeJQ|6k1/6p1/5p2/5P2/4q1P1/3p2KP/3Q4/8 b - -|e4e2 d2e2 d3e2 g3f2 e2e1q f2e1|1287|C
09zVa|r4rk1/1p3pbp/p1n3p1/2p1n3/P2pPN1q/3P2N1/BPP5/R2QBRK1 w - -|g1g2 e5g4 d1g4 h4g4|1287|u
16lKh|kr6/pp1Q3K/5q2/6p1/3R4/1P5P/6P1/8 w - -|d4d6 b8h8|1287|a
0nrhO|4k3/2P5/8/1N1P2RK/r7/p2r4/5P2/8 b - -|a4c4 b5d6 e8d7 d6c4|1287|g
1AaJo|4r1k1/p4p1p/1p2n1p1/4P3/2Pr3Q/B6P/P4PPK/8 w - -|h4f6 d4f4 f6f4 e6f4|1288|l
1m1VZ|2kr1b1r/Qpp1q1pp/8/3bp1B1/1n6/N2P4/PPPK1P1P/R5R1 b - -|e7d6 a7a8 c8d7 a8d8|1288|i
1aUBy|4rr1k/pp4pp/1qnb2p1/3B4/6P1/2B4P/PP2QP2/R3R1K1 w - -|e2e8 b6f2 g1h1 f2h2|1288|by
1BLZd|6R1/kp6/p1q4r/3p1p1Q/4p3/P1P1P3/1P3P2/2K5 w - -|h5f5 h6h1 c1c2 c6a4 b2b3 a4a3 g8a8 a7a8 f5c8 a8a7 c8c5 a3c5|1288|o
1bdSx|3q2k1/p3ppbp/5np1/8/1Q6/2r4P/PPP2PP1/R1B3K1 w - -|b4c3 d8d1 g1h2 f6g4 h3g4 g7c3|1288|j
1Q1vN|8/8/6pp/5r2/1P1bp3/1k6/1N2K1PP/1R6 w - -|b2d1 b3c2 b1b2 d4b2|1289|lv
1kWp8|r1bqk1nr/pp3ppp/4p3/3p4/1b1PP3/5P2/PP1N2PP/R1BQKB1R b KQkq -|d5e4 d1a4 c8d7 a4b4|1289|g
1BUgR|8/1p1q2pk/5p1p/8/PQ1Pb3/7P/6P1/3R3K w - -|d4d5 d7h3 h1g1 h3g2|1289|bh
19xmz|r1b2k2/pp3p2/2p3r1/4Q1b1/4PNp1/2N1q1Pp/PPP4P/3R1K1B b - -|g5f4 d1d8|1289|a
1Tppv|4B3/p5pk/1pR2n2/4Q3/3P2qp/P3P1P1/1P3PKP/8 w - -|c6f6 h4h3 g2f1 g4d1|1289|b
1cr1n|r5k1/6p1/6Pp/p1p1P3/q3n3/8/PP2B3/2K1Q2R w - -|e2f3 a4c4 c1b1 c4d3 b1a1 d3f3|1289|g
09FtK|r3k2r/1pQ2p2/p1b1pPp1/Bq3nNp/3p1P2/1P1P4/P5PP/R4RK1 b kq -|b5d5 c7f7|1290|ax
0hanr|8/pp4k1/5p2/4p2p/5Pbp/4B3/PPP1B3/2K5 w - -|e2g4 h5g4 f4e5 f6e5 e3f2 g4g3|1290|B
0cvDR|5k1r/pp3rpp/1q6/3pP3/3P1NPP/1pP1B3/1Q6/5RK1 w - -|f4d5 f7f1 g1f1 b6b5 c3c4 b5c4|1290|gpy
1XpiI|r5r1/2p2ppk/4pN1p/p7/1pPPqP2/6Q1/P1P3P1/2KR3R b - -|g7f6 h1h6 h7h6 d1h1|1290|bmp
0auUK|3q1r2/1Q3pk1/3pr1p1/p1p5/2P5/2P3RP/6P1/5RK1 b - -|d8b8 f1f7 f8f7 b7b8|1290|o
07DLB|6k1/p3pp1p/3p2p1/Q1pPb3/4q2P/6P1/Pr1B1P2/3R1K2 b - -|e4d5 a5d8 g8g7 d2h6 g7h6 d1d5|1290|j
0Eupw|r5k1/p6R/2r5/2p3K1/3p4/P3p3/1PP5/7R b - -|a8e8 h7h8 g8f7 h1h7 f7e6 h8e8|1290|oyA
0rikd|2kr3r/Qpp2B1p/3p4/6p1/4PpP1/1P1P4/P1q4P/5R1K b - -|c2d3 f7e6 d8d7 a7a8|1291|bh
02O8w|2r2rk1/5pp1/p5np/b2p4/3P4/Pq1BPN2/1PR2QPP/3R2K1 w - -|c2c8 b3d1 f2f1 d1f1 g1f1 f8c8|1292|fg
0sGEs|k7/1R4R1/8/p7/2P5/7P/r5rK/8 w - -|g7g2 a2g2 h2g2 a8b7 h3h4 a5a4|1292|vA
1CJzo|8/2R3p1/4pp2/2p3rP/5K2/2Pk1P1P/8/8 w - -|h3h4 e6e5|1292|aA
0Tnt5|r1b1Q3/6rk/p3p2p/1p1pP3/2pPq1P1/6K1/5PP1/7R b - -|c8b7 h1h6 h7h6 e8h5|1292|bmp
0wjgj|8/1P4bk/p2q1n1p/4p1p1/4PpP1/P4N1P/5PB1/1R4K1 b - -|d6b8 f3e5 b8e5 b7b8q e5b8 b1b8|1292|n
1aycE|r2q1r1k/1pp3pp/p2pB3/2b1p3/8/P2P1Q1P/1PPB1PP1/R3K2R w KQ -|f3g3 c5f2 g3f2 f8f2 e1f2 d8f6|1293|gpx
0MrSh|5rk1/4b3/p2p3Q/1p2n3/4R3/P7/1Pq2PPP/3R2K1 w - -|d1e1 c2f2 g1h1 f2f1 e1f1 f8f1|1293|cdm
1GIhm|8/7p/2k5/4PP2/3P2P1/2P4P/2rp4/5RK1 w - -|f5f6 c2c1 f6f7 c1f1 g1f1 d2d1q|1293|npyA
0suc4|2Rr3k/6pp/p3Q3/1p4q1/4P3/PP4P1/5n1P/6K1 b - -|f2d1 e6e8 d8e8 c8e8|1294|bdmt
08SaK|r4rk1/pp1qbppp/4pn2/3p2B1/4P3/P1NQ4/1PP2PPP/R4RK1 b - -|d5e4 d3d7 f6d7 g5e7|1294|k
0uE3N|4r1k1/p3npb1/1p4p1/3p2N1/1P1P3R/q5P1/4rPK1/B2R3Q b - -|e7f5 h4h8 g7h8 h1h7 g8f8 h7f7|1294|cmqy
0g443|r3kb1r/1p2n1pp/p2PQp2/2p5/8/2N1P3/P2q1PPP/R2R2K1 b kq -|d2c3 d6d7 e8d8 e6b6|1294|bn
18Hxn|3r1k2/pp3p2/2n1pP2/2p2n2/P5Q1/2q3B1/4BPP1/3R2K1 b - -|f5g3 g4g7 f8e8 g7g8|1294|b
0UTMJ|r4rk1/1pp2ppp/1p1p4/4p3/2B1P1n1/P1PPBn1q/1P3PRP/R4Q1K b - -|g4h2 g2g7 g8g7 f1h3|1294|j
02hO3|8/1b6/pk2p3/1p1pb3/1P2P3/P1PBK1P1/3R1Prr/1N1R4 w - -|f2f4 g2g3|1294|a
0nnNb|8/8/4k3/p2r1ppp/PpKB4/1P2PPPP/8/8 b - -|e6d6 e3e4 f5e4 f3e4 d6e6 e4d5|1295|l
0VUG1|6k1/p6p/2p5/8/4N1p1/3r2P1/PP3K1P/8 b - -|d3d5 e4f6 g8f7 f6d5 c6d5 f2e3|1295|gv
1LUJy|2r1kb1r/pp1q1ppp/4p1b1/3pN3/3P4/8/PPPBQPPP/2KR3R w k -|e5d7 c8c2 c1b1 c2d2 b1a1 d2e2|1295|jo
0rTBf|2q5/7k/3P2p1/4Q2p/3P2bP/p3P1P1/6BK/8 w - -|e5c5 c8c5 d4c5 a3a2 c5c6 a2a1q|1295|n
0HtMe|k7/3r2pp/1p1P4/pP1K4/P7/3R2P1/7P/4b3 b - -|e1b4 d5c6 d7f7 d6d7 f7f6 c6c7|1296|nv
153km|7k/7P/7P/3K4/Bpp5/n7/8/8 w - -|d5c5 b4b3 c5d4 b3b2|1296|n
1mMjy|2k5/1p4pp/2p2n2/p1B1bQ2/P3r3/7P/2q2PP1/3R2K1 b - -|c8b8 d1d8 b8c7 f5c8|1296|b
1GTRs|r2qkb1r/pp2pp1p/2np1np1/6B1/2P3bQ/2N2N2/PP2BPPP/R4RK1 b kq -|f8g7 g5f6 g7f6 h4g4|1297|k
1kpSP|r4r1k/pp2R1pp/1q1pQ3/8/8/8/PP3PPP/4R1K1 w - -|e6g4 b6f2 g1h1 f2f1 e1f1 f8f1|1297|cdm
1X6Qs|8/pp4rk/4p2p/PP2P3/2QP1p2/5q2/2R4P/5K2 w - -|c2f2 f3d1|1297|a
1S4i6|r4r1k/p2p2pp/5n2/5P2/2B5/Q7/P1pq1PPP/R4KNR w - -|g1e2 d2d1 a1d1 c2d1q|1297|bn
1B1GG|4rk1r/pp5p/1b3p2/3P4/2b5/1BP5/PP1Q1qPP/RN4K1 w - -|d2f2 e8e1|1297|ah
1G6YY|8/1p4k1/2p1q2p/p3P3/P2QNp2/6p1/6K1/8 b - -|e6g4 e5e6 g7g6 d4f6|1297|j
0YFIo|1k6/p2R4/Pb4r1/4p3/8/8/5Pr1/2R4K b - -|g2g5 d7b7 b8a8 c1c8|1297|b
0DMKF|7r/1bRnkppp/4p3/4P3/3N1B2/8/rP4PP/5R1K b - -|b7d5 f4g5 f7f6 e5f6|1297|h
0jN9j|r4r1k/pp2q1pp/1np1B3/3p3R/3P2Q1/2N5/PP1b1PPP/5RK1 b - -|d2c3 h5h7 h8h7 g4h5|1297|bmpy
17Sib|k2r3r/pp1n2pp/1p6/3QP3/1P3q2/P4P1P/2R2PK1/2R5 b - -|d7e5 d5d8 h8d8 c2c8 d8c8 c1c8|1298|cdm
13MIT|8/8/6p1/2rk2P1/1R2pK2/8/8/8 b - -|c5c4 b4c4 d5c4 f4e4 c4c5 e4e5|1298|vA
1kzjS|5r2/4qpk1/5Rp1/p2pP1N1/1p1Pb1P1/1P5P/1Pr2Q2/5RK1 w - -|f2h4 c2g2 g1h1 g2g4 g5e4 g4h4|1298|jy
1a0k7|2k1r3/1ppr1p1p/p4Bp1/2b1P3/3n1PP1/2N4P/PPP5/R1KnR3 w - -|e1d1 d4e2 c3e2 c5e3|1299|mq
1kCcQ|8/8/8/1p6/1p2p2P/1Bk3K1/2P5/8 w - -|g3f2 c3d2 f2g3 e4e3 g3f3 e3e2|1299|nB
00q7m|5k2/7q/4Q3/1p6/6P1/8/6K1/8 w - -|e6f5 h7f5 g4f5 b5b4 g2f1 b4b3 f1e1 b3b2|1300|nuC
1UDhZ|8/3k2p1/p2pp3/7p/Pr5P/3B2Q1/K1Pq2P1/8 b - -|d2c3 d3b5 a6b5 g3c3|1300|j
1S3NM|r4r2/pppq1p1k/1n2pRpp/4P2Q/4N1R1/1P2P3/1PP3PP/6K1 w - -|f6g6 d7d1 g1f2 f7g6|1301|jr
0KIDF|r1bq1rk1/1p2bppp/4p3/p1pn4/Pn2N3/1B1PBN2/1PP2PPP/R2QR1K1 w - -|e4c5 d5e3 f2e3 e7c5|1302|kr
0OPEF|4k3/6K1/3bPP2/8/8/8/8/8 b - -|d6f8 g7g8 f8d6 f6f7 e8e7 f7f8q|1302|nvwyB
1YdX3|2R3k1/5r1p/p2p2p1/1p2p2P/1P5R/P2P4/5r2/4K3 b - -|g8g7 h5h6 g7f6 e1f2 f6g5 f2g3|1303|svA
0W9to|3r4/2q1nkbp/2B3p1/5b2/1pPp2P1/rN1P1Q2/P4P1P/R3R1K1 b - -|c7c6 e1e7 f7e7 f3c6|1303|r
0aIwq|r4rk1/pp3pb1/2np1qp1/4pP1p/4P3/2PB2QP/PP4P1/RNB3K1 b - -|c6e7 c1g5 f6g5 g3g5|1303|l
0xN3O|8/8/8/2b1k3/1pP5/p4K1B/P1P2p2/8 w - -|h3f1 e5d4 f3f2 d4c3|1303|jB
1c3ps|r6k/1pn1prnp/6p1/p1PqN1P1/1PBp1P2/P7/8/Q4RK1 b - -|d5e4 e5f7 h8g8 f7d6|1303|fjy
1eQeO|8/1k3ppp/pP2p3/B3P3/3P1P2/3P1P1P/8/2b3K1 w - -|f4f5 c1e3 g1g2 e3d4 f5e6 f7e6|1304|B
0va8T|rn3r1k/6pp/p2pBq2/1p3P1Q/4bR2/2P5/P1P3PP/R5K1 b - -|f6c3 h5h7 h8h7 f4h4|1304|bmpy
1Gp8M|4Qb1k/p1p2K1q/1p6/4P3/3P4/8/7P/8 w - -|f7f8 h7g7|1305|aC
1Hjdw|2r3k1/R1P2ppp/8/4p3/P3P3/3P3P/5PP1/2n2K2 b - -|c1d3 a7b7 g8f8 b7b8 f8e8 b8c8|1305|hu
0S0As|7r/P1R5/8/8/1pk3K1/8/8/8 b - -|c4b5 c7b7 b5a6 b7b8 a6a7 b8h8|1305|A
1LmdH|6k1/1R3ppp/P3p3/4P3/7P/3p1PK1/Q5P1/2r4q b - -|h1e1 a2f2 e1f2 g3f2|1305|v
1mJLy|4rrk1/p4ppp/1pp5/3p3b/3P3q/4BP1P/PPPQ1R1K/R7 b - -|e8e6 e3g5 h4f2 d2f2|1306|l
0mdal|1r4k1/4np1p/1q1p1p2/R2Pp3/1P6/2P1QNP1/5K1P/8 b - -|b6b7 a5a7 b7c8 a7e7|1306|i
0pLrS|2r1kb2/pR1n1p1Q/q3p1p1/3p2N1/8/8/5PPP/1R4K1 b - -|a6b7 h7f7 e8d8 g5e6|1308|bx
1dWEJ|8/1p3p1k/pn3npp/2qP4/8/2N2QBP/PP4PK/8 b - -|b6d5 c3d5 c5d5 f3f6|1308|k
0GyoW|4rr1k/7p/Q2q2p1/2p5/P1Bp4/4P1nP/1BP3Pb/R3R2K w - -|h1h2 g3f1 h2g1 d6h2|1308|bj
0iVzE|2Rr2k1/pQ4p1/4p2p/5pq1/3r1n2/4N3/PP3PPP/5RK1 b - -|d4d7 b7d7 d8c8 d7c8|1308|h
1BWBA|5k1r/8/6Q1/3q1N2/1p6/2bp2P1/3R1P2/5K2 b - -|c3d2 g6g7 f8e8 g7e7|1308|bg
06UJo|1r1q2k1/p1p1rpp1/1pB4p/2B3n1/8/6Q1/PPP3PP/R3R1K1 b - -|e7e1 a1e1 b6c5 e1e8 d8e8 c6e8|1309|g
1Hycr|r1bq1rk1/pp2ppbp/2np1np1/3N3P/2B2N2/8/PP3PP1/1RBQ1RK1 b - -|c8g4 d5f6 g7f6 d1g4|1310|y
1hYoj|6rk/5Rrp/3b1p2/4pB1Q/q2pP3/P5P1/2p2P1P/R6K b - -|a4e8 h5h7 g7h7 f7h7|1311|bmty
0aqk3|8/5kp1/p1qp1n1p/4pQ2/4P3/P1B2PP1/1PP3K1/8 w - -|g3g4 g7g6 f5f6 f7f6|1311|l
0FAtz|3r1r2/7p/p3Q3/kp6/6P1/1PPp1p2/5P1P/5K2 b - -|d3d2 b3b4 a5a4 e6a2|1311|bC
1jps5|3r4/8/5ppB/2p1k3/2r3P1/5K2/P6P/4R3 b - -|e5d4 e1d1 d4e5 d1d8|1311|i
0EXif|r5k1/ppp1B1pp/6r1/b5N1/3nP3/2p5/P4PPP/RNR3K1 w - -|b1c3 a5c3 c1c3 d4e2 g1f1 e2c3|1311|gp
1Hutq|2kr3r/1ppqppb1/p1n4p/4N1p1/2NP4/4P1P1/PP2QPP1/2R1K2R b K -|c6e5 c4b6 c8b8 b6d7|1311|h
0lBW3|1R3b1r/p2pkp1p/6pP/3bPP2/3N4/2r5/P1P5/4KR2 b - -|g6f5 d4f5 e7e6 b8e8 f8e7 e8e7|1311|c
0bxcc|3r4/pp1kn1Q1/8/2bN4/6P1/7K/P4r1B/8 b - -|d8g8 d5f6 f2f6 g7f6|1311|g
1dIr9|r2q1rk1/pbp1b1pp/1pnp1n2/8/4N3/2N2B2/PPP2PPP/R1BQK2R b KQ -|c6e5 e4f6 e7f6 f3b7|1311|j
16BKv|2r1kbnr/pp2ppp1/2n3p1/8/2B3P1/1Q3q1P/PP1P1P2/RNB2RK1 b k -|h8h3 c4f7 f3f7 b3h3|1312|giox
10cWC|2krr3/pqp3bp/n5pn/3Npp2/2Q5/1R6/PPPP2PP/R1B3K1 b - -|b7d5 c4a6 c8d7 b3d3|1312|fh
0Qp6f|2b2r1k/1p1q1rp1/p3p1QR/3pP3/2pN1P2/2P1P1R1/PP4P1/6K1 b - -|g7h6 g6h6 f7h7 h6f8|1312|boy
1lTwQ|4r3/1p3pkp/1q3bp1/1N6/2P5/5Q1P/5PP1/3R2K1 w - -|d1d6 e8e1 g1h2 f6e5 g2g3 e5d6|1312|g
0SYS3|1r2k2r/p1q1bpp1/b1p1p3/2Ppn1Np/3B3P/2P5/PPQN1PP1/2KR3R b k -|a6d3 d4e5 c7e5 c2d3|1313|k
0R15z|8/6pk/r3K1R1/3pB2P/2bP4/2P5/8/8 w - -|e6f5 c4d3 f5g5 d3g6 h5g6 a6g6|1313|i
1DGtY|r2r4/1bqpkppQ/p1nNpb2/1p4p1/8/P1P2N2/1P3PPP/1B1RR1K1 b - -|d8h8 d6f5 e7f8 h7h8|1314|bhs
0pQJz|8/8/4p2p/2k1P2P/3p1P2/2K5/8/8 w - -|c3d3 c5d5 f4f5 e6f5|1314|wz
0D3Pa|r1b1k2r/pppp1ppp/1qn2n2/2b5/1PB1P3/2PPBQ2/P4PPP/RN2K1R1 w Qkq -|b4c5 b6b2 f3e2 b2a1|1314|hl
0s3vJ|6rk/pbq3rQ/1p3B2/4PP2/1p1pP3/P2R1N2/5K1P/8 b - -|h8h7 f3g5 g7g5 d3h3 g5h5 h3h5|1314|cmqy
1RUiC|8/2R5/2p3rp/5pkp/4p3/4P1PK/5P2/8 b - -|g5f6 c7c6 f6f7 c6g6 f7g6 h3h4 g6h7 h4h5|1315|wA
0reZg|8/b7/P6p/3K4/7P/4p1k1/4B3/8 w - -|d5c6 g3f2 e2g4 e3e2|1315|nB
0uvx3|5rk1/7p/6pP/p5r1/P1R2p2/2P2K2/8/5R2 w - -|c4f4 f8f4 f3f4 g5f5 f4g4 f5f1|1315|ipyA
0iMYX|6k1/1p1r1p2/p1r1p1p1/3pP1P1/3P4/P1P3K1/1P3R2/7R b - -|c6c8 f2h2 g8f8 h2h8 f8e7 h8c8|1315|iuA
1GMb3|6k1/pp3p2/2b2Q2/3p4/3bq3/2P2N2/PP3PPP/5K2 w - -|c3d4 c6b5 f1g1 e4b1 f3e1 b1e1|1315|c
0tLmS|8/R5pk/1p6/7p/4P3/1N2p3/P5r1/3K4 w - -|b3d4 g2d2 d1e1 d2d4|1316|g
0Z3yK|r6r/ppp3pp/2nbk3/4p3/8/8/PPPP1PPP/RNB2RK1 w - -|f1e1 c6d4 b1a3 d6a3 b2a3 d4c2|1317|k
1LP2K|r4rk1/p4ppp/1bp3q1/4p3/6b1/2P1P1Q1/PP2NPPP/RN2K2R b KQ -|g4e2 g3g6 h7g6 e1e2|1317|r
0Yefp|8/1pRr1ppk/4p2p/p2q3P/Pb1P1Q2/4B3/1P3PP1/6K1 b - -|b4d6 c7d7 d6f4 d7d5 e6d5 e3f4|1317|f
0KlBf|8/kppR4/pq5p/8/2B2Q2/7P/PPP2bP1/2K5 w - -|f4c7 b6e3 d7d2 e3e1 d2d1 f2e3 c1b1 e1d1|1318|coq
0yxuY|r1b1kb1r/1pp2ppp/p1p5/3qN3/4N3/8/PPPP1PPP/R1BQK2R w KQkq -|e5f7 d5e4 d1e2 e4e2 e1e2 e8f7|1319|f
0O0a2|8/5k2/3p1bpP/3Pp3/4P1N1/3K4/8/8 w - -|g4f6 f7f6 d3e2 g6g5 h6h7 f6g7 h7h8r g7h8|1319|u
0R7kB|6k1/1b4rp/3p4/p7/2PP2NR/4pr2/8/K3R3 b - -|f3f4 g4h6 g8h8 h4f4|1319|j
1JZ3f|1Q6/8/4K3/1k2P3/2p5/8/8/3q4 b - -|b5c5 b8d6 d1d6 e5d6 c4c3 d6d7 c5b4 d7d8q|1320|nC
1BBze|2r3rk/pp2bppp/4pN2/3pP3/3P2Q1/P1P4R/1q4PP/3R3K b - -|e7f6 h3h7 h8h7 g4h5|1320|bmpy
1iBuE|1b3rk1/pp3ppp/7q/3Q4/2B3P1/1PP4P/P4P2/4R1K1 b - -|h6h3 d5f7 f8f7 e1e8|1320|bhm
1PsHI|3r1r2/ppq1pBkp/3p1np1/4n1N1/7Q/2N5/PP3PPP/2K4R b - -|e5f7 g5e6 g7h8 e6c7|1320|g
0SWiD|4r1k1/bb3pp1/p2q3p/3P3n/1PP1r3/P2Q1N1P/2B2PP1/4RRK1 b - -|e4e1 d3h7 g8f8 h7h8 f8e7 f1e1|1321|sy
0pWlP|3qkb1r/pQ3ppp/4pn2/2np1b2/2r5/5NP1/PP1PPPBP/RNB2RK1 w k -|b7a7 c4a4 a7a4 c5a4|1321|l
0SSSH|8/3k4/P5p1/1R3pp1/4b3/1P1p4/6PP/6K1 w - -|g1f1 d3d2 f1e2 e4d3 e2d3 d2d1q|1321|nop
1egRP|8/6k1/p3R3/1p6/6r1/2P5/1P3K2/8 b - -|g4g6 e6g6 g7g6 f2e3|1321|vA
1VxTn|6k1/6pp/1pbr4/2b1Np2/4n3/2N3B1/PP4PP/R4R1K w - -|f1f5 e4g3 h2g3 d6h6 f5h5 h6h5|1321|c
0vRNU|5rk1/5P1R/4p3/ppr1B1NP/6P1/P1n5/8/4K3 b - -|f8f7 h7h8|1321|a
0yDk9|8/pp6/2b3kp/6p1/1P6/2P1R2P/7r/2R2K2 w - -|f1g1 h2h1 g1f2 h1c1|1322|i
1drtn|2kr3r/ppp2Qpp/2nb4/8/8/2P1BP2/PP2qP1P/R4RK1 b - -|d8f8 f7e6 c8b8 e3a7 b8a7 e6e2|1322|j
1gIcM|q4k2/4N1p1/1p2Pp2/8/6Q1/4n1P1/PPPrB2K/R4R2 w - -|g4h5 a8g2|1322|a
0xNsJ|6rk/1p3p1p/p7/2n2p2/b7/8/PKBBr2P/3R4 b - -|a4c2 d2c3 f7f6 c3f6 g8g7 d1d8 e2e8 d8e8|1322|ch
0ZZdT|8/8/3k3p/8/4KpP1/7P/8/8 b - -|d6e6 e4f4 e6f6 h3h4|1323|vwz
0Yshf|3B4/3R2p1/r2p2kp/2pPpn2/2P1K2P/2P2P2/8/8 b - -|a6a4 h4h5 g6h5 e4f5|1323|o
0vAAp|2r3k1/1p2ppbp/p5p1/3RP3/5B2/q1P1Q3/6PP/1RK5 w - -|b1b2 c8c3 e3c3 a3c3|1323|gh
0DW7b|8/8/2R5/1p3p1k/p3p2P/P1B1P1P1/1P2bPK1/3r4 w - -|c3g7 e2f3 g2h3 d1h1|1323|b
0kpjm|r6k/1pp2R2/3pp1p1/4pNq1/1P2P3/3P4/P3K1P1/7R b - -|h8g8 f7g7 g8f8 h1h8|1323|b
0Iin0|8/1p4kp/p3r1p1/8/3B1R2/P6P/1P3Pb1/K7 b - -|g7h6 f4h4 h6g5 h4g4 g5h5 g4g2|1323|g
1fcvB|r3r3/p1k2p2/Qpp3p1/8/8/1P6/1PP3q1/2KRR3 b - -|c6c5 e1e8 a8e8 a6a7 g2b7 d1d7 c7d7 a7b7|1324|op
0mnGS|b2r2k1/5p2/4n2p/6p1/1p1B1n2/3B1P2/q1P3PP/2RQR2K w - -|d4f6 d8d3 d1d3 f4d3|1325|l
0MVgZ|r3kbnr/ppp1qppp/8/3p4/1n1P4/1P6/PBbNNPPP/2RQKB1R w Kkq -|c1c2 b4d3|1326|ae
0qJm8|8/2p3qk/1p1p4/1P1P1bp1/2PQppp1/2N1P3/5PPP/6K1 w - -|c3e4 g7d4 e3d4 f5e4|1326|kr
0bkTK|8/6b1/6k1/3p2p1/3N3p/4PP2/4K2P/8 w - -|e2f2 g7d4 e3d4 g6f5 h2h3 f5f4 f2e2 f4g3|1327|w
0Abf0|8/pp3p2/8/3kq3/5P2/1P2P1RP/6PK/8 b - -|e5c3 e3e4 d5d4 g3c3|1327|jC
0JZHG|r5k1/pp3pp1/3p4/4p3/2PnP3/4K2R/nP4P1/3R4 b - -|a8c8 d1h1 f7f5 h3h8 g8f7 h8c8|1327|iu
1jHyT|8/4k3/p7/5p2/4qB2/6P1/P2R1K2/8 b - -|a6a5 d2e2 e4e2 f2e2|1327|h
0dhny|2b4k/q5pp/2BP4/3Np3/2Q5/3n2P1/1R4KP/5r2 w - -|c4d3 a7g1|1327|a
1kllB|1n3r1k/R1Q3pp/b4R2/3B4/1p6/1P2P3/3N2PP/3q2K1 w - -|d2f1 d1f1 f6f1 f8f1|1328|bt
0AJNI|2N5/8/4P1pp/p1k2p2/1n3P2/1PK1p1P1/7P/8 b - -|b4c6 e6e7 c6e7 c8e7 e3e2 c3d2 e2e1q d2e1|1328|nB
0i07s|5r1r/QR3bk1/5p2/6p1/2q5/2N3P1/PP3PP1/4R1K1 w - -|e1e7 h8h1 g1h1 c4f1 h1h2 f8h8|1328|cmp
0Mhle|5rk1/2R2Rpp/5b2/p7/1rB5/5P1P/P4PK1/8 b - -|f8f7 c7c8 f6d8 c8d8|1328|bh
0Snoe|r5k1/p2bQ1pp/2p5/1p1p4/3P4/3B4/PP4qP/1K3R2 b - -|g2g4 e7f7 g8h8 f7f8 a8f8 f1f8|1328|cm
0uPqG|r4bk1/p1p1nr1n/2Pp4/PP1Np3/2N1Pp1p/5Ppq/4BR2/R2Q2BK w - -|f2h2 g3g2|1329|an
19Dbp|8/kq3p2/n1p1p3/2bpP1P1/r2B4/1K3N2/3Q4/3R4 w - -|b3a4 b7b5|1329|a
1LdcI|6k1/1p2p3/3p2p1/p5Pp/4P2P/8/2q1KRB1/5R2 w - -|e2f3 c2d3 f3f4 e7e5|1329|b
0AJvG|3r4/pp4k1/2n2qpp/4p3/1P2Qb2/2P2PN1/P1B2P2/4R1K1 b - -|d8d7 g3h5 g6h5 e4h7 g7f8 h7d7 f6g7 d7g7|1330|im
0AhhO|5rk1/5ppp/1q6/1p6/8/4RQ2/2r3PP/5R1K b - -|b5b4 f3f7 f8f7 e3e8 f7f8 f1f8|1330|cm
1cQEe|1r1Qr1k1/p5p1/5b1p/5p2/8/8/PPPP1PbP/RNB1K2R w KQ -|d8e8 b8e8 e1d1 g2f3|1331|bf
0G4UZ|8/7k/5KPP/8/8/4r3/4p3/4R3 b - -|h7h6 e1h1 e3h3 h1h3|1331|bA
1HVGR|rn2k1nr/1bq2ppp/p3p3/8/1bBP4/2N1PN2/1P3PPP/R1BQK2R w KQkq -|c4d3 b4c3 b2c3 c7c3 c1d2 c3d3|1332|gs
10k90|4rnk1/p4ppp/b2p4/P1pPn1q1/2P1PN1P/2Q3P1/3N4/1R3BK1 b - -|g5g4 f1h3 g4h3 f4h3|1332|l
1JaAI|r2q1r2/5ppk/p1pp3p/4n1b1/4P3/P1N5/1PPN1QPP/3R1RK1 b - -|e5g4 f2f5 h7h8 f5g4 d8b6 g1h1|1332|g
1jzaR|3r1r1k/7p/4Rp1P/2b5/5PQ1/2q2N2/1p4P1/4R2K b - -|f8f7 e6e8 c5f8 e8d8|1332|h
0acur|5k2/2R5/R7/4Bp2/1P2nPp1/8/P2r3p/6K1 w - -|g1h1 e4g3|1332|a
0FywU|r1k2Q2/ppp3p1/3n3p/4r1q1/8/7P/PPP3P1/1K1RR3 b - -|d6e8 f8e8 e5e8 e1e8 g5d8 d1d8|1333|ct
0uJLV|8/7p/6p1/pk3pP1/5P1P/P7/1K6/8 w - -|b2b3 a5a4 b3c3 b5c5 c3d3 c5d5 h4h5 g6h5|1333|wz
0DMLv|8/4B2N/p1p3p1/5p2/5k2/P2K1P2/6rP/8 b - -|g2h2 e7d6 f4f3 d6h2|1333|i
0JhtK|6k1/5pPp/4p2P/p2p1P2/2pP4/P2r4/1P6/K6R b - -|e6f5 h1e1 d3d1 e1d1|1333|uA
1TObD|8/p1Q5/1p2q1k1/8/4P3/PP4P1/1P5r/1K3R2 w - -|f1f5 e6e4 b1a2 e4f5|1333|g
0CcTD|2R5/5kp1/8/3R4/1K6/1P6/8/4q3 w - -|b4a4 e1e4 b3b4 e4d5|1334|gC
1PmHR|rn3rk1/5pp1/p1p4p/P2p4/1P1Npqn1/1BP5/3N1PPP/R2QR1K1 w - -|f2f3 f4h2 g1f1 h2h1 f1e2 h1g2|1334|coy
03r8Y|8/p1p3rk/1p2p2p/4Q3/5P2/2P2b1K/P1P5/8 w - -|e5e6 f3g4 e6g4 g7g4 h3g4 h7g6|1334|gv
0Wf4c|r1bQ4/1p3qkR/2p1p1p1/p2nP3/3P4/P2B2p1/5PK1/1R6 b - -|g7h7 b1h1 h7g7 d8h8|1334|b
04Hd0|8/1p4k1/p1q2p2/2b5/7p/6rP/PP1BQ1P1/R3R2K w - -|d2c3 g3h3|1334|ah
1UqIP|r1bqk2r/pp2nppp/8/8/1b1p1B2/2N5/2PQNPPP/R3KB1R w KQkq -|d2d4 d8d4 e2d4 b4c3|1335|k
1l8V0|1rr3k1/pbR2ppp/8/3p4/P2P4/1P2PP2/3K2PP/2R5 b - -|g8f8 c7b7 b8b7 c1c8|1335|jko
1fWna|8/8/2K1k2p/p5p1/5pP1/2P2P2/1P5P/8 w - -|b2b4 a5a4 b4b5 a4a3 b5b6 a3a2 b6b7 a2a1q b7b8q a1c3|1335|nuz
19G6t|r4bnr/ppp3p1/2n2k1p/2qP1b1Q/2Bp4/8/PPPN1PPP/R1B2K1R w - -|d5c6 f5d3 c4d3 c5h5|1335|j
1dB3I|8/8/1P1N4/2n4p/6k1/6P1/2K5/8 b - -|g4g3 d6e4 c5e4 b6b7|1336|mnB
0Pmok|4r2k/ppp2Q1p/7P/P3r3/5p2/4q3/1PP5/5KR1 b - -|e5e7 f7f6 e7g7 f6g7|1336|b
0BX0z|8/p1Q2ppk/5b1p/4P3/5q2/8/PP2B1P1/3R1K2 w - -|f1e1 f6h4 g2g3 h4g3|1336|b
1WSjy|1k2q2r/1b5r/pp6/2p2Qp1/PP2n3/2P2B2/6PP/R4RBK w - -|b4c5 e4g3|1337|aeh
0d6I4|4b3/2k5/1p2p1p1/pP2PpNp/P4P1P/5KP1/8/8 w - -|g5h3 e8b5 a4b5 a5a4 h3g1 a4a3|1337|mu
1VPPX|8/8/3R2pk/pp1Pp2p/rP2P3/2K4B/6P1/8 w - -|d6a6 a5b4 c3b3 a4a6|1337|j
1D2mB|8/1pk2KP1/8/P6p/7P/2p3n1/5pB1/8 b - -|c3c2 g7g8q f2f1q g2f1 c2c1q g8g3|1337|n
0JJuL|r6k/pp4pp/1q3P2/8/1B2p3/PB1P3n/1P4PP/R4RK1 w - -|g1h1 b6g1 f1g1 h3f2|1338|bemy
09XK7|r1b2r1k/p4Nbp/2p3p1/4p3/8/1Q4P1/P1PqpP2/5RK1 b - -|h8g8 f7h6 g8h8 b3g8 f8g8 h6f7|1338|cejmy
1YOh3|3B4/8/3p4/p2Pkppp/4P3/1Pb1KP1P/8/8 b - -|g5g4 f3f4|1338|aB
0yD7f|7b/5B1P/4pkPK/p1p5/PpPp4/1P6/4P3/8 w - -|f7e6 h8g7 h6h5 f6e6|1339|rB
1fUHL|5rk1/2p2rpp/1pn5/p3p3/5n2/2PP2N1/P1PB2PP/4RRK1 w - -|g3e4 f4e2 g1h1 f7f1 e1f1 f8f1|1339|cdjo
0fuBB|3r1rk1/R4pp1/1p2p2p/2n5/3R1P2/P3nBP1/PB2P2P/6K1 w - -|g1f2 e3d1 d4d1 d8d1|1340|gt
17M6p|r2q1rk1/pp2b1pp/2pp1n2/4p1B1/4P3/2N4Q/PPP2PPP/R4RK1 b - -|d8d7 h3d7 f6d7 g5e7|1340|k
1DpYa|3Qb1rk/5p1p/4p3/3pP3/3P1P2/2P5/P3B2r/5K2 b - -|h2e2 d8f6 g8g7 f1e2|1340|r
1kJx9|8/8/8/p6p/2P1k1pP/1P1p2P1/3K4/8 b - -|e4f3 c4c5 f3g3 c5c6 g3h2 c6c7|1340|nuz
1lcJG|3r2k1/pppr1pp1/8/5Q1p/P1P3Pq/4P3/1b1BKP2/3R2R1 w - -|f5h5 d7d2 d1d2 d8d2 e2d2 h4f2 d2d3 f2g1|1340|gp
1h44w|r5k1/4Bpp1/p2Q4/1p2n2p/5qn1/8/PP1R2PP/3R3K w - -|h2h3 f4h2|1340|a
0JZ3N|r7/1ppnk3/p3p2p/4Prp1/4R3/6N1/PPP3PP/3R2K1 b - -|f5e5 d1d7 e7d7 e4e5|1341|r
1Hpbu|4kn1r/4q2P/4p1pQ/1b1pPp2/2pP4/1pP2N2/4rPKR/R7 b k -|e8f7 f3g5 f7e8 a1a8 e8d7 a8a7 d7c6 a7e7|1341|i
0KdRl|3r2k1/2q3p1/p1p3Qp/6P1/5P1b/4P2P/PPr5/R4RK1 b - -|d8d2 g6e8 g8h7 g5g6|1341|b
0cBpZ|3rr1k1/p1q2pp1/2pb3p/n4b2/8/3B2P1/PPP3PP/RNBQ1RK1 w - -|d3f5 d6c5 g1h1 d8d1|1341|j
0jYd0|3rr2k/pb3qbp/1p4p1/2pPp3/2Q1N3/1P3N1P/P2R1PP1/3R2K1 w - -|d5d6 f7c4 b3c4 b7e4|1342|k
1EHD3|7k/1p4rp/p2p1Q2/2pP2r1/P1P1P3/1P6/7K/8 w - -|f6d6 g5h5|1342|aC
0emnn|2r3k1/1p5p/p5pP/3p2N1/3q4/8/PP6/K4R1R b - -|c8f8 f1f8 g8f8 g5e6 f8e7 e6d4|1343|gp
1Zlws|2k5/pp6/1np1pN2/6R1/1K1PP3/1P5r/P6r/2B5 b - -|h2c2 g5g8 c8c7 c1f4 e6e5 f4e5|1343|c
1gLJo|r6r/1qp1kpQ1/p1p1bp1p/8/1b2N3/1P5P/P4PP1/3R1RK1 b - -|f6f5 g7f6 e7e8 f6h8 e8e7 h8f6|1344|s
1RzwL|3k3r/p3qpb1/1p1p2pp/4pb2/2P1n3/1P2P3/P4NPP/3RQRK1 b - -|e7e6 f2e4 f5e4 e1h4 d8c7 h4e4|1344|gqy
0Nwlm|4r2k/3p1p2/p1bR1q1p/1pQ5/8/1B4rP/PP3PP1/6K1 w - -|d6f6 e8e1 g1h2 g3g2|1344|b
0ZZYq|N4k1r/pp2bppp/2n5/4P3/2Q3n1/5Nq1/PPP1K1P1/3R1B1R w - -|d1d7 g3f2 e2d1 g4e3 d1c1 e3c4|1344|gy
1HMYF|r4bkr/pp2p1pp/2q1N3/2p5/6Q1/2N5/PPnP2PP/2B2RK1 b - -|c2d4 f1f8 a8f8 g4g7|1345|by
0UnH3|2r5/p2q1kpp/1p2p3/1P1n1p2/8/P2P1BP1/1Q3P1P/4R1K1 b - -|c8c3 f3d5 d7d5 b2c3|1346|k
0QzFM|8/6R1/4p3/4Pk2/2r2n2/P1p2K2/8/2B5 b - -|f4d3 g7g5|1346|a
0XO6i|2r3kr/2pRRppp/p7/2B5/5b2/8/PPK3P1/8 b - -|c8f8 e7f7 f8f7 d7d8 f7f8 d8f8|1346|cm
0YP8E|8/8/8/1p6/k5PQ/4q2K/8/8 w - -|h4g3 e3g3 h3g3 b5b4 g4g5 b4b3 g5g6 b3b2|1347|nuC
1PO58|1q1r2k1/2R4R/1r3Q1P/3p2p1/1P4P1/8/1P6/1K6 b - -|b6f6 c7g7 g8f8 h7h8|1347|bC
0VCY2|8/p7/2p4P/8/1k3N2/4K3/b7/8 b - -|a2b1 f4d3 b4c4 h6h7 b1d3 h7h8q|1347|n
1GPli|5rk1/4qppp/p5n1/P1p1p1PQ/4P3/3P3R/1r4PP/5RK1 b - -|f7f5 h5h7 g8f7 f1f5 f7e8 h7g6|1348|gos
1EHTc|1rb3k1/1p4b1/pN1q3p/P1pPn1p1/2P1B3/R5P1/1P4KP/3Q1R2 w - -|d1h5 c8g4 h5f7 e5f7|1348|l
0Ik0B|4r1k1/1bp2p2/3p4/p1p5/3bB3/1PN3qP/PBP3Q1/3R3K b - -|e8e4 g2g3 e4g4 h1h2 g4g3 h2g3|1348|f
0UqxM|7R/8/8/p4pp1/P1P1p3/1Pb3kP/4K3/8 w - -|c4c5 c3h8 c5c6 h8e5|1348|fv
1cd0u|r2q4/pb4kp/1p2r1p1/3pp3/2P1N3/PP1Q3R/5PPP/2R3K1 w - -|h3h7 g7h7 d3h3 h7g7 h3e6 d5e4|1348|f
06VPM|6k1/1qr2pp1/1p2p2p/4P2P/7Q/5P2/5P2/R5K1 b - -|b6b5 h4d8 g8h7 a1a8 b7a8 d8a8|1348|u
0QxoD|8/8/pK1RP3/1p3kp1/1P6/4r3/8/8 w - -|b6a6 e3e6 d6e6 f5e6 a6b5 g5g4 b5c4 g4g3|1348|uA
0fwWJ|7r/1bppbpk1/p5p1/1pPPp1p1/1P2Pq2/5PNr/P1B1RBQ1/3R2K1 w - -|g3f1 h3h1 g2h1 h8h1 g1h1 f4f3|1348|py
0Y1Dp|r5r1/3qppk1/p2p3B/1p2b2Q/8/P1P4P/1P3PK1/2R2R2 b - -|g7h7 h6g5 h7g7 h5h6|1348|bj
0X6QF|3R2nr/5ppp/pB2R3/1kbp4/6Q1/8/2q2PPP/6K1 w - -|d8d5 c2f2 g1h1 f2g1|1348|b
0sAuo|8/8/8/2kn2K1/p5B1/P7/8/8 w - -|g5f5 d5e3 f5g5 e3g4 g5g4 c5c4 g4f4 c4b3 f4e3 b3a3 e3d2 a3b2|1349|v
1EXhv|4R3/6pk/3Q3p/3p4/2p5/P1P5/2q2r1P/3R3K w - -|d6d5 f2h2 h1g1 c2f2|1349|b
0MkUM|5rk1/Q4pbp/P7/5R2/2qP4/2P1n3/6PP/5R1K w - -|f5f7 c4f1 f7f1 f8f1|1350|bt
0BjIb|3r4/p4k1R/8/1pp1Pn2/5PR1/2P5/PP1r4/2K5 b - -|f7e6 g4g6 e6d5 c1d2|1350|s
0snmI|r1bqkb1r/ppp2ppp/2n1p3/3p4/3Pn3/PP2PN2/2P2PPP/RNBQKB1R w KQkq -|b1d2 e4c3 c1b2 c3d1|1350|l
05us0|8/6pp/5qk1/1Q6/1Pp2pP1/7P/2P5/5K2 b - -|f6d4 b5f5 g6h6 f5h5|1350|bC
0pT9G|rn1qkbnr/1b2pppp/p7/1P6/2Bp4/2N1PN2/1P3PPP/R1BQK2R b KQkq -|d4c3 c4f7 e8f7 d1d8|1351|ox
1I0Rx|rn5r/p2kq2p/2p1bp2/2pp3Q/8/8/PPPB1PPP/R3R1K1 b - -|b8a6 e1e6 e7e6 a1e1|1351|mq
0ecX3|8/p5k1/Q1p3p1/2q1pp1p/1P6/P4PKP/6P1/8 b - -|c5b6 a6b6 a7b6 a3a4 g7f6 a4a5 b6a5 b4a5|1351|uC
1gS6t|2r4k/pp4pp/4Nr2/4p3/4P2q/1Q6/PP3bPP/R4R1K w - -|b3b7 h4h2 h1h2 f6h6|1351|bmp
06CXU|r7/1b1qR3/pp3kr1/2p2p1Q/2p5/1P6/P4PP1/5RK1 w - -|e7d7 g6g2 g1h1 g2g5 d7b7 g5h5|1351|j
11aJb|4k3/5p2/3p1P2/1p2r3/2n3Q1/8/5K2/8 b - -|d6d5 g4c8|1351|a
03lR8|2r3k1/5pb1/p5pp/1p2p3/1B1rR3/P3R2P/Bn3PP1/6K1 b - -|b2d3 e4d4 e5d4 e3d3 c8c1 g1h2|1352|kv
0Tqo1|1rr3k1/5ppp/R3p3/3p4/1q1Nb3/2P1P3/4QPPP/2R3K1 w - -|c3b4 c8c1 e2f1 c1f1 g1f1 e4d3 f1e1 d3a6|1352|fgp
0s3F0|2r3k1/1p4pp/p2R4/2Bp4/3Pn1r1/1P6/P5PP/3R2K1 w - -|d6d5 e4c3 d5d7 c3d1|1352|g
15o9a|7k/4Npp1/4p2p/8/5q1P/8/5nQ1/6K1 b - -|f4h4 g2a8 h8h7 a8g8|1352|b
06Roa|6k1/3r1ppp/2p2n2/ppqb4/5Q2/2P3P1/PPB2P1P/1N2R1K1 b - -|d7e7 f4b8 f6e8 b8e8 e7e8 e1e8|1353|ty
1ctqO|8/8/6Q1/2q2K2/5P2/8/3k4/8 w - -|f5e4 c5c2 e4d5 c2g6|1353|iC
1bM2G|r7/pppb3r/6n1/4p2k/4P3/3P1R2/PPPN1KP1/5R2 b - -|a8f8 f1h1 h5g5 h1h7|1353|i
1g9de|2r5/p4kp1/1p4bp/3r4/1Pp1N1P1/PnR1BP2/5R1P/6K1 b - -|d5d3 c3d3 c4d3 e4d6 f7e6 d6c8|1353|g
0wSsF|q6k/7p/3QNb2/2pP4/6p1/6P1/6KP/8 w - -|d6f4 a8d5 g2f1 d5e6|1353|g
004mT|5Q2/8/1b1kp1p1/5p2/3p4/5qPK/7P/8 b - -|d6c6 f8a8 c6d6 a8f3|1354|i
0hW9J|2rqr1k1/pbp1bp2/1p2pn1Q/6N1/2PP4/3B4/PP4PP/3R1R1K b - -|e7f8 d3h7 f6h7 h6h7|1354|by
03VYl|r3rn1k/p3qp1P/bp4pQ/3pP1N1/3p1P2/1P6/P7/2R3KR b - -|a6c8 h6g7 h8g7 h7h8q|1355|bnpy
1FTDw|5k2/5pp1/1pn3q1/3p4/3P1PPp/PP5P/2N1Q1K1/8 w - -|g2f3 g6c2 e2c2 c6d4 f3e3 d4c2|1356|gkmp
10duS|8/8/8/5Kpk/8/8/6P1/8 b - -|h5h4 g2g4 h4h3 f5g5|1356|uwz
0E8ZZ|5k2/1b2p1b1/2q5/2p3RQ/2Nn4/3P2PP/P5N1/6K1 w - -|c4e5 c6g2|1356|a
1ORN2|8/7p/1p3k2/p1p2p2/P1P2K1P/2P3P1/8/8 w - -|h4h5 h7h6 f4e3 f6g5 e3f3 g5h5 f3f4 h5g6|1357|uwz
0Ntdw|r2q1nk1/pb2bNp1/2n1prP1/1p1p1p1Q/2pP1B1P/2P1P3/PPBN1P2/2KR3R b - -|f6f7 g6f7|1357|any
104Vo|2r1k2r/1p2qp2/p3pNp1/2b1P3/5QPP/2pK4/PP1B4/7R b k -|e8f8 f4h6 h8h6 d2h6|1357|bm
1K5sx|3r2k1/1p3b1p/4p1p1/2Pn2N1/1n3P1P/rP6/1K2B3/2BR3R w - -|b2a3 d8a8 e2a6 a8a6 a3b2 a6a2 b2b1 d5c3|1358|c
1Bf61|2rq2kQ/pp3p2/4r1p1/2p5/3bN1P1/3B3R/PPP5/2K4R b - -|d4h8 h3h8 g8g7 h1h7|1358|b
14wDa|r5r1/pb2qkp1/1p2ppR1/7Q/3p4/8/PPP2PPP/R5K1 b - -|g8h8 g6h6 g7g6 h5g6 f7f8 h6h8|1360|cjs
0VPEA|8/3p3k/pp2p2p/2p3p1/6QP/1P1P1r1K/P1P3RR/5q2 w - -|g4f3 f1f3 g2g3 g5g4|1360|bf
0lViU|8/8/2p1k3/4P1P1/3PK2p/5P2/8/8 w - -|g5g6 h4h3 g6g7 e6f7 g7g8q f7g8|1360|z
13lw4|8/p7/6k1/1n2P2p/4B3/6PP/r2pK3/3R4 b - -|g6f7 e4d5 f7e7 d5a2 b5c3 e2d2|1360|g
0rBWn|rnbqkb1r/pp2pppp/5n2/4N3/2Bp4/2N5/PPPP1PPP/R1BQK2R b KQkq -|d4c3 c4f7|1361|ax
0RDBo|8/1p4kp/3p2p1/2p1p1P1/2P1Pr1P/1P1Q2R1/3N1qK1/8 w - -|g2h3 f4h4 h3h4 f2h2 g3h3 h2f4|1361|cmp
0qHfo|6k1/R5pp/8/5p2/1PP5/p5P1/1r4P1/5K2 w - -|b4b5 a3a2 a7a8 g8f7 b5b6 b2b1|1361|nA
1GEQW|8/5pkp/3P2p1/1p6/r4P2/2P4P/1P1Q2PK/5q2 b - -|f1f4 d2f4 a4f4 d6d7 f4f2 d7d8q|1361|n
0aqg8|rn1qkb1r/ppp1pppp/5n2/5b2/2Bp4/2N2N2/PPP2PPP/R1BQK2R b KQkq -|d4c3 c4f7 e8f7 d1d8|1362|ox
0kBjC|r1b1r1k1/pp1nppb1/1q1p2Bp/2pP4/2P2BnP/1P3N2/P2NQPP1/R3R1K1 b - -|g7a1 g6f7 g8f7 e2e6|1362|mpy
1gxnS|3r2k1/p4pp1/5p1p/8/2p1qP2/P1Q3P1/1P3P1P/2R3K1 w - -|c3c4 d8d1 c1d1 e4c4|1362|o
1beat|6k1/5pp1/4p2p/p3P2P/1br2PP1/5R2/8/R5K1 w - -|a1a4 b4c5 g1f1 c4a4|1362|j
0PQNg|2r5/pp1k1ppp/4pn2/3p4/3P4/5B1P/PBr2PP1/1R3RK1 w - -|f1c1 c2b2 b1b2 c8c1|1363|jko
0wnqT|8/8/Q3k3/4P3/2p2PK1/2q4P/6P1/1r6 b - -|e6d5 a6d6 d5e4 d6g6 e4e3 g6b1|1363|i
1JAAg|5k2/8/6PK/8/7P/8/1b6/8 b - -|b2g7 h6h7 g7b2 h4h5 b2e5 h5h6|1363|uvB
106GT|4r1k1/pp1q2p1/6p1/3P3n/P1P5/3Q1P2/1B3K2/7R w - -|d3g6 e8e2 f2e2 h5f4 e2d2 f4g6|1363|gmp
0Mdrl|r3k2r/1pp1qppp/1n1p1b2/p2Pn3/P1P5/1PN1BP1P/5P2/2RQKB1R w Kkq -|e3b6 e5f3|1363|aj
0wc9y|8/1p6/pbp2p2/P3p1k1/1P2P3/3Pr3/2P1N1K1/4R3 b - -|b6d4 e2d4 e3e1 d4f3 g5g6 f3e1|1363|gm
11nMB|5rk1/2p3p1/3qp2n/1p2N1Q1/4Pn2/2P3N1/6PP/5R1K w - -|f1f4 d6d1 g3f1 d1f1 f4f1 f8f1|1364|cdt
0WO7U|8/8/pp6/4k2p/1P4pP/P2K2P1/8/8 w - -|a3a4 e5d5 d3e3 d5c4|1364|wz
1m10L|3r1k2/5ppQ/2q1p2p/1n2b3/8/3B1PP1/3R2K1/2B5 w - -|d3b5 d8d2 c1d2 c6b5|1364|r
0wkc8|r1b2n1Q/ppq2kp1/2p1pr1p/8/4BPP1/2P5/PP5P/3R1RK1 b - -|f6f4 f1f4 c7f4 d1f1|1364|hq
0ApyM|1k2r1n1/pp1Q4/2p2p2/4b3/2q5/8/P1P3PP/3R1R1K b - -|c4e6 d7e6 e8e6 d1d8 b8c7 d8g8|1364|gq
0wKRe|7R/8/8/8/1b3P1P/pk3P2/4K3/8 w - -|h4h5 a3a2 h8a8 b4a3|1364|nqv
0KMKj|8/pp6/2p1kp2/2P1p3/1P2P1K1/P2P4/8/8 b - -|b7b6 c5b6 a7b6 a3a4 b6b5 a4a5|1364|uvz
1Nrb7|8/p4p1k/1p4p1/8/2BKQ3/2P5/P4qP1/8 w - -|d4d5 f2c5|1364|a
0x3pC|5Bk1/pp3ppp/1n2p3/6q1/3PP2b/1BNQ1b1P/PP3P2/R5K1 w - -|g1f1 g5g2 f1e1 g2f2|1366|bx
08FKT|r1bq2kr/ppppb1pp/2n5/6B1/4PP2/8/PPP3PP/R2Q1RK1 b - -|e7g5 d1d5 g8f8 f4g5|1366|jry
1LRuJ|8/p1p2rk1/1pP3q1/3PQ1p1/8/8/P7/4R1K1 b - -|g6f6 e5f6 f7f6 e1e7 g7g6 e7c7|1366|qy
1O6Pm|r6k/1R6/2p4q/3pPp1P/3P4/6Q1/6P1/6K1 w - -|g3g6 a8a1 g1h2 h6f4 g6g3 a1h1 h2h1 f4g3|1366|o
0VwT4|4brk1/7p/p2Qp1p1/3p4/3q4/7R/PPP1B1PP/6K1 w - -|g1h1 d4d1 e2d1 f8f1|1367|bdm
0oiva|r1b1k1nr/ppp2ppp/3p4/4n3/3Nq3/2P1B1Q1/P1P1BPPP/R3K2R b KQkq -|g8f6 g3g7 h8g8 g7f6|1367|g
1UVJD|Qn1qk2r/p2b1ppp/5n2/1Nb5/1pB5/4P3/1P3PPP/R1B1K2R w KQk -|e1g1 d7c6 a8a7 c5a7|1368|l
05R52|2K5/7p/3Pk1p1/1N2np2/p7/2P3P1/5PP1/8 w - -|c3c4 e5c4 d6d7 c4b6 c8b7 b6d7|1368|oB
1Ah1A|4k3/8/4p1r1/3p4/2pP2B1/1pP3BP/4Q1K1/1q6 b - -|b3b2 g4h5 e8d7 h5g6 b1g6 e2b2|1368|h
1Mdhk|r5r1/1pk1b3/p1q3p1/5bp1/3Npp2/2p4P/P3QPP1/R1BR2K1 b - -|c6f6 e2c4 c7b8 c4g8|1369|s
07fcs|6k1/p1q2pb1/4p1p1/4P2p/2bPB2P/2P2Q2/Pr1B1PP1/3R2K1 w - -|d2g5 c4e2 f3f4 e2d1|1369|gs
0q3Ly|6k1/R7/6K1/1r3p1P/8/8/8/8 b - -|f5f4 a7a8 b5b8 a8b8|1369|bA
1KvxE|8/8/4ppk1/4P1p1/6Pp/4P2P/6K1/8 w - -|e5f6 g6f6 g2f2 f6e5 f2f3 e5d5|1369|vz
1QMo6|5rk1/6p1/p3R1pq/1p1p1r2/3P4/2PQ1N2/PP3PPb/R4K2 w - -|a1e1 f5f3 g2f3 h6h3 f1e2 h3e6|1370|ms
1kUwn|r1bqk2r/4b2p/p1npN1p1/1pp1p3/4P1Q1/2NP4/PPP3PP/R1B2RK1 b kq -|c6d4 e6g7|1370|a
1ajPB|5Qk1/1b1qn2p/pp1p2p1/2pPn3/2P2N2/1PNB4/P5PP/5RK1 b - -|g8f8 f4e6 f8g8 f1f8|1370|bj
1ipOs|8/2k5/8/8/1p2pp1p/1P3P2/P2KP2P/8 b - -|e4f3 e2f3 c7c6 d2d3 c6d5 h2h3 d5c5 d3e4|1371|uwz
0d8ef|rnb1k1nr/pp1ppp2/2p5/6q1/3P3p/2P3B1/PP2PPP1/RN1QKB1R w KQkq -|b1d2 h4g3 h1h8 g3f2 e1f2 g5f6 f2g1 f6h8|1372|gmnpx
1ltSO|r3r1k1/2R2qpp/1B2bp2/4p3/pQ1p4/P7/P4PPP/1R4K1 b - -|f7f8 b6c5 f8f7 c7f7|1372|l
1BDYQ|1q2k2r/pp1nbpp1/2p1pn1p/2Pp1b2/3P4/1Q2PN1P/PP1N1PP1/R3KB1R w KQk -|f1a6 b7a6 b3b8 d7b8|1372|f
0Ltas|r3kr2/pp2p3/2p5/2P4p/1P2B1p1/P4nP1/5PK1/3R4 b q -|a8d8 e4g6 f8f7 g6f7 e8f7 d1d8|1373|x
1Qlyo|2r3k1/5pp1/4p1b1/7p/4P3/2PRP1PP/4r1B1/R5K1 w - -|g1f1 e2g2 f1g2 g6e4 g2f2 e4d3|1373|gkpy
04gjJ|rnbqr1k1/ppp2pp1/3p4/b2nP1NQ/3P4/P7/1P1N1PPP/R1B1K2R b KQ -|g8f8 h5f7|1373|a
060cV|r1bk3r/1p3R1p/pR1Bp1p1/3p4/B1nP4/2K1P3/P4PPP/8 b - -|c4b6 d6c7|1373|a
0onkh|1r5r/1q1bkp2/p3p1p1/3pP3/2p2PP1/2P1BN2/PP3QK1/7R b - -|b7b2 e3c5 e7d8 h1h8|1374|s
11dT4|8/7p/4k1p1/2N2p2/3KbP1P/6P1/8/8 b - -|e6f6 c5e4 f5e4 d4e4 f6e6 g3g4|1374|vw
0almL|8/6Q1/3pq3/2p4p/3pPk2/1P1P4/5KP1/8 b - -|h5h4 g2g3 h4g3 g7g3|1374|bC
0H6E1|r2qk2r/1b2bppp/p3pn2/1pn3B1/3N4/2NB4/PPP2PPP/2RQR1K1 b kq -|d8d4 d3b5 a6b5 d1d4|1374|j
0K4Lg|1r2k2r/pb3p2/3p1N1p/2p1b1p1/2B2p2/1P5Q/P1Pq2PP/4RRK1 b k -|e8e7 h3d7 e7f8 d7f7|1374|bh
1f9T8|3n4/Rk6/1P4q1/3p2r1/3P1Q2/2P3Pp/5K2/8 b - -|b7c6 f4c7 c6b5 c7c5|1374|bg
0m1Jy|8/1p5P/p4Q2/1kP5/1P6/P3n3/4q1P1/6K1 w - -|f6f2 e2d1 g1h2 e3g4 h2g3 g4f2|1374|g
0kiE3|8/pQ3p1k/1p4pp/2p5/8/8/PP2RqPP/3rR2K w - -|b7e4 f2f1 e1f1 d1f1|1375|bdmt
1K8Yg|r3kbnr/pp1q1ppp/2pp4/4p3/2PnP3/2N3Pb/PP1PNPBP/R1BQK2R w KQkq -|g2h3 d4f3 e1f1 d7h3|1375|br
0oGsH|8/8/2p1n3/1p1p2kp/3P4/1PP2KNP/8/8 b - -|e6f4 h3h4 g5h4 f3f4|1375|oB
0155R|4r1k1/pp2qp2/3p2pB/2nP4/P1P5/2P2R2/5QPP/4rRK1 w - -|f3f7 e1f1 g1f1 e7f7 f2f7 g8f7|1376|r
1Oytt|5rk1/p4p1P/1p6/3pP1R1/3r1q2/6Q1/P5PK/8 b - -|g8h7 g5h5 f4h6 h5h6 h7h6 g3e3 h6h7 e3d4|1376|gpy
1afJm|r6r/pppbkp2/3p1N1n/1B1N3R/3nP1p1/6P1/PPP5/R3K3 b Q -|e7e6 b5d7|1376|a
0e97a|rnb2k1r/pp1p1ppp/1n6/4Q3/q1P5/8/P2BPPPP/R3KBNR b KQ -|b6c4 e5c5 d7d6 c5c8|1376|g
1ak2Q|2bq1rk1/3n2bn/p2Q3p/2pPp1p1/2P1Pp2/P1N2P2/3NBBPP/1r3RK1 w - -|f1b1 f8f6 d6c6 f6c6|1377|l
0gS1B|r1bq2r1/ppN1pkbN/1n2Q1p1/3P4/8/2P5/5PPP/R3KB1R b KQ -|c8e6 d5e6|1378|a
0ssUp|8/8/6p1/p1p1p2k/PpPpP3/1P1P2KP/8/8 w - -|g3g2 h5h4 g2h2 g6g5 h2g2 g5g4 h3g4 h4g4|1379|uwz
1PxLI|8/8/8/PK6/1n5p/3P3k/8/8 b - -|h3g2 b5b4 g2g1 a5a6 h4h3 a6a7|1379|fn
1cOJy|r3r1k1/1p3p1Q/p3b1B1/4q2p/8/6PP/7K/5R2 b - -|g8f8 f1f7 e6f7 h7f7|1379|b
0anaW|1r4k1/qP1p1r1p/4p3/1R1bP1p1/p1pP1pP1/b1B2P2/3N3P/1R3QK1 b - -|a3f8 b5a5 a7a5 c3a5|1380|l
19ECL|8/4R3/5pk1/8/2R3K1/5P1P/P6q/8 w - -|c4c7 f6f5 g4h4 h2f2|1380|bC
1aXwd|8/7q/8/4P3/2kPKP1P/1p4P1/1Q6/8 w - -|e4e3 h7d3 e3f2 d3c2 b2c2 b3c2|1380|nC
0Bfet|8/8/1p6/8/2k1K3/4P3/8/8 w - -|e4f5 b6b5 e3e4 b5b4 e4e5 b4b3 e5e6 b3b2 e6e7 b2b1q|1380|nuz
1dDby|8/1p5p/p7/k3p1P1/3p3P/3K4/8/8 b - -|a5b4 h4h5 a6a5 g5g6|1380|uz
0ziau|rn1q3r/pp2bkpp/2p5/4Nb2/3p4/8/PPP1QPPP/R1B1K2R b KQ -|f7f6 c1g5 f6g5 e5f7 g5f6 f7d8|1380|gmpy
0WylI|3r2k1/5ppp/8/5n2/1Q6/P3B1PP/4KPq1/2R5 w - -|b4a5 f5g3 e2e1 g2g1|1380|bh
07JTo|r4r2/p2p1ppk/1p2n2p/4PN1R/6R1/2P3P1/P1PK4/8 b - -|a8d8 g4g7 e6g7 h5h6 h7g8 f5e7|1380|cm
1J6Ol|8/5p1k/4p3/3p2p1/1QpP2P1/P1P2PKP/8/2q5 w - -|a3a4 c1g1|1381|aC
0KS8J|8/5p2/1p3Pp1/P5kp/3q4/P4QPP/8/7K b - -|b6a5 h3h4 g5h6 f3f4 d4f4 g3f4|1381|C
1luP8|r1b1kb1r/p4p2/2pp2p1/7p/5P1q/2N4P/PPPKBnP1/R1BQ3R w kq -|d1e1 h4f4|1381|a
1Ungj|7k/R7/1P5p/1r2b1p1/8/2p5/2B3PP/6K1 w - -|b6b7 e5d4 g1f1 d4a7|1381|g
17Myn|3r3r/2q1kbQ1/p2p1p2/1p2p3/4PnPp/P1NB1P2/1PP4P/2R2R1K w - -|c3d5 f4d5 e4d5 d8g8 g7f7 e7f7|1382|l
17uOj|5r1k/R7/2Q2pbp/8/5P2/4q1P1/4PnBP/5R1K w - -|h1g1 f2h3 g1h1 e3g1 f1g1 h3f2|1384|cejm
1X6Su|8/8/6r1/8/8/5K2/2pr4/2Q1k3 b - -|d2d1 c1e3 e1f1 e3f2|1384|bC
1aRiZ|8/2P5/1p1n4/1Pk5/8/8/3K1N2/8 w - -|f2e4 d6e4 d2c1 e4d6|1384|fB
1BLsg|2Rn2k1/p4ppp/1p3b2/5p2/3r4/BP4P1/P4P1P/4NK2 b - -|g7g5 a3b2 d4d6 b2f6 d6f6 c8d8|1385|k
0TJ2j|6k1/2p2qp1/2Pp3p/r7/3Q2P1/7P/1B6/1K1R4 w - -|d4c3 f7a2 b1c1 a5c5 c3c5 d6c5|1385|h
0Namt|3r2k1/p2q3p/1p2p1p1/4P1P1/8/5R2/P1rBR3/4KQ2 w - -|f1f2 c2c1 d2c1 d7d1|1385|bm
0MoBR|R7/P7/8/5pp1/5k2/r6P/6PK/8 w - -|h2h1 f4g3 a8b8 a3a1 b8b1 a1b1|1386|cA
18txR|4rkr1/pQ2R3/2p5/3qN3/5p1p/2P3P1/PP3P1P/6K1 b - -|h4h3 e7f7 d5f7 b7f7|1386|b
0uLBl|5rrk/2R1R1p1/p2P3p/8/1p5P/4Q3/1q3PPK/8 b - -|f8f2 e3h6 g7h6 e7h7|1386|bm
09ebA|r3r1k1/1ppb1pp1/p3qP1p/2p5/2P1P3/8/PBP1Q1PP/3R1RK1 w - -|f1f5 e6f5 e4f5 e8e2|1386|j
0O9QB|8/8/8/3p4/P3p3/2K1P2k/7p/7N w - -|c3d4 h3g2 a4a5 g2h1 a5a6 h1g2 a6a7 h2h1q a7a8q h1d1|1387|lnqB
1FUOw|8/1pR5/8/k4pp1/1n6/1P3B1P/1K1r2P1/8 w - -|b2c3 d2c2 c3d4 c2c7|1387|i
0UNLg|8/5kp1/8/p7/Pp6/1P4pP/5rP1/5RK1 b - -|f7e6 f1f2 g3f2 g1f2|1387|A
1N5cJ|1r6/6p1/2R4p/4N3/1b2P3/pp4P1/1k2K2P/8 b - -|a3a2 e5d3 b2a3 c6a6 b4a5 a6a5|1387|c
0gvAP|2k2b1r/p1r3pp/1p2pp2/1B6/P1qP2P1/2P2QP1/1R5P/1R4K1 b - -|c4c3 f3a8|1387|a
0ESey|6k1/3br1p1/p4r2/8/6N1/8/P3RPP1/4R1K1 b - -|e7e2 g4f6 g8f7 e1e2|1388|r
0Sagi|8/bb1N2kp/2p2pp1/P3p3/4P3/8/P3BPPP/6K1 w - -|a5a6 b7c8 d7e5 f6e5|1388|l
0QvTs|1k6/1pp5/p4p2/PP4n1/2P5/2N3q1/2KR4/8 b - -|g3f4 d2d8 b8a7 b5b6 c7b6 a5b6 a7b6 c3d5 b6c6 d5f4|1388|gp
0BFjc|5R2/8/2p1PPr1/1p6/p2P1kn1/P1P5/1P6/4K3 b - -|g4f6 e6e7 f4e3 f8f6|1389|nr
08BKi|2r3k1/p4pp1/2p2np1/2Np4/3P4/q3PB1P/r4PP1/1R1Q2K1 b - -|a7a5 b1b3 a3c5 d4c5|1389|l
1cRUx|r4rk1/p1p3p1/2p1pb1p/3p4/3P1qP1/3Q1P1R/PPP1N1K1/R7 b - -|f4g5 h3h5 g5h5 g4h5|1389|l
1YcKB|2rr2k1/pp3ppp/2pp4/8/1PP1P2P/5P1q/P3KQ2/R2R4 b - -|f7f5 d1h1 h3h1 a1h1|1389|l
1fb6c|3q1rk1/Nprb1ppp/pB2pn2/2bp4/2P5/1P2P3/P3BPPP/R2Q1RK1 w - -|b6c7 d8c7 a7b5 a6b5|1389|l
0BFtY|r3r1k1/5p2/p1p1pp1p/1qbp4/1P1P1P2/P4R2/2P3PP/1R1Q2K1 b - -|c5f8 f3g3 f8g7 d1g4|1389|q
1KaoJ|6k1/pp2Q3/3p2r1/2p5/P4P2/1P1P4/2P4q/4KR2 w - -|e7b7 g6e6 e1d1 h2e2 d1c1 e2f1|1389|gy
0UuR1|8/2p2pk1/1p4q1/p2P3p/Pb2r2P/1P2NQP1/7K/5R2 b - -|b4d6 e3f5 g7f8 f3e4|1390|s
1A1F4|3r3k/5pp1/p3pn2/1p1q4/7P/4PNQ1/PP3PP1/1K5R w - -|f3g5 d5d3 b1a1 d3d1 h1d1 d8d1|1390|cdm
0wjT2|8/8/3p1p2/3P1P1k/p1p1P1p1/P1P4K/8/8 w - -|h3g3 h5g5 e4e5 f6e5|1391|wz
0NK3D|r7/pp3kpQ/2b1pr1p/8/2p1B3/2PpR1Pq/PP3P1P/R5K1 b - -|a8h8 h7h8 c6e4 e3e4|1391|f
0e2Fb|4rqrk/pp1b4/2p2pPB/3p4/1P1P3R/P2BP2P/6P1/6K1 b - -|f8h6 h4h6 h8g7 h6h7 g7f8 h7f7|1391|cfy
12g0s|r3kr2/pp5p/2nbR3/3p2p1/3P2n1/PP1B1QP1/1B3P1q/2R2K2 b q -|c6e7 d3b5 e8d8 f3f8|1391|bo
1Iakl|4r2r/2p2pk1/pp1q1np1/3PR3/8/P2B1Q2/1PP2PPP/4R1K1 w - -|e5e8 d6h2 g1f1 h2h1 f1e2 h8e8|1392|sy
1NQhV|6k1/3qppb1/ppbp2p1/7p/nPNPPB2/7P/2B2PP1/Q5K1 b - -|c6b5 c2a4 b5a4 c4b6|1392|k
0rfq4|r4rk1/pp3p2/5p1p/3n3N/8/5P2/P5PP/2RR2K1 b - -|f8d8 d1d5 d8d5 h5f6 g8g7 f6d5|1392|gkp
12dC3|8/3b2p1/8/8/3k1pNP/3p1P2/3K2P1/8 b - -|d7g4 f3g4 d4e5 d2d3|1392|w
1JZ7z|3R4/pb3p2/6pp/k7/P4bBK/4r3/6PP/1R6 w - -|b1b7 f4g5|1392|a
0NabA|r5k1/pppR1r1p/2n3pQ/2q2B2/8/1P4P1/PBP2b1P/R6K w - -|d7f7 c5d5 f5e4 d5e4 f7f3 e4f3|1392|cg
1ejBE|5bk1/2p1qp1p/6p1/p1NQn1P1/4Pp2/PB5P/1P3P2/1K6 w - -|c5b7 c7c6 d5a5 e7b7|1393|js
0dv6n|8/5kp1/1nN5/3p1pP1/3P1P1p/3K3P/8/8 b - -|b6c4 c6e5 c4e5 d4e5|1393|B
0eyBj|5r1k/pp2R1pp/2p4r/4R3/1P4qP/P3QpP1/2P2P1K/8 w - -|e7e8 h6h4 h2g1 h4h1 g1h1 g4h3 h1g1 h3g2|1393|cmp
1dXJh|rnb2bkr/pppp2pp/8/4N3/4n2q/2P5/PP1P1PPP/RNBQ1RK1 b - -|f8d6 d1b3 g8f8 b3f7|1393|b
1SiBD|r3nrk1/1pq1bp1Q/p3p1p1/2p3R1/4b3/1P1BR3/PBPP1PPP/6K1 b - -|g8h7 e3h3 h7g8 h3h8|1393|b
1kQHY|5k2/1pq2pb1/1p4Np/3Qp3/2BnP3/1P5P/P4PP1/6K1 b - -|f7g6 d5g8 f8e7 g8g7|1394|os
1A9CC|1k1r2r1/pp1bbp1p/q2p1p2/4p3/P1N1P3/1P4P1/1PNQ1P1P/R3K2R b KQ -|d7c6 c2b4 a6c4 b3c4|1394|l
1UZB1|5Rkr/1p2p3/4N1p1/r2P3p/7b/7P/pPPK3P/5R2 b - -|g8h7 f1f7 h7h6 f8h8|1394|bo
1hPsD|4kr2/2pq1B1R/p1n2Q2/8/1pPp4/8/PP6/2K5 b - -|f8f7 h7h8 f7f8 f6f8|1394|b
16ABR|8/6p1/6Kp/5P2/8/8/5k2/8 b - -|f2f3 g6g7 h6h5 f5f6 h5h4 f6f7 f3g2 f7f8q h4h3 f8a8|1394|nz
0w5zQ|8/8/8/8/P5p1/6k1/8/4K3 w - -|e1f1 g3h2 f1e2 g4g3 a4a5 g3g2|1394|nz
0QXCu|rnbqk2r/pppp1pp1/8/2bPp1Bp/2P1n3/6P1/PP2PP1P/RN1QKBNR w KQkq -|g5d8 c5f2|1395|ax
13vqp|8/Q3rkpp/2p2q2/3prb2/8/2P1RPP1/PP1N3P/4R1K1 w - -|a7d4 e5e3 e1e3 f6d4 c3d4 e7e3|1395|hjkp
0lTJB|8/8/1P1k4/8/p5K1/4P3/5P2/8 w - -|f2f4 a4a3 f4f5 a3a2 b6b7 d6c7 f5f6 a2a1q|1395|nz
0MMDn|1n1r4/1R6/2p1kp2/1n2p3/5PNN/6P1/3r4/4RK2 b - -|d2d1 f4f5 e6d6 e1d1|1396|s
0YTrx|8/8/4kpp1/3p3p/3P1KPP/5P2/8/8 w - -|g4h5 g6h5 f4e3 e6f5 f3f4 f5g4|1396|wz
0wcDb|8/8/1k4p1/7p/2pPpQ1P/1q2P3/6P1/2K5 b - -|c4c3 f4b8 b6c6 b8b3|1396|iC
18YiW|r2qk2r/ppp2ppp/3b4/8/3n4/5B2/P1P2PPP/R1BQ1RK1 w kq -|d1d4 d6h2 g1h2 d8d4 f1e1 e8f8|1396|jv
1A9sk|8/1p6/6p1/2P2b1p/2R2P1P/p7/1k1K4/8 w - -|c4a4 a3a2 a4b4 b2a3|1396|n
1jNu1|6r1/pp6/6k1/5p2/4r3/8/P1QRn1PP/4R1qK w - -|e1g1 e2g3 h2g3 g8h8|1396|bm
0mKLS|r3r1k1/ppp2p1p/6p1/8/2B5/1Pb1PQ1P/q1PRKPP1/7R b - -|c3d2 f3f7 g8h8 f7f6|1396|by
00ZWf|r1b2bnr/ppQp3p/2n2q1k/6pP/2B1P3/3P4/PPP2PP1/RNB1K2R w KQ -|c2c3 f8d6 c7d6 f6d6|1397|l
18eKg|r3k2r/7p/p1bR1p2/8/8/Q1P1B3/P2K1P2/6q1 b kq -|a8d8 d6d8 e8d8 a3d6 d8c8 d6c6|1397|gpy
0NUCt|1r3rk1/pp3p1p/3pBQpP/2p5/4q2P/8/5R2/6K1 b - -|e4e5 e6f7 f8f7 f6f7 g8h8 f7f8 b8f8 f2f8|1397|c
0ys9D|r4nk1/3q1ppp/BR3b2/P2P4/2p1P3/5P1P/2PQ4/5RK1 w - -|d2g2 f6d4 g1h2 d4b6 a5b6 a8a6|1398|gk
0AkeU|rnb2rk1/pp5p/1qpb1pp1/3p1p2/3P1P2/P1NBP1N1/1PP3PP/R2QK2R b KQ -|b6b2 c3a4 b2a1 d1a1|1398|l
1Umhn|r1bqkr2/pp2p3/1n5p/1p2Qp2/6P1/4P3/PPP2PP1/RN2K1NR w KQq -|b1d2 d8d2 e1d2 b6c4 d2e1 c4e5|1398|gmp
1ihed|8/8/r7/1R6/pK6/P7/2k5/8 w - -|b5a5 a6a5 b4a5 c2b3 a5b5 b3a3|1398|A
01Jpm|3R4/8/p5pp/2B5/5b1P/P3p3/8/3K1k2 w - -|d8f8 e3e2 d1c2 e2e1q f8f4 f1g2|1398|nov
1Ugxo|6k1/p2Q1p1p/6p1/3B2n1/P6q/8/5PP1/6K1 b - -|h4d4 d5f7 g5f7 d7d4|1398|j
0P1LR|8/8/8/6p1/2PK4/8/8/4k3 b - -|g5g4 d4e3 g4g3 e3f3 g3g2 f3g2|1398|z
0sba0|r3rk1Q/ppq2pb1/6p1/3pp1B1/4b3/2P2RP1/P4PK1/7R b - -|g7h8 h1h8 f8g7 g5f6|1399|b
1ClQ3|5k2/Q1P5/5n2/2Kp1B1p/3P4/2r2P2/P2b2PP/8 w - -|c5d6 d2f4 d6e6 c3c6|1399|b
1RCUH|2r3k1/1p3pp1/p6p/3p1P2/3P4/1br4P/1R4B1/4R1K1 b - -|f7f6 b2b3 c3b3 g2d5 g8f8 d5b3|1400|gkp
1JbPb|3r2k1/5p2/1p4p1/7p/3qP3/6P1/3r1NQP/R2R2K1 w - -|d1d2 d4a1 g2f1 a1f1 g1f1 d8d2|1400|f
1RZ6h|8/2p1P2p/2k5/1pP2K2/1P1R4/8/4r3/8 w - -|d4e4 e2e4 f5e4 c6d7 e7e8b d7e8|1400|A
0kSuf|1k3r2/ppp3pp/2P5/2q1P1p1/5r2/1QN5/PP3RPP/5RK1 b - -|f4f2 b3b7|1400|a
14XzH|6rk/5pQp/5Pp1/5q2/2p1R3/2B5/1P4PP/7K b - -|g8g7 f6g7 h8g8 e4e8|1400|bn
0t8F2|3r1rk1/pp3ppp/1q3b2/3Q4/4B3/1NP2b1P/PP3PP1/2R2RK1 w - -|d5b7 b6b7 e4b7 f3b7|1401|t
01tjv|4rr1k/2p3pp/p2P4/1p3p2/1P4n1/1BP1qP1R/P4QP1/R5K1 w - -|f3g4 e3f2 g1f2 f5g4 f2g1 g4h3|1401|jry
16Dbb|r2q3k/1pp3p1/1p1p3p/2nQp3/2P2r2/2P3NP/PP1N1PP1/R4RK1 w - -|b2b4 c7c6 d5f3 f4f3|1401|l
1HTsl|2rq1k2/1b1np1b1/p2p1nQ1/1p4N1/3P1B2/4PN2/PP3PP1/R3K3 b Q -|d8e8 g5e6 f8g8 g6g7|1401|b
1IMtz|r5k1/pppQ1ppp/2pn4/8/8/3P1N2/PqP2PPP/4R1K1 b - -|a8c8 d7c8 d6c8 e1e8|1402|bdm
15Vdp|4r2k/p4p1p/3P4/2Q5/6P1/5PK1/8/3r4 b - -|e8d8 c5e5 h8g8 e5g5|1402|C
0ypij|r2k4/7R/p3p3/3pN3/1p2nP2/8/6P1/6K1 b - -|a6a5 h7h8 d8e7 h8a8|1402|i
0SHht|6rk/1p1P4/p2bP2p/3N2pq/P1p1b3/4Q2P/1P6/3RR2K w - -|e3e4 h5h3 h1g1 h3h2 g1f1 g8f8|1402|y
0nzc3|qr4k1/3b1ppp/2nppb2/1Bp5/4P3/2NP1N2/1PP2PPP/3QR1K1 w - -|d1d2 f6c3 b2c3 b8b5|1403|k
1aDC6|1r3r1k/p5b1/4Qqp1/2pp2N1/8/2n5/PP4PP/R1B1R1K1 w - -|b2c3 f6f2 g1h1 f2f1 e1f1 f8f1|1403|cdm
0M6e1|2k1r3/ppq4p/2p2Q2/1PP5/P2p4/3B3b/5P1P/R1BRK3 w - -|e1d2 c7a5 d2c2 a5c3 c2b1 c3b3 c1b2 b3d1|1403|gy
0LXdB|r2q1b2/3n3p/b2N1pk1/4p3/P2pQ3/7P/1P3PP1/R4RK1 b - -|g6g7 e4g4 g7h8 d6f7|1403|b
0FEIQ|1k4r1/pp6/1q1p3r/5R2/8/3Q1PP1/PPP2PK1/3R4 w - -|d3b3 h6h2 g2h2 b6f2 h2h1 g8h8 f5h5 h8h5|1403|cmop
0dSM2|1k3r2/pp6/8/7p/8/1PBRP3/P4qPK/3R4 b - -|f8g8 c3e5 b8a8 d3d8 g8d8 d1d8|1404|cd
0dYut|1r3rk1/1b3ppp/p7/3p1N2/4p1Q1/1Pq4P/P1R3P1/5RK1 b - -|c3e5 f5h6 g8h8 h6f7 f8f7 f1f7|1405|gho
00Myw|r1b3r1/2q2p1k/1n2p2n/p2pP1NP/P1pP1QP1/1pP5/1P3PB1/R3R1K1 b - -|h7h8 f4f6 g8g7 f6h6|1405|g
0YeTE|2r3r1/p2qn1k1/3NR3/3Pp3/Q3P1pP/8/PP5P/1K3R2 b - -|d7a4 f1f7 g7h8 e6h6|1406|bg
0qHKL|r4rk1/4bppp/pq2p3/4Pn2/3PN1P1/2B4R/P1Q4P/R5K1 b - -|f5d4 e4f6 g7f6 c2h7|1406|bjmy
0mxsb|3r1r1k/p1n3p1/1p4Pp/2b1B3/4R3/P1p4Q/5q1P/R6K b - -|c3c2 h3h6 h8g8 h6g7|1406|bh
0H5VI|3k4/R4pp1/B6p/2BPp3/4Pn2/5P1K/1r4PP/8 w - -|h3g4 b2g2 g4f5 g2g5|1406|b
18HJT|rn2k1r1/1bqpn3/pp2pQ2/6B1/3NP2b/2NB4/PPP4P/R4RK1 b q -|h4g5 f6f7 e8d8 f7f8 g8f8 f1f8|1407|cdm
0oMSW|N7/5k2/R7/1p1rp3/5n2/6R1/PPPK1P2/8 w - -|d2c1 f4e2 c1b1 d5d1|1407|bdg
0HkMf|1k2r2r/ppq1b3/4p1pp/5p2/3RPP2/4Q1N1/PP4PP/2R3K1 b - -|e7c5 c1c5 c7c5 d4d8 e8d8 e3c5|1407|jm
05jmH|3r4/ppp1kp1p/4np2/7R/8/2N5/PPPrRPPP/6K1 w - -|g1f1 d2e2 f1e2 e6f4 e2e3 f4h5|1408|gp
0eiFP|6k1/R4pp1/4p2p/p2p4/3Pq3/4P1P1/r4P1P/2Q3K1 b - -|e4f3 a7a8 g8h7 c1b1 f7f5 b1a2|1408|g
0jJWj|8/2p1R3/1b1p3R/3r1kp1/7p/1p3P1K/6P1/8 b - -|f5f4 h6f6 d5f5 e7e4|1408|b
1GWqZ|5rk1/5pp1/4p3/6qp/4Q1P1/1P6/P1r1nPKP/R4R2 w - -|e4c2 g5g4 g2h1 g4f3|1408|b
1egmP|3r2k1/p1Q2ppp/3r4/8/2Pp2P1/PP2qn1P/1B5b/1K1R4 b - c3|d4c3 c7d8 d6d8 d1d8 e3e8 d8e8|1409|cdt
1NlV4|5r1k/4Q1pp/p4rq1/1p6/4B3/P6P/5RPK/8 b - -|g6h6 e7f8 f6f8 f2f8|1409|bt
1DiZ9|rn2k2r/ppq2ppp/3b1nb1/3pN3/3P4/8/PPP1BPPP/RNBQ1RK1 w kq -|e5g6 d6h2 g1h1 h7g6|1409|r
05NVJ|6n1/1p3pkp/n1p3p1/p3NNQ1/P3P3/7P/1q3PPK/8 b - -|g7f8 g5d8|1409|a
03rfy|4r1k1/p4pp1/8/2RKb2Q/q2P4/2R1P3/8/8 w - -|d4e5 e8d8|1409|a
0I79d|r4kr1/1bpB3p/4pq2/8/1b6/2N2NP1/1BP1QP1P/2KR3R w - -|c3e4 a8a1 b2a1 f6a1|1410|bmt
0Pv4u|8/8/3bP3/p3kP2/4B3/8/P5Kp/8 b - -|e5e4 f5f6 h2h1q g2h1 e4d5 e6e7|1411|nB
1hxbS|8/pp1R4/2p4p/4k3/2P5/3N1qP1/P6K/8 b - -|e5f6 d7f7 f6f7 d3e5 f7f6 e5f3|1411|gmpy
1V7r6|8/8/1k1b4/1P1P3p/2KNpp1P/8/8/8 w - -|d4f5 f4f3 f5d6 f3f2 d6e4 f2f1q|1411|mn
18V9o|2rq4/p2n1rpk/1p3n1p/5P2/3P4/2P1PNQ1/PP3P1P/2K3R1 b - -|f6g8 g3g6 h7h8 g6f7|1412|g
0bvGO|5rk1/pp4p1/4br2/3p3p/3Qp3/4Pq1P/PPP5/2KN1RR1 b - -|f3h3 f1f6 f8f6 d4f6|1413|h
1C0l6|2k2r1r/pppq2p1/1bn1p3/4p1Bp/Q7/3P2P1/PP2PPBP/2R2RK1 b - -|c6d4 g2b7 c8b7 a4d7|1413|o
0bztv|1r1qrbk1/7p/4p1R1/4Bp2/2pPpP2/p6Q/1P4PP/4R1K1 b - -|h7g6 h3h8 g8f7 h8h7 f8g7 h7g7|1413|cy
15uBQ|5rk1/pp3ppp/8/q6n/P7/1P1PRQPP/2r2R1K/8 b - -|c2c1 f3f7 f8f7 e3e8 f7f8 f2f8|1413|cm
1kzm2|rn1qk1nr/pbp1bppp/1p2p3/4N1B1/2PP3P/2N5/PP3PP1/R2QKB1R b KQkq -|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1414|hl
0vEZE|8/Rb3pk1/2q1pn1p/3r4/2N3p1/1PP1p1PP/2Q3P1/5R1K w - -|h3h4 d5d2 c2d2 e3d2|1414|n
08QKN|2kr2r1/1pp1bp1p/p1n5/3pP2q/3PnPp1/2N1B1R1/PPB1QP1P/R6K w - -|c3d5 e4g3 f2g3 d8d5|1415|hry
1HWTM|8/B6p/7K/5kP1/4pb2/8/5P2/8 w - -|a7e3 f4e3 f2e3 f5g4 h6h7 g4g5|1415|B
0i35L|8/1pp2k2/1P6/p1K4n/P2P4/2P5/8/8 b - -|c7c6 c5d6 h5f6 d6c7 f7e6 c7b7|1415|B
16QHA|2r1k1nr/pp1b1ppp/8/q7/4p3/P1P1P3/3Q1PPP/R1B1KB1R b KQk -|a5c3 d2c3 c8c3 c1b2 c3c2 b2g7|1415|i
19QEB|5r2/R4P2/4k1p1/3p2P1/3K4/8/8/8 b - -|f8f7 a7f7 e6f7 d4d5|1415|A
0YP92|8/8/8/p7/Pk6/5K2/8/8 w - -|f3e4 b4a4 e4d3 a4b3 d3d2 b3b2|1415|vz
1L7co|5rk1/5p2/6n1/3Q1p2/1P3P2/P1q5/5bBP/3RN2K w - -|d5d2 c3d2 d1d2 f2e1|1416|k
0lPjz|r2qkb1r/1pp3pp/p1n1pn2/3pp3/4P3/1QPP1N1P/PP3PP1/RNB1K2R w KQkq -|b3b7 c6a5 b7a8 d8a8|1416|l
09amb|4k1r1/1ppb1p2/p3p3/3nn3/7Q/P1qB4/2PN1PPP/3R1RK1 w - -|d2e4 e5f3 g1h1 f3h4 e4c3 d5c3|1416|h
0uqTi|rnb1qrk1/pp4pp/4p3/3p4/5b1Q/3B3P/PPPN2P1/2KR3R b - -|e6e5 h4h7 g8f7 d3g6 f7f6 g6e8|1417|iy
101rx|6k1/1p2qppp/7r/1Q6/4Pn2/1B3P2/P5PP/6RK w - -|b5f5 h6h2 h1h2 e7h4 f5h3 f4h3|1417|mp
1ilEG|1r6/p1k3pp/8/4qp2/Q1P5/8/Pr3PP1/3R3K b - -|b2b1 a4d7 c7b6 d1b1|1418|s
0xOEf|r2q1k1r/1pp2p2/1b1p4/p2P2pp/P2N2b1/1QPBP1P1/1P3PP1/R3K2R w KQ -|d3f5 b6d4 c3d4 g4f5|1418|k
0I0Od|8/6R1/5r2/P7/8/1K5k/2P3p1/8 w - -|c2c4 f6f3 b3b4 f3g3|1418|A
0XnGM|5r1k/bp4pp/p2pb3/4P2q/1PPp2n1/P2P2Q1/3B1PBP/R5RK w - -|f2f4 h5h2 g3h2 g4f2|1420|bemy
0sfnb|r2qkbnr/1pp2pp1/2np3p/p3N2b/P1B1P3/2N4P/1PPP1PP1/R1BQK2R b KQkq -|h5d1 c4f7 e8e7 c3d5|1420|bx
0InPz|rnbqkb1r/pp4pp/4p3/2ppP3/4n3/3B4/PPP2PPP/RNBQK1NR w KQkq -|f2f3 d8h4 g2g3 e4g3 h2g3 h4h1|1420|hl
1Or2D|2r1k1r1/1b1p1p2/1p2pn2/1B2B2p/P2P4/2P4p/2Q2PP1/1R3RK1 w - -|e5f6 g8g2 g1h1 g2f2 h1g1 f2c2|1420|joy
1ZdWc|1r1q2k1/6b1/3p2p1/2pP3p/1p2r1b1/3NB3/1P1QN1P1/R4RK1 w - -|e2g3 e4e3 d2e3 g7d4 e3d4 c5d4|1420|hm
0TKak|r3kb1r/ppp1pppp/5n2/3P1b2/1nP1q3/N7/PP2NPPP/R1BQKB1R w KQkq -|c1d2 b4d3|1421|ae
194iw|r1bqkbnr/pp1p1ppp/8/1R1nPN2/8/P7/2PBPPPP/3QKB1R b Kkq -|d5e7 f5d6|1421|ae
0bCtv|7k/pp3Q2/2p3rp/3p4/3q2P1/7P/PP3R2/6K1 b - -|d4g7 f7e8 h8h7 f2f7|1421|hq
1ghMX|rnbqkbnr/ppp2ppp/4p3/4N3/8/3Q4/PPP2PPP/RNB1KB1R b KQkq -|g8f6 d3d8 e8d8 e5f7 d8e8 f7h8|1421|gp
1EZZ7|r3k2r/ppp2ppp/1nnb4/5b2/2KP4/2P2P2/PP2B1Pq/RNBQNR2 w kq -|c4b3 c6a5|1421|a
13Qd2|r1b2rk1/1p2qn1p/p3p1p1/3p4/5R2/2NQ1N2/PP3PPP/R5K1 b - -|f7e5 f4f8 e7f8 f3e5|1421|y
19zVS|5k2/6R1/3p1P2/6K1/3n1P2/6P1/7P/4r3 w - -|h2h4 d4e6 g5f5 e6g7|1421|g
12DZ9|2Rr3k/6p1/4Q2p/1p5K/4B1PP/4n3/P1p5/3q4 b - -|c2c1q e6e8 d8e8 c8e8|1422|bmt
0uans|rn3rk1/ppp2ppp/5n2/3q4/P5P1/2P1b1P1/1P1NPP2/R1BQKB1R w KQ -|d2f3 e3f2 e1f2 d5d1|1422|ox
1VrpN|8/7p/5ppP/3p4/n2P4/Bkp2P2/rP2R1P1/1K6 b - -|c3b2 e2e3 a4c3 e3c3 b3c3 b1a2|1422|o
1F99z|2r2rk1/pR3ppp/4bn2/2q3N1/3pPQ2/P2P4/1P2N1PP/5BK1 b - -|f6g4 g5e6 f7e6 f4g4|1423|k
0eFCG|8/8/1p6/p2p1k1p/P2P1ppP/1P3P2/4K1P1/8 b - -|g4f3 e2f3 f5g6 f3f4|1423|wz
1NrHe|2rqkb1r/pQ2pppp/8/3pP3/2P1n1b1/8/PP3PPP/RNB1KB1R w KQk -|c4d5 c8c1|1423|af
1L1Lo|3r3k/p5p1/1p5p/n7/P2Nq3/2P2Q2/4r2P/4RR1K b - -|d8d4 e1e2 e4f3 f1f3 d4d1 h1g2|1424|v
1Fb6V|2rq2r1/pp1b1pkQ/3bpn2/3pN1p1/3P4/P1N1P3/1P4PP/1BR2RK1 b - -|f6h7 f1f7 g7h8 f7h7|1424|b
08GpS|r2qk2r/ppp2pQp/3p4/2b5/2BnPB2/2NP1b2/PPP5/R3K2R b KQkq -|f3h1 g7f7|1425|ax
13GTG|Q5k1/4pr1p/3p2p1/8/3pNn2/1P3q2/5P1P/4R1K1 b - -|f7f8 e4f6 e7f6 a8f3|1425|hj
0O9Tw|7k/p2q3p/1p6/8/3p2QP/4r3/PPP2r1K/R5R1 w - -|h2h1 e3h3 g4h3 d7h3|1426|bt
0Xurf|2r3k1/2rbR2p/p2p2pB/3P4/4NPP1/7P/P7/7K b - -|d7b5 e4f6 g8h8 h6g7|1426|b
0qKSL|4r1k1/1p3p2/1b3q1p/p5p1/8/2P1pPB1/PP2Q1PP/3R3K b - -|f6e6 d1d6 e6a2 d6b6|1427|s
11IyF|1k3b1r/pp1r1Rp1/2q1p3/8/3P3p/1PP2Q1P/1B4P1/R5K1 b - -|f8d6 f3c6 b7c6 f7d7|1427|k
1fLNE|2krr3/ppp2pb1/7p/2pNp1p1/1nq1P3/5P1P/PPPQN1P1/2KRR3 b - -|c4a2 d5e7 c8b8 d2d8 e8d8 d1d8|1427|cdjo
0jiNp|6r1/2P5/5R1p/8/3P4/7K/P4p1P/6k1 b - -|f2f1q f6f1 g1f1 d4d5 g8c8 d5d6|1427|u
0Oukr|6rk/1p4qn/p1n1p2p/3pP3/2pN1P2/P1P3rP/1P1RQ1BK/6R1 w - -|d4e6 g3h3 g2h3 g7g1|1427|bj
0wdxc|r2qkb1r/pb3ppp/1p6/2PQ4/1n6/6P1/PPP1NPBP/R1B1K2R w KQkq -|d5b7 b4c2 e1f1 d8d1|1427|bg
0PhJW|5r1k/p3r1pp/3p1q2/3Q4/8/B1P5/P3RPPP/3R2K1 w - -|d1e1 f6f2 e2f2 e7e1 f2f1 e1f1|1427|cmo
0gFpU|r2r4/7k/p3Q2p/q5p1/4N1Pn/1P6/2P2P1P/5R1K b - -|a5d5 e6d5 d8d5 e4f6 h7g7 f6d5|1428|gp
0dO3M|6R1/5Kpk/7p/1p1pR2P/p2P2r1/P1P5/2b5/8 w - -|e5e6 g4f4 f7e7 h7g8|1429|o
0kzam|r2q1r2/2ppbkpQ/pp2p3/4P3/8/2P5/PPB2PPP/R1B3K1 b - -|f8h8 c2g6 f7f8 h7h8|1430|bs
1LOwW|4r2k/pp4bp/5qp1/8/1P1n1B2/P7/B4QPP/5R1K w - -|h2h3 e8e2 f2g3 e2a2|1430|s
0W3fI|r3k2r/pb1nqp1p/1ppp2pB/4p2n/4P1NP/2P1Q3/P1P1BPP1/R4RK1 b kq -|e7h4 h6g5 h4g5 e3g5|1430|l
0GZBJ|5rk1/1p1bp1b1/1q2n1Q1/pP1p1N2/P2p4/4P3/3N2PP/2R3K1 b - -|d4e3 f5e7 g8h8 g6h5 g7h6 h5h6|1430|cy
05FhO|3r4/ppR5/6kp/8/5P1P/1N6/PP1pr2K/3R4 w - -|h2g3 d8d3 g3g4 h6h5|1430|b
1QKUd|r3kb1r/1p2pppp/pq6/5b2/1nP5/2N2P2/PP1PN1PP/R1BQK2R w KQkq -|c3d5 b4d3 e1f1 b6f2|1430|b
1eMi4|rn3rk1/pp4pp/8/2pp4/3q1B2/1QNP2P1/PP3nPP/R4R1K w - -|h1g1 f2h3 g1h1 d4g1 f1g1 h3f2|1431|cejmy
0rEgR|rn1qkbnr/pp3ppp/3p4/2p1N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq -|g4d1 c4f7 e8e7 c3d5|1431|bx
1ka9P|8/3bK3/2kP4/8/1pB5/8/8/8 b - -|d7h3 c4e6 h3e6 e7e6 b4b3 d6d7 c6c7 e6e7 b3b2 d7d8q|1431|nB
0Bzb0|r1b1k3/p4pp1/2p5/3pq3/6nP/2N2K2/PP2PPB1/R2Q1R2 w q -|d1a4 g4h2|1431|a
1a4O8|3Q4/ppp2pkp/2p4P/8/6P1/3bB3/PPq5/6K1 b - -|g7g6 d8g5|1431|a
0zQAd|2R3rk/1R3Qpp/p4n2/3p4/8/5PP1/4q1KP/8 w - -|g2h3 e2f1 h3h4 g7g5|1431|b
11f6q|r2qkbnr/pQp3pp/2n2p2/3p3b/3P4/2P1PpBP/PP3PP1/RN2KB1R b KQkq -|f3g2 b7c6 e8f7 f1g2|1432|fr
0vdHV|5Q2/P1k4p/2p3p1/8/8/q7/3b1PPP/5K2 w - -|a7a8q a3d3 f1g1 d3b1|1432|bd
10xXX|8/p6Q/8/8/6K1/2q5/2k4P/8 b - -|c3d3 h7d3 c2d3 h2h4 d3c2 h4h5 c2b1 h5h6 a7a5 h6h7 a5a4 h7h8q|1432|nuC
03W5g|4r1k1/pp1n1r1Q/6p1/2p5/2B2P2/1P2P1R1/PB1q3P/2R2K2 b - -|g8h7 g3h3 h7g8 h3h8|1432|bh
1IiYQ|8/1p1k2r1/p1n1R1p1/8/1PP2P1P/P1K3P1/8/8 w - -|e6f6 d7e7 f6c6 b7c6|1433|l
0pgS2|8/5BPb/8/8/2p2p2/3k1K2/8/8 b - -|c4c3 f7g6 h7g6 g7g8q|1433|noB
1lGCu|8/3Q1pkp/p5p1/8/4b1Pb/4K2P/3R4/4r3 w - -|e3f4 g6g5 f4e5 e4c6 e5d6 c6d7|1433|j
0n2pl|1r4k1/Rp1n1ppp/2p5/2Pp4/1QqBrP2/2P3P1/5P1P/5RK1 w - -|a7b7 c4b4 b7b4 b8b4 c3b4 e4d4|1434|kt
1Kw9Z|4q1k1/3r3p/1R2P1p1/3p2n1/3P4/4Q3/6PP/6K1 b - -|e8e7 b6b8 d7d8 b8d8 e7d8 e6e7 d8e8 e3g5|1434|ns
0fpEo|8/4k3/8/pP5P/3p4/1rpP4/5R2/5BK1 w - -|f2f5 c3c2 f5c5 b3c3|1434|nq
0UpPL|5rk1/p5pp/2p2q2/Q1p5/2P1R3/1BN5/PP1r1PPP/R5K1 w - -|c3d1 d2d1 a1d1 f6f2 g1h1 f2f1 d1f1 f8f1|1434|cdm
1AvDn|6k1/P4pp1/1n5p/1Pqp4/3p4/5PQP/6PK/8 b - -|c5b5 g3b8 g8h7 a7a8q b6a8 b8b5|1434|n
0YSzr|r1k1Qb1r/ppp1n1pp/2n5/2N1P3/8/1P6/P2P1KPq/RN6 b - -|c6d8 e8d7 c8b8 d7d8 e7c8 c5d7|1435|ceo
17uJx|r2q1rk1/p4pp1/3p3p/nN1P4/2p1Pn2/P1B4b/2B2PP1/R2QR1K1 w - -|g2h3 d8g5 d1g4 f4h3 g1h2 g5g4|1435|hry
11AlW|5n2/p2Rr3/1p2P3/1P2p3/2B1Ppk1/8/P5P1/6K1 b - -|f8d7 e6d7 e7d7 c4e6 g4g3 e6d7|1435|gnpq
06sPk|8/5p1p/p3p1p1/2K5/1p3Pk1/1P4P1/P1P4P/8 b - -|g4h3 c5b4 h3h2 c2c4 h2g3 c4c5|1435|uvz
0rgHQ|7r/1p4k1/p1pp2q1/4p1N1/3P2Q1/8/PPP2P2/6K1 b - -|h8f8 g5e6 g7f7 g4g6 f7g6 e6f8|1435|ghjpy
0aKv3|2k5/ppp1R1p1/8/8/4PQ2/5KNr/P6P/5q2 w - -|f3g4 h3h4 g4h4 f1f4|1436|op
0BFxj|2r4r/4kB2/p3Q2p/1p4p1/1P6/8/P1q5/2b2R1K b - -|e7d8 e6d6|1436|a
0yGjh|5rk1/2q2p2/6p1/1p1B3p/2prP2P/2Q3P1/2R2P2/6K1 b - -|d4d3 c3d3 c4d3 c2c7 d3d2 d5b3|1436|j
1ezd4|r7/2k2B2/p1pp1N1p/1p6/3nP3/P3K1q1/1PP2R2/5R2 w - -|e3d4 c6c5 d4d5 g3e5|1436|b
13a2P|2R2bk1/p4pp1/8/4p3/8/3Q3P/5PPK/1r2q3 b - -|e1f2 c8f8 g8f8 d3d8|1436|bmp
0G4Pc|r4n1k/1b1n1QP1/p3p1P1/3pq3/Npp3P1/8/PPP5/1K3R2 b - -|e5g7 f1h1 f8h7 h1h7 g7h7 f7h7|1437|cgty
0EXhU|r1b2k1r/pp4pp/2pq4/3B2B1/3Q4/8/P4PPP/4R1K1 b - -|c6d5 g5e7 d6e7 e1e7 f8e7 d4g7 e7d6 g7h8|1437|gkp
0YfVa|2kr4/p2r2pp/8/4pb2/1b1nN3/1B3PP1/PPPB2P1/2KR3R w - -|d2b4 d4e2 c1b1 d7d1 h1d1 d8d1|1437|cdjo
0RbuN|8/6pk/5p1p/8/1Qp5/P5P1/5P1P/1q4K1 w - -|g1g2 b1b4 a3b4 c4c3 g2f3 c3c2|1437|nC
1LyfG|3B4/1p2Kp2/kP3P2/8/5bp1/8/8/8 w - -|e7f7 g4g3 d8c7 g3g2 c7f4 g2g1q|1437|nB
18GEz|2r4r/8/2R5/1p2p1pk/4P3/1BKP4/1PP4N/8 w - -|b3d5 c8c6 d5c6 h8c8|1438|hq
1k2Ba|8/1kp1qNr1/2p3P1/1p2P1K1/3PQ3/2r1P3/2P2R2/8 w - -|g5f5 g7f7 g6f7 e7f7 f5g4 f7f2|1438|i
1Wr5b|rn1qk1nr/ppp2ppp/8/8/2BP1pbb/2N2N2/PPP3P1/R1BQK2R w KQkq -|h1h4 g4f3 d1f3 d8h4|1439|kr
0lcJc|r4rk1/pp4p1/4p1Qp/1b2P3/8/2B4R/PP3qPP/6RK w - -|h3h6 f2g1 h1g1 f8f1|1439|bmp
09YGV|r1b2rk1/ppp2Np1/7p/3B4/3P4/7P/PP3qP1/RNBQb1K1 w - -|g1h1 f2f1 h1h2 e1g3 h2g3 f1d1|1439|jy
1Zr9D|8/6p1/5p1p/8/2pK4/1kP4P/6P1/8 b - -|g7g5 g2g4 b3c2 d4c4|1440|uwz
06aAU|8/3rk1p1/4p3/6Q1/1P3K2/r7/8/8 b - -|e7d6 g5c5|1440|aC
08KDw|2r4k/6p1/3p3p/p2qpQ2/8/P1P3PK/1r3R1P/5R2 b - -|b2f2 f5c8 d5g8 c8g8 h8g8 f1f2|1440|f
11EVP|3qr1k1/1b3p2/5n1p/1p4p1/p1p1p3/P1P3B1/1PB1QPPP/3R2K1 b - -|d8b6 d1d6 b7c6 d6f6|1441|s
1BkV7|8/8/2kr1p1R/5P2/4PKP1/1p6/8/8 w - -|g4g5 f6g5 f4g5 d6h6 g5h6 b3b2 f5f6 b2b1q|1441|jnA
0PoqB|3r4/5kp1/p4P1p/1p2p2P/1P2q2b/P4R1P/2P3QK/8 b - -|h4f6 f3f6 f7f6 g2e4|1441|j
1H0ZT|2r3k1/5pp1/1p2q2p/1p6/3R4/1P2BN1b/1P1Q1P2/4R1K1 w - -|e3f4 e6g4 f4g3 g4f3 d4d8 c8d8 d2d8 g8h7 d8d3 f3d3|1441|g
1iclc|rnbqkbnr/pp2pppp/8/8/2Bp1B2/2N5/PPP2PPP/R2QK1NR b KQkq -|d4c3 c4f7 e8f7 d1d8|1443|ox
1dDhC|r4nk1/p1q2bbp/2p3p1/2Pp1NP1/8/1PQB4/PB6/1K5R b - -|g7c3 f5h6 g8g7 b2c3 d5d4 c3d4 c7e5 d4e5|1443|cry
0AgtT|2r4r/1p1k1ppp/1b1N4/4n3/6b1/4P3/PP3PPP/R3KB1R w KQ -|d6c8 b6a5 b2b4 a5b4|1444|b
0mD7r|2r1rb2/6k1/p4pnp/1p1B1p2/2P5/2BP3P/PP5K/R5R1 b - -|e8e3 g1g6 g7g6 a1g1 g6h7 d5g8 h7h8 c3f6|1444|mp
1HMYZ|4rrk1/p3q3/b1pbN1pp/3p1p2/3B4/1PP3P1/P5QP/R3R1K1 w - -|e6f8 e7e1 a1e1 e8e1 g1f2 e1e2|1444|y
0sqid|8/5p2/1q6/1p2KQk1/1P6/8/8/8 b - -|g5h6 f5f6 b6f6 e5f6 h6h5 f6f7|1445|C
0Xshm|8/p5Q1/1p2p3/3k2p1/4q3/P6P/1P1K1PP1/8 b - -|e4g2 g7b7 d5d4 b7g2|1445|iC
0jMLD|8/8/P7/3R1p1p/3p3k/1P2p3/5r2/4K3 b - -|f2a2 d5d4 h4g3 d4a4 a2b2 a6a7|1445|nA
0dz2R|2k5/pp5p/2b5/2Qp4/P7/1P2Ppq1/4B3/3R1K2 w - -|e2b5 g3g2 f1e1 f3f2 e1d2 f2f1q|1445|jnoy
0XzBa|6k1/pp2qpp1/2p5/3p2p1/3P1P1K/2P4P/PP1Q1R2/6r1 w - -|f4g5 e7e4 d2f4 e4h7|1445|b
18Okz|2rr2k1/p4pp1/q3pb1p/1RPn4/P2P4/3NP1P1/2Q2P1P/1R4K1 b - -|d5e7 d3b4 a6b5 a4b5|1446|l
0uv4N|8/8/1k3p1p/p1p1b3/P1BrP3/1P2K2P/8/7R w - -|h1g1 d4c4 b3c4 e5d4 e3f4 d4g1|1446|imq
1ihSP|rn2r3/ppk1b3/2pq1p2/2Np1Q2/3p4/8/PPP2PPP/R3KB1R w KQ -|c5e6 d6e6 f5e6 e7b4 e1d1 e8e6|1446|hjmq
1JndK|3rr1k1/1p3ppp/p2P2b1/2p5/q7/5B1P/1P3QPK/3R3R b - -|d8d6 d1d6 a4f4 f2g3 f4g3 h2g3|1446|f
0V3Ow|8/8/8/p1R4P/1k6/8/4K3/7r w - -|c5g5 a5a4 g5g4 b4b3|1446|uvA
0XKzp|6rk/pp3p1p/5p2/4n1q1/2rQB3/6P1/PPP2P1P/3R1RK1 w - -|d4e3 g5e3 f2e3 c4e4|1447|k
0o5wt|8/8/6p1/1p4k1/2p3P1/2P2K2/1P6/8 b - -|g5h4 f3f4 h4h3 f4g5 h3g3 g5g6 g3g4 g6f6|1447|vwz
0xzkY|r7/ppq1k3/2p1pn2/6p1/2B5/1QN1P2r/PP3P1b/3R1R1K w - -|c4e6 h2g1 e6h3 c7h2|1447|bjmqy
13KNX|6k1/q4pp1/P6p/2p5/Q7/1P4PP/7K/8 b - -|h6h5 a4e8 g8h7 e8e4 g7g6 e4b7 a7b7 a6b7|1447|nC
0dZp9|8/2p5/p1P5/b1KP2p1/P4pBp/4kP1P/8/8 b - -|e3d3 d5d6 c7d6 c5d6|1447|B
17IKQ|8/8/5k2/5p1K/5P2/3r2P1/8/7R w - -|h1h3 d3d8 g3g4 d8h8|1447|buA
07wZw|8/8/p5p1/1pkp1P2/3p3P/P5p1/2P1K3/8 b - -|a6a5 f5g6 g3g2 e2f2|1447|z
1VKvT|1rb1k1r1/p3pp1p/3p3q/1ppPb3/4P2p/2P1PQ2/PPKNB1PP/5R1R b - -|c8d7 f3f7 e8d8 f7g8 d8c7 g8f7|1448|gx
0MYzS|r5k1/1pp2ppp/p1q2n2/2Pp1p2/3Pn3/1BNQP3/PP3PPr/R4RK1 w - -|g1h2 f6g4 h2g1 c6h6|1448|q
1MssA|r1bq1rk1/ppp1bppp/8/8/2Q2Bn1/2N2N2/PP3PPP/R3R1K1 b - -|c8e6 e1e6 f7e6 c4e6 g8h8 e6g4|1448|g
1HQyT|1r4k1/1bbQ1pp1/p3pq1p/1pP5/1P6/P5P1/5PBP/3R2K1 b - -|b7g2 d7c7 b8f8 g1g2|1449|fr
01d2J|r3r1k1/pp4pp/2pq4/3nNQ1b/3P4/4pP1P/PP2P1B1/1K1R3R b - -|g7g6 f5f7 g8h8 f7e8 a8e8 e5f7 h8g7 f7d6|1449|gmq
0eyhI|8/8/7p/2pPk1p1/bp4P1/p2PK2P/P1P5/3B4 b - -|e5d5 c2c4 b4c3 d1a4|1449|jB
0z31B|r2q1r1k/p1pb2p1/B1pb3p/3p3Q/5p1n/1P5P/PBP1NPP1/4RRK1 b - -|f4f3 h5h6 h8g8 h6g7|1449|bhy
0Drn2|8/5ppk/2Q1p1p1/1pNp4/1Pnq1P2/8/4RKPP/8 w - -|f2e1 d4g1|1449|a
0PIU0|6k1/5pp1/N1P1p2p/3p4/3Pn2n/P3P2P/1r4PK/R3R3 w - -|e1g1 h4f3 h2h1 e4f2|1449|bh
1QGUe|r7/2P2ppk/4b2p/4p3/4P2P/5qP1/p1Q2P2/R4BK1 w - -|f1c4 e6h3 c4f1 h3f1 g1f1 f3h1 f1e2 h1a1 c7c8q a8c8|1450|ipu
0vgZt|8/4k3/p3r1pp/1p6/1P3PK1/P2R1P2/8/8 b - -|e6d6 d3d6 e7d6 f4f5 g6f5 g4f5|1450|A
0PsJY|rn1qk1r1/pbppb3/1p2P2p/8/3P1p2/2PQ4/PPBN1PPP/R1B2RK1 w q -|d3h7 g8g2 g1h1 g2g7 f2f3 g7h7|1450|j
162Qp|b3qrk1/R4pp1/1p3n1p/3p1N2/1P1Nr3/2PQ2P1/6PP/R5K1 w - -|a7a8 e4e1 a1e1 e8e1 d3f1 e1f1 g1f1 f8a8|1450|y
0OUgY|r3kb1r/pbpq2pp/2n2p2/1B1Pp1N1/3n4/2N2Q2/PP3PPP/R1B2RK1 w kq -|d5c6 d4f3 g5f3 b7c6|1451|r
1mBSE|8/8/6pk/7p/8/8/5KPP/4R2r b - -|h1h2 f2g3 h2g2 g3g2|1451|lA
17kL9|1k6/qp4r1/2nNp3/1Q1pPp1p/7P/P7/5PPK/1R6 w - -|d6b7 g7b7 b5c6 b7b1|1451|i
150kr|r4bnr/ppp4p/2np4/6k1/3PPB2/8/PPP3PP/RN3RK1 b - -|g5f6 f4e5 f6g6 e5h8|1451|ij
1Epm7|8/5p2/3r2k1/1PR4p/5Pp1/4K1P1/8/8 b - -|d6b6 c5c6 b6c6 b5c6|1451|A
01mqD|4B1k1/2p2p1p/1p1p1P1K/p2P2P1/2P5/1P6/8/2n5 b - -|c1b3 e8f7 g8f7 h6h7 b3d2 g5g6 f7f6 g6g7|1451|mno
10WiM|r5k1/4Qppp/4p3/1N1pq3/r3n3/4B3/R1P2PPP/6K1 w - -|a2a4 e5a1 a4a1 a8a1 e3c1 a1c1|1452|cmt
0b02Q|8/8/3p2k1/1P1P2pp/4q3/6PK/1P1Q3P/8 w - -|b5b6 g5g4 h3h4 e4e7 d2g5 e7g5|1452|cC
0mPCd|5k2/2p3pp/4p3/2P5/p2P2qP/Pr2p1P1/1P2R2K/3Q4 b - -|b3b2 d1f1 f8e7 e2b2|1453|r
1JVGi|8/8/1k6/6R1/P2PB3/1P6/1Kb2r1p/8 w - -|g5g2 c2e4 g2f2 h2h1q|1453|fjn
11vwE|8/p7/2r5/3n1pk1/8/P1p1PKP1/1B6/3R4 w - -|d1d5 c3b2 d5b5 c6b6 b5b2 b6b2|1453|fn
1Jyuy|3q1k1r/ppN2ppp/8/1B1p1b2/8/2Q5/PPn2PPP/3K3R b - -|d5d4 c3c5 d8e7 c5f5|1453|g
1YJUs|rnbqk1nr/ppppbppp/8/8/3Q4/1P6/P1P1PPPP/RNB1KBNR w KQkq -|d4g7 e7f6 g7g3 f6a1|1454|gls
1KShh|2b1k3/7p/3Pp3/P4p2/5P2/2q2QP1/R5BP/2r2n1K w - -|f3c3 f1g3|1454|adj
0Ca9M|r3k2r/ppp1bp1p/6p1/4PP1K/2B5/2N5/PP5P/R2R4 w kq -|f5g6 h7g6 h5g4 h8h4 g4f3 h4c4|1454|ij
0ReVp|8/8/8/2p3p1/R7/8/p1K2k2/r7 b - -|a1c1 c2c1 a2a1q a4a1 g5g4 a1a2|1454|fA
0hFsO|5k2/8/R5p1/4p1Np/1q5P/8/4B3/5K2 w - -|a6g6 b4b1 f1g2 b1g6|1454|g
0i7Xj|1Q6/Q1R1br1k/6pp/8/4pq2/8/P3p1PP/4R1K1 w - -|c7e7 f4f1 e1f1 e2f1q|1454|bn
1aXxW|2r4r/4kqbQ/1p1ppp2/p1p5/4PN2/3P3P/1PP3P1/4RR1K w - -|f4g6 e7d7 g6h8 c8h8 h7h8 g7h8|1455|lmv
14ROk|8/2k3p1/1p1p1n2/1Pp1p2p/2P1P3/2NP1K2/6P1/8 b - -|g7g5 c3d5 f6d5 e4d5 c7d8 f3e4 d8e7 e4f5 h5h4 f5g5|1455|B
0MLAj|8/4k3/4p1p1/4K1P1/7P/8/8/8 w - -|h4h5 g6h5 g5g6 h5h4 g6g7 e7f7 g7g8r f7g8|1455|uz
1gsvM|2kr3r/pp3ppp/2p5/4P3/3N4/P1n2P2/R4PBP/5RK1 w - -|a2d2 d8d4 d2d4 c3e2 g1h1 e2d4|1455|gmp
1YHqe|3r2k1/1b4p1/1p4P1/2bnN2p/P1BN1P2/2P1P3/1PK5/3R4 w - -|d4e6 d5e3 c2b3 d8d1|1456|gjo
1g0BU|r1b1k2r/1p2bppp/p1n1p3/3pPn2/Q2P4/4BN2/1q1NBPPP/1R3RK1 b kq -|b7b5 e2b5 b2b5 b1b5|1457|ht
0RWWG|r1bq1rk1/ppp2ppp/2nb4/4p3/3PB2P/5N2/PPP2PP1/R1BQK2R w KQ -|e4h7 g8h7 f3g5 h7g8|1457|fv
0LTSH|4r3/1p3pk1/pq3p1p/3p1B2/6nN/1PP3P1/P1Q2b1P/5RK1 w - -|f1f2 e8e1 g1g2 g4e3 g2h3 e3c2|1457|g
0dcR4|1r1r2k1/6pp/1NpN2q1/P1P1p1b1/8/Q2P4/P3R1PP/1K6 b - -|g5e7 a3b3 g8h8 d6f7 g6f7 b3f7|1457|g
08gaI|8/8/n6p/1p1kPppP/1p1P4/1P2K1PN/8/8 b - -|a6c7 h3g5 h6g5 h5h6|1458|mB
0Jalw|8/ppq1r1k1/2nR2pp/3Q1p2/2B5/1Pp3P1/P4P1P/6K1 b - -|e7e1 g1g2 e1e8 d6d7 c7d7 d5d7|1458|g
033xz|rn2k2r/pp2qppp/2p2n2/2b2p2/2BP4/5N2/PPPK1PPP/R1BQ3R w kq -|d4c5 f6e4 d2e1 e4c3|1458|j
0jiUb|r1bqkb1r/ppp2ppp/5n2/3np1B1/8/1B6/PP3PPP/RN1QK1NR b KQkq -|d5e7 b3f7 e8f7 d1d8|1459|ox
1OOys|5rk1/p1r2ppp/2q5/Qppn4/4N3/3R1PP1/PP4KP/4R3 b - -|c5c4 d3d5 c6d5 a5c7|1459|ko
01Zuf|3n2k1/pR4pp/8/qB1p4/3Pn1Q1/5N1P/5PPK/2r5 b - -|d8b7 g4e6 g8h8 e6e8|1459|bd
00coU|6k1/R7/5K2/1r6/5r2/p4N2/8/5R2 w - -|f6e7 f4f7 e7d6 f7a7|1459|i
09krd|2q2rk1/1p3p2/p1b2B1p/8/P1QR1b2/1P6/N4PP1/7K w - -|d4f4 c8h3 h1g1 h3g2|1459|bh
1dHBQ|r3q1k1/P4pp1/5bp1/1Q1p4/3P1P2/6P1/3RrB1P/1R5K b - -|e2d2 b5e8 a8e8 b1b8 e8b8 a7b8q|1460|nq
02DwR|k7/P7/1K6/1N6/8/4p1p1/3n4/8 b - -|d2c4 b6a6 e3e2 b5c7|1460|bvB
1PgK3|5R2/6r1/1pp3k1/3p4/2p2P2/P1P3K1/1r3P2/7R b - -|b2c2 f4f5 g6g5 f2f4|1460|bA
0pube|1k6/1q6/4p3/2P1P3/2P2Q1B/3P1b2/5KrP/R7 w - -|f2e3 g2e2 e3d4 b7b2|1460|b
13i3l|8/6R1/1P1k1P2/7p/2b5/3pp3/8/4K3 w - -|b6b7 d3d2 e1d1 c4b3 d1e2 d2d1q|1460|ny
13kZd|rn1qk1nr/1ppb1ppp/p3p3/8/2BP4/1QP1P3/P4PPP/R1B1K1NR w KQkq -|b3b7 d7c6 b7b3 c6g2|1461|s
0aDyQ|2b3k1/p3b1pp/4pn2/1B1pB3/N3p3/1P2P2P/P4PP1/6K1 b - -|c8d7 e5f6 e7f6 b5d7|1461|k
0THL8|8/8/6p1/7p/5KPP/8/6k1/8 b - -|g2h3 g4h5 g6h5 f4g5 h3g3 g5h5|1461|z
0hfwp|8/8/4k3/Rp1r1p2/2KP4/8/5P2/8 w - -|a5b5 d5b5 c4b5 e6d5 b5b4 d5d4 b4b3 d4d3|1461|vA
06awF|2r3k1/1R3Rpp/p3p3/3pP3/P2P4/8/5KPP/2r5 b - -|c8c2 f2g3 c1g1 f7g7|1461|vA
0fRpS|3r2kr/pp3p1p/1q4p1/2b1Q3/8/P2P4/1P3PPP/RN3RK1 w - -|b2b4 c5d4 e5e1 d4a1|1462|gs
1FNCf|8/1k3pp1/3p4/p1nP2P1/P1PK3P/8/8/8 b - -|c5a4 h4h5 a4c5 h5h6 g7h6 g5h6|1462|uB
1btK4|8/2p5/1p1p3p/3Pk1p1/PpP2pP1/1PbK1P1P/8/2B5 b - -|c3e1 c1b2 e1c3 b2c3|1462|B
1f6Cu|8/3k2Kp/p2P2p1/8/5B1P/6P1/5r2/8 b - -|f2a2 g7h7 a2h2 h7g6 a6a5 h4h5 a5a4 h5h6|1462|u
1hEfz|8/8/7P/1b1kbp2/2pp4/6P1/1P1R1K2/8 b - -|d5e4 d2e2 e4d5 e2e5 d5e5 h6h7|1462|mn
00rNc|1q5r/p3kpp1/2Q1p2p/3pP2P/2n3P1/2N2P2/PrP5/K3R1NR w - -|g1e2 b2a2 c3a2 b8b2|1463|bmq
18RdD|5rk1/pp3ppp/2p3q1/7r/3N2P1/2Pn1P2/PPQ4P/R4R1K b - -|h5h3 d4f5 g6g5 c2d3|1464|s
1CO6V|r1bqkb1r/1p2ppp1/p2p1n1p/4P3/2BQ1P2/8/PPP3PP/RNB2RK1 b kq -|d6e5 c4f7 e8f7 d4d8|1464|ox
1h0Wi|2q3k1/pb4r1/8/1p2R2p/2pP4/P1P4P/3Q2P1/6RK w - -|e5g5 c8h3|1464|ah
1MIdA|6k1/p4pq1/4p1p1/3p4/3P1Q2/3r4/P4PP1/2R3K1 b - -|d3d4 c1c8 g8h7 f4h2 g7h6 c8h8 h7h8 h2h6|1464|op
0LzAA|3R4/4rkpp/p3qP2/1pb4P/2n2B2/5N2/PP2QPP1/6K1 b - -|e6e2 f3g5 f7f6 d8f8 e7f7 f8f7|1464|c
07bg6|6k1/pb3ppp/1q1p4/8/N7/PP1r1P1n/3Q2PP/1R3R1K w - -|d2d3 b6g1 f1g1 h3f2|1465|bem
04BBn|r5r1/1p1k1p2/p3b2q/3Bb3/8/P2Q3P/1P3PP1/R4RK1 b - -|h6h3 d5e6 d7e6 d3h3|1465|jpr
0xGJu|r4r1k/p3qp2/2p1bn2/1p4R1/8/2P5/P1BQ1PPP/R5K1 b - -|f8g8 g5h5 f6h5 d2h6|1465|bmqy
18fB0|4r3/6bk/2NpP1p1/1p1P2Pp/p3n2B/P3Pr2/1PP5/1K1R3R w - -|h1f1 f3f1 d1f1 e4d2 b1c1 d2f1|1465|gp
00HXr|2k4r/Q1p2pp1/5n2/3rNq2/4p2p/6Pb/PPP1BP1P/R3R1K1 b - -|h4g3 a7a8|1465|a
0FQWe|rn1qkb1r/1p3ppp/p4n2/3NpbB1/4P3/8/PPP2PPP/R2QKB1R b KQkq -|f5e4 d5f6 g7f6 d1d8 e8d8 g5f6|1465|jp
0fDDp|rn1k3r/ppp3p1/4Q3/6p1/3q4/P2B3n/1PP3PP/RN3RK1 w - -|g1h1 d4g1 f1g1 h3f2|1466|bemy
1OIqB|rn1qkb1r/pQ2pppp/5n2/1b6/8/2P5/PP3PPP/RNB1K1NR w KQkq -|b7a8 b5c6 a8a7 c6g2|1466|s
0ta0k|6k1/5p2/3R1B2/3p4/2p4P/2P1PbP1/6r1/5K2 b - -|g2g3 d6d8 g8h7 d8h8 h7g6 h8g8 g6h5 g8g3|1467|i
0wCi6|R7/4kp2/1p1npN1N/3pP3/3P3P/2b5/p4PK1/r7 b - -|c3d4 h6g8|1467|a
1ZtDm|7r/p7/1p6/2p2p2/2k2N2/1P3P2/P1PK4/8 b - -|c4d4 c2c3 d4e5 f4g6 e5e6 g6h8|1467|g
0HNoW|2r2rk1/p2n1p2/1p2p1BR/4q3/8/P2Q4/1P3P2/1R3K2 b - -|f7g6 d3g6 e5g7 g6e6 f8f7 h6g6|1467|hoy
03Yux|1R6/4bkpp/5q2/2p5/2Q4P/2P1P1P1/P4P1K/3r4 b - -|f7g6 c4g4 g6h6 g4d1|1467|g
0VX5s|r4rk1/pq3ppp/1pp1p3/2b5/8/2PR1Q2/P4PPP/2BR2K1 b - -|c5e7 d3d7 b7a6 d7e7|1468|s
1FIBJ|r1b1nrk1/1p1nq1p1/p2bppN1/2pp3Q/P2P3P/2P1P1B1/1P1N1PP1/R3K2R b KQ -|d6g3 g6e7|1468|afy
0x4cK|8/pp6/8/2P3p1/1Pk3K1/P7/8/8 b - -|c4b3 b4b5 b3c4 c5c6 b7c6 b5c6|1468|uz
04q5c|6r1/4kB2/3p1p2/2q1pP2/1p2b3/pQ4P1/PPP5/1K1R4 b - -|g8g3 b3e6 e7d8 d1d6 c5d6 e6d6|1468|o
0wpD3|6k1/8/p5pp/1p3p2/2pK3P/P7/1PP3P1/8 b - -|g6g5 h4g5 h6g5 d4e5 g8f7 e5f5|1468|z
1VFD7|5rrk/2Q3pp/2p5/p4N2/6P1/P1q5/4pBPP/4R1K1 w - -|f5e7 c3e1 f2e1 f8f1|1468|bm
1hI5m|1r4k1/6b1/3p1pp1/1q1Pp2p/1N2PP1P/2Q3P1/6K1/2R5 w - -|b4c6 b5e2 g2g1 b8b2 c3b2 e2b2|1469|qu
0rR4w|6k1/ppQ3pp/3p1r2/3P4/2P5/6PK/PP3r1P/R7 w - -|g3g4 f6f3 h3h4 f2h2 h4g5 h7h6 g5g6 f3f6|1469|coC
0Y9P3|7k/4R3/3p4/5Kp1/4P2p/6r1/8/8 b - -|h4h3 f5g6 g3f3 e7e8 f3f8 e8f8|1469|cyA
0Uv02|r3k3/1p3pp1/2n1p1p1/p2p4/P2Pn1P1/1B1Qq1b1/1PP1N1R1/R3K3 w Qq -|g2g3 e3f2 e1d1 f2f1|1469|b
1IvDv|5rk1/1R3r1p/p2pQp2/2bPp3/8/2PB2P1/P2q1P1P/1R4K1 w - -|b7f7 d2f2 g1h1 f2f3|1469|by
0VTlA|2kr1b1r/ppp1pppp/8/8/3qn1b1/6Q1/PPB3PP/RNB1K1NR w KQ -|g3e3 d4d1 c2d1 d8d1|1470|bm
0YZWt|8/p4p2/2k1p1p1/1p2P1P1/6KP/1P6/P7/8 b - -|c6c5 h4h5 g6h5 g4h5 c5d4 h5h6 d4e5 h6g7 e5d6 g7f7|1470|z
19reM|3r4/pq6/2k1B2p/2p1Q3/5P2/8/PPP3KP/8 b - -|b7e7 e6d5 c6d7 d5c6 d7c6 e5e7|1470|o
11SLZ|8/7p/4k3/2B1P3/B7/2P4P/Pr4r1/1K1R4 w - -|b1a1 b2a2 a1b1 a2a4|1470|g
1BF5D|8/5k2/1P2p3/3pBpK1/3P1P2/7N/6p1/7r w - -|b6b7 h1h3 b7b8q g2g1q|1471|bfkn
0pX30|r1q2rk1/1pp3pp/1pnpb1n1/3Np3/2P1PpB1/3P3P/PP3PPN/R2Q1RK1 w - -|d5c7 e6g4 d1g4 c8c7|1471|r
0zT67|8/8/p7/K7/1n2BP2/2k5/8/8 b - -|b4a2 f4f5 c3d4 f5f6|1471|u
0oUZm|8/1N2k1pp/1Q2b3/8/5p2/1P4PK/PB2PP1P/3rn3 w - -|h3h4 e1g2 h4h5 d1d5 b2e5 d5e5|1471|c
0ZLYK|6k1/5pp1/2r4p/3q4/2N5/1Q4PP/2R2P1K/8 w - -|c4a5 d5b3 a5b3 c6c2|1472|hk
1Jfhw|2b1r3/Q4p2/p1p1k3/7q/P3p2B/2PnP3/3K2P1/5R2 b - -|c8d7 f1f6 e6e7 f6h6 h5h4 h6h4|1472|jy
0lCtN|5rk1/p4rpp/1p1Q4/3P4/8/B5P1/P3qP1P/5RK1 b - -|f7f2 d6f8 f2f8 f1f8|1473|bt
1LKgv|r2qkb1r/pp3ppp/2np1n2/4N1B1/2B1P1b1/2N5/PP3PPP/R2QK2R b KQkq -|g4d1 c4f7 e8e7 c3d5|1473|bhx
1QKbI|8/8/8/7R/4b3/3pk1PP/7K/8 w - -|h5h8 d3d2 h8d8 e4d3|1473|nqv
0V5kF|3r3k/1Q3p1p/pb2p3/2p2p2/b4N2/1Nq1P3/5PPP/2R3K1 w - -|b7b6 c3c1 b3c1 d8d1|1473|bdm
0SHxr|r1b1k2r/ppp1qpp1/2np1n1p/bQ1Bp3/4P3/B1PP1N2/P4PPP/RN2K2R b KQkq -|e7d7 d5c6 d7c6 b5a5 b7b6 a5b4|1474|hk
11can|rnk4N/pp1bp1b1/2p4p/6p1/2B2n1B/2qP1N1P/P2R1PP1/4KQ1R w K -|h8g6 c3c1 d2d1 g7c3 f3d2 c3d2|1474|cq
0frsH|6k1/6p1/p1q5/8/1p1p4/1P1P1p1p/P1P2Q1P/6K1 w - -|f2d4 c6g6 g1f2 g6g2|1474|C
1cWMa|8/p1p3pk/3b3p/8/PP2R2K/3P1R1P/6r1/8 w - -|e4g4 d6e7 h4h5 g7g6 g4g6 g2g6|1475|t
0HIyU|rn1q1rk1/pp2ppbp/3p1np1/3N4/4P1b1/2B2N2/PPP1BPPP/R2QK2R b KQ -|f6e4 c3g7 g8g7 d1d4 e4f6 d5f6 e7f6 d4g4|1475|gkp
0tkA3|3r1rk1/1p3pp1/p1n1bq1p/3p4/8/2PQ1N1P/PPB2PP1/R3R1K1 b - -|f6g6 d3g6 f7g6 e1e6|1475|k
0UEtW|1r1r2k1/1B3p1p/1P1pbqp1/p7/P1PR4/2Q3P1/1B3P1P/6K1 b - -|b8b7 d4d6 f6c3 d6d8 g8g7 b2c3|1475|mr
0pxjF|2RQ4/5pkp/4p1p1/4q3/4p3/P5PP/5P1K/1r6 b - -|e4e3 d8h8 g7h6 h8e5|1475|i
09vaO|3r2k1/7B/3q3Q/8/4p3/P1p3PP/5P1K/4r3 b - -|g8h8 h7g6 h8g8 h6h7 g8f8 h7f7|1475|cjy
1DIAj|2K5/2P1k3/8/8/8/8/pr6/R7 w - -|a1a2 b2a2 c8b7 a2b2 b7c6 b2c2|1476|fA
12D4x|3r1r1k/6p1/1b1N3p/2p1B2Q/4P3/p6P/P1n2qP1/R3R2K b - -|c2e1 h5h6 h8g8 h6g7|1476|bh
05qg5|2k5/1pp3Bp/p7/5P2/6P1/5P2/PPr3rP/3K3R b - -|g2h2 h1h2 c2h2 f5f6 h2f2 f6f7|1476|n
1VIlh|5k2/7R/2p2p2/3p1P2/3r2P1/r7/4B3/2K1R3 w - -|h7h2 a3a1 c1c2 a1e1|1477|i
0iKbS|8/8/8/p2p1k2/PP3P1p/1P3K2/8/8 b - -|a5b4 a4a5 h4h3 a5a6 h3h2 f3g2 h2h1q g2h1|1477|uz
0riGt|8/3r1Rp1/1Pk3P1/8/2pP4/p1K5/8/8 w - -|b6b7 d7b7 d4d5 c6b6|1477|vA
0cWq5|r1bk1r2/5Bpp/2p1P3/ppb5/8/2N3B1/PPK3PP/3R4 b - -|d8e7 g3h4 g7g5 h4g5|1477|b
1eWEZ|r3r1k1/pbppqppp/1p6/4R1N1/2B2Q2/2P5/P1P2PPP/2K4R b - -|e7e5 f4f7 g8h8 f7g8 e8g8 g5f7|1478|cemy
09Bs6|r3r1k1/pp3pp1/7p/2pN4/3pP1b1/PB1P1q2/1PPQ1P2/R3K1R1 w Q -|d5c7 e8e4 d3e4 f3e4 d2e3 d4e3|1478|m
1FaN0|8/8/PR5p/2P2kp1/3p4/2n1p2P/4K3/8 w - -|e2e1 d4d3 b6b2 d3d2 b2d2 e3d2|1478|ny
1bWNl|r6k/p5pp/p4b2/2qQ4/P7/3R3n/6PP/2B2RK1 w - -|g1h1 c5g1 f1g1 h3f2|1479|bem
0qVFY|5r2/8/8/1p6/p2kp3/P7/1PK2P1R/8 w - -|c2d2 f8f2 h2f2 e4e3 d2e1 e3f2|1480|gmnpyA
07KFG|1k5r/ppp3p1/3bQ3/3pB2r/3P4/2P2RP1/P1P1q1B1/R5K1 w - -|a1f1 h5h1 g2h1 e2h2|1480|bmy
0gBO0|2r1k3/2r2p2/p3p3/1b1pPp2/1Q3P2/1RP1KB2/q7/6R1 b - -|a2b3 g1g8 e8d7 b4d6|1480|b
0qMMK|r1r4k/7p/4q1p1/p2R1p2/1pP1n3/1P2P2P/2Q2PPN/4R1K1 b - -|e6d5 c2b2 e4c3 c4d5|1481|hr
01RWL|8/1B1K4/p4k2/8/1P4p1/5p2/P7/8 w - -|b7a6 g4g3 b4b5 g3g2 b5b6 g2g1q|1481|nB
1em7s|1n5R/5p1p/2p2p1k/3p4/1p1P1b2/3B1P1P/1PP1KP2/rq4Q1 b - -|b1g1 h8h7 h6g5 h3h4|1482|b
0iRPY|8/6p1/1p6/1Pb1k2p/2Kp1P2/1N3P2/7P/8 b - -|e5f4 b3c5 b6c5 b5b6 f4e3 b6b7 d4d3 b7b8q|1482|n
0VETh|r4rk1/p5pp/2p1p2Q/1p1pp2P/4P2q/6R1/PPP1KPP1/R7 b - -|h4g3 h6e6 g8h8 f2g3|1483|r
1CIHK|8/8/5P2/1P2p2b/4P3/P3K1p1/7k/7B w - -|b5b6 h2h1 e3d3 g3g2 b6b7 g2g1q|1483|fnB
0sM8D|5rk1/1p4p1/p4p2/6N1/1P2pNP1/P3Q2P/2qr2P1/5RK1 w - -|e3e4 f6g5 e4c2 d2c2|1483|f
1Bkt0|5rk1/5ppp/BQ2pq2/8/1P6/4PP2/n4P1P/2R3K1 w - -|c1c2 f6g6 g1f1 g6c2|1483|g
0BvPY|3R1Q2/pq4pk/7p/5p2/8/1Pr4P/2P3P1/1K6 b - -|b7g2 f8f5 g2g6 d8h8 h7h8 f5g6|1484|o
0jAjh|6K1/6P1/5k2/7q/8/8/R7/8 b - -|f6g6 a2a6 g6g5 a6a5 g5g4 a5h5|1485|iyC
0ge7u|8/8/5p1p/R1k1bPp1/2ppK1P1/7P/8/8 b - -|c5b4 a5e5 f6e5 f5f6 b4b3 f6f7 c4c3 f7f8q|1485|mn
0ctpS|4R3/5p1k/4p1p1/q5P1/1pB2b2/1P6/P4R2/1K6 b - -|f4g5 f2f7 h7h6 e8h8|1486|b
183cN|2r4k/2r3pp/p2pQ3/4p3/2P5/8/P2q1PPP/2RR2K1 b - -|c7c4 e6c8 c4c8 c1c8|1487|bdt
0RxLE|5nk1/1Q3p1p/1B6/4q1p1/2B5/p5P1/5PKP/r7 b - -|e5g7 b6d4 g7g6 d4a1|1487|s
08Oqo|8/4k3/2R1P3/2Pp4/4r2p/3K2pP/6P1/8 b - -|e4e6 c6e6 e7e6 d3d4|1487|wA
0RHWa|5rk1/pb5p/1p6/1QppN3/4nr1q/2P5/PP2B1PP/R4RK1 w - -|b5d7 f4f1 e2f1 h4f2 g1h1 f2f1 a1f1 f8f1|1487|cdo
1Qm4r|4r1k1/PB3p1p/2P3p1/8/4qP2/6P1/1P6/5KQ1 w - -|a7a8q e4e2|1487|a
1AoA7|r1b2nk1/1p4p1/2p4p/2bpBp1q/p2N3P/2PP2P1/PP1Q1PB1/4R1K1 b - -|f8g6 g2f3 h5f3 d4f3|1488|l
0k5t3|8/1K2k3/7p/1B2Pp2/Pn5P/8/8/8 w - -|b5c6 b4c6 b7c6 f5f4 a4a5 f4f3 a5a6 f3f2|1488|nu
0BF7M|2kr2r1/Qbpq1pp1/Bp1bp2p/8/6n1/1PN3P1/PBPP1P1P/2KR2R1 b - -|b7a6 a7a8|1488|a
0fO9e|b1r1r3/p2R1pk1/1p2q1N1/4p3/Pp2P1Q1/7P/5PP1/3R2K1 b - -|e6g6 d7f7 g7f7 d1d7 e8e7 d7e7 f7e7 g4g6|1488|hmp
05010|r1b1r1k1/pp3ppp/1bq5/8/3n1Q2/1PN2P2/P1P1N1PP/R1B2R1K w - -|e2d4 c6c3 c1d2 c3d4|1489|f
1Pe64|2rq1r2/pp2bkn1/4p1R1/5p2/3P1N1p/P6Q/2P2PPP/5RK1 b - -|f8h8 g6g7 f7g7 f4e6 g7g6 e6d8|1489|gop
0NYWd|2r3k1/1p1Q1ppp/p5n1/8/P2Pq3/1P5P/1B4P1/5R1K b - -|c8c2 d7f7 g8h8 f7f8 g6f8 f1f8|1490|cdm
0zAnf|2r5/2P2p2/4k3/1KR5/1p6/1P6/1P5p/8 w - -|c5c1 c8c7 c1c7 h2h1q|1490|noA
050bz|8/3k1p1p/3P2p1/8/2N2BP1/2P2PK1/r7/7b b - -|a2c2 c4b6 d7c6 d6d7|1490|n
135Rq|r6k/pp1n2p1/2p5/8/3P2q1/1Q2P2b/PP3P1K/6RR b - -|g4f3 g1g3 f3f2 h2h3|1491|s
1iFu6|8/3R1kpp/1Bp2pb1/8/5PP1/r1n5/2P4P/6K1 b - -|f7f8 b6c5 f8e8 d7e7 e8d8 c5a3|1491|g
15NLm|4r3/5p2/1k3n1r/1PNPp3/2K4p/8/8/4RR2 b - -|h4h3 f1f6 h6f6 c5d7 b6b7 d7f6|1491|gmpy
0egzc|8/8/3k2K1/1p2p3/1P6/6nP/B7/8 w - -|h3h4 e5e4 h4h5 g3h5 g6f5 e4e3|1492|u
0BhOT|r2q1rk1/p1p1bppp/8/1bp1PP2/3p4/2P2R2/P1P1N1PP/R1BQ2K1 w - -|c3d4 b5e2 d1e2 d8d4 e2e3 d4a1|1493|gk
0iR31|5rk1/ppp2r2/3p2p1/4q2p/2P1Pp2/P1N5/1P3RQP/5R1K w - -|g2g6 f7g7 g6h6 f8f6 h6f4 f6f4|1493|lqv
0mkKK|5k2/p4p2/3p1p1p/2p2P2/2P1K1P1/PP5P/8/8 b - -|a7a5 e4d5 f8e7 d5c6 a5a4 b3a4|1493|z
0BM2T|4rr1k/1p2q2n/p1p3Q1/8/PP6/3B3R/K1P5/8 b - -|f8f6 h3h7 e7h7 g6h7|1493|bg
0oq0F|8/8/4R1p1/5p1k/7r/5PK1/8/8 w - -|e6g6 f5f4 g3f2 h5g6|1494|rA
01riG|8/8/6kp/2R1PNp1/2P5/1P4K1/r7/4n3 w - -|e5e6 a2g2 g3h3 g5g4 h3h4 e1f3|1494|cy
0hgBW|6r1/5Qpk/p2qp1Rp/3pR3/3n3N/7P/P4PP1/6K1 b - -|d6e5 g6h6 h7h6 f7g6|1494|bhmp
1OUIb|1k4r1/pp2nR2/3qP2p/2Np2r1/3P4/8/PP2Q2P/2R4K w - -|e2b5 d6h2 h1h2 g5h5|1494|bmp
03JmU|r3k1nr/1bq2ppp/p2bp3/1B2R3/5B2/P1N5/1P3PPP/R2Q2K1 b kq -|a6b5 c3b5 d6e5 b5c7 e5c7 f4c7|1495|gt
1kpHN|rn3rk1/p2b2p1/2p1ppN1/1p5Q/1RpP1P2/q1P1P3/P5PP/5RK1 b - -|b8a6 g6e7|1495|a
1DHWA|8/1pr3kp/p7/2N2R2/P2p4/1P1P2P1/7P/4n1K1 w - -|g1f2 c7c5 f5c5 e1d3 f2e2 d3c5|1497|gkp
1eRYQ|8/1p6/4k2p/P3P1p1/4K2P/8/8/8 w - -|h4g5 h6g5 e4d4 g5g4 d4e4 g4g3|1497|uwz
03cWT|8/8/p7/8/4K3/1P6/k7/8 w - -|e4d4 a2b3 d4d3 a6a5 d3d2 b3b2|1498|uvz
14WKE|8/1Q2nk1p/6p1/1p6/4pp1P/Pq6/3R3P/3KB3 w - -|d1e2 b3f3|1498|a
15PRk|Q6r/1pp3kp/5p2/2b5/2Nq2b1/3n4/P2N2PP/R4R1K w - -|a8b7 d4g1 f1g1 d3f2|1499|bem
0KFK0|1rr3k1/3N1pb1/5qp1/p2p1n1p/3N2bP/1BP5/P2Q1PP1/KR2R3 b - -|f5d4 d7f6 g7f6 c3d4|1499|ry
0pbRw|8/5p2/pp4kp/2p3p1/4Q3/1q5P/6PK/8 b - -|g6h5 g2g4 h5h4 e4e1 b3g3 e1g3|1499|cC
0Svc3|2R2r1k/6p1/p6p/1p1r4/8/4QP2/P2q1P1P/2R3K1 b - -|f8c8 c1c8 d5d8 e3d2|1499|h
10bpD|1rn1k3/4p2p/1P1p1pp1/2nP4/4PP2/2B5/3N1KPP/1R6 w - -|d2c4 c5e4 f2f3 e4c3|1499|g
1ldjz|r7/p2k3p/n1pb1rp1/1p2Bp2/8/1BP2P2/PP1R1PKP/8 b - -|d7e7 e5f6 e7f6 d2d6 f6e7 d6c6|1499|py
185dw|6k1/5p1p/3b1Qp1/8/8/7q/r2B2RP/6RK w - -|d2h6 h3h2 g2h2 a2h2|1500|bmt
07KkQ|r1bqk2r/pppp1ppp/2n5/2b1p1B1/4n3/P2P2P1/1PP2P1P/RN1QKBNR w KQkq -|g5d8 c5f2 e1e2 c6d4|1500|bx
1ZGI8|2rq1rk1/pp2p2p/2n3p1/3p1p2/1P1P4/P1B1bPP1/3NQ1KP/2R2R2 b - -|e3d4 e2e6 g8g7 c3d4 c6d4 e6e5|1500|ry
0pAyb|r1b1k2r/pppp1ppp/1bn5/4p3/4P1nq/2NP1N1P/PPPB1PP1/R2QKB1R w KQkq -|f3h4 b6f2 e1e2 c6d4|1501|bgx
1NiQW|8/8/3P1k2/1p3P2/1P5p/5KpP/8/8 w - -|f3f4 g3g2 d6d7 f6e7 f5f6 e7d7|1501|nz
06AIL|4r1k1/1p3pp1/2p4p/1q1p4/p2Pp3/P1P5/BP1Q1RPP/6K1 w - -|d2e2 e4e3 e2b5 e3f2 g1f2 c6b5|1502|mnr
0HKDn|5k1r/1pQnp1b1/p1p5/5b2/3P4/2N5/PPP2PPr/R1B2RK1 w - -|f2f3 g7d4 c1e3 d4e3 f1f2 h2h1|1502|chy
0TuSg|2k4r/ppq2pp1/2p1pnp1/8/P1BPN3/5Q2/1PP2PPb/R4R1K w - -|e4f6 h2g1 f3h3 h8h3 g2h3 c7h2|1502|cjy
0Xu7G|r7/1p6/k2R4/1p4p1/8/1QP3PP/1P4PK/4qr2 b - -|a6a7 b3a3 a7b8 d6d8 b8c7 a3d6|1502|c
07Khq|r1b1rnk1/pp2q1pp/2pb1p2/4p3/4Q2N/2PB2B1/P1P2PPP/R3R1K1 b - -|e7e6 d3c4 e6c4 e4c4|1502|h
1E8N1|r1bqk2r/1pp2ppp/2p5/p1b3B1/4n3/2NP4/PPP2PPP/R2QKB1R w KQkq -|g5d8 c5f2 e1e2 c8g4|1503|bx
1mG6B|2r2rk1/5p2/p3p1p1/2bpP1Pp/1p5P/5Q2/qPB1RP2/3RK3 b - -|a6a5 c2b3 a2b3 f3b3|1503|l
1hMUP|Qn2r1k1/p4ppp/1b1p1q2/8/8/2N2N2/PP3nPP/R1B2RK1 w - -|f1f2 e8e1 f3e1 f6f2 g1h1 f2e1|1503|cdgh
0TsF3|8/1pp5/1p4k1/3Pp1p1/1PP1Pn2/P3K1R1/5R2/r7 w - -|c4c5 a1a3 e3d2 a3g3|1503|i
1Ptxh|r1b1kb1r/pppnpppp/5n2/qN3Q2/8/4B3/PPP3PP/2KR1BNR b kq -|c7c6 b5d6 e7d6 f5a5|1503|j
1XW8Q|3Q4/1p5k/6p1/2pP3n/2Pq4/1P3P1P/8/4R1K1 w - -|g1g2 d4d2 g2f1 h5g3 f1g1 d2e1|1503|go
1aGrV|2kr4/p5p1/1p2Q3/7p/P7/3r2P1/2q2PBP/1R4K1 b - -|c8b8 b1b6 a7b6 e6b6 b8c8 b6b7|1503|cm
1WCcj|5r1k/5rpp/8/4N3/pq1p2P1/3P1PP1/Q3P1K1/5R2 b - -|f7b7 e5g6 h7g6 f1h1|1503|bm
0qPL6|5rk1/pp3pp1/8/4q1N1/6b1/3rR3/PP3QP1/5K1R b - -|d3e3 h1h8 g8h8 f2h4 g4h5 h4h5 h8g8 h5h7|1503|cgmp
0t2m6|2r3k1/p1nR1p2/5Np1/4P2p/1P3P2/P7/2b3PP/6K1 b - -|g8g7 d7c7 c8c7 f6e8 g7f8 e8c7|1503|gmp
0Gp4O|8/1P5R/2K5/7p/6p1/6P1/6kP/1r6 b - -|g2h2 h7h5 h2g2 h5b5|1504|A
0wzNL|3r1k2/6p1/2pq1p2/pp2p1Pp/4n2P/P1Q2N2/1PP3P1/1K2R3 w - -|e1e4 d6d1 b1a2 d1d5 b2b3 d5e4|1504|g
111GV|4r3/1bpn3k/r5pp/P2p4/2p3QN/4q3/6PP/R4R1K b - -|e3g5 g4d7 e8e7 f1f7 e7f7 d7f7|1505|fgt
0KlmR|8/8/6p1/7p/7P/pK6/8/k7 b - -|a3a2 b3c2 g6g5 h4g5 h5h4 g5g6 h4h3 g6g7 h3h2 g7g8q h2h1q g8g7|1505|cnwz
13ZCr|r2qkbnr/1p3ppp/p2pb3/2p5/2B1P3/8/PPP2PPP/RNBQ1RK1 w kq -|c4b3 c5c4 b3a4 b7b5 a4b5 a6b5|1505|lv
1Ix81|3r1rk1/pp3ppp/2p1p3/8/3P4/1R2P1P1/qPQ1KP1P/7R b - -|d8d5 b3a3 a2a3 b2a3|1505|l
0aOi9|r1bq1r2/pp3ppk/2n1pb2/6N1/5P1P/2p5/PP4P1/R1BQK2R b KQ -|f6g5 h4g5 h7g8 d1h5|1505|j
0z3lT|6k1/1b3ppp/2p1r3/8/3Pp3/2r1P3/2B3PP/RR4K1 b - -|c3c2 a1a8 b7a8 b1b8 e6e8 b8e8|1506|cdgm
0eUnH|8/8/2p2k1p/p4p1P/2PP4/1P2K3/8/8 w - -|d4d5 c6d5 c4d5 f6e5 d5d6 e5d6 e3f4 d6e6|1506|vz
1QKsE|8/2p5/7p/p7/4k1PP/2P2p2/P4K2/8 w - -|a2a4 e4f4 g4g5 h6g5 h4g5 f4g5|1506|z
19lLg|2k5/Bpp2R2/2b3p1/8/4P1pq/2P3b1/PP2Q1B1/RN1r2K1 w - -|e2d1 h4h2 g1f1 c6b5 d1e2 b5e2|1506|y
0hHrZ|3r1rk1/5ppp/p7/1pppR1Q1/8/1P1P2P1/1qP2P1P/4R1K1 b - -|c5c4 g5d8 b2e5 d8f8 g8f8 e1e5|1507|y
1k7xG|8/5p2/1p4p1/p3k1Pp/P3P2P/1P3K2/8/8 b - -|e5d4 f3f4 d4c3 f4e5|1508|vwz
05PrB|8/4k3/2pb1p2/5P2/p1P1K3/2P5/P2B4/8 w - -|d2f4 d6f4 e4f4 e7d6 f4e4 d6c5 e4d3 a4a3|1508|wB
18n6p|8/8/Pn6/1PK4p/6p1/8/4k2P/8 b - -|b6a8 b5b6 g4g3 h2g3|1508|B
0tNOe|2r1q1k1/1b2b1pp/p3N1P1/Pp2p3/1P2p1Q1/2nB2P1/6P1/5RK1 b - -|e4d3 g6h7 g8h8 g4g7|1508|bjny
029M7|1k1r4/ppp2pb1/4b2p/5qp1/1P3p2/3r1N2/1P3QPP/R1B1R1K1 b - -|d3d1 f2a7 b8c8 a7a8 c8d7 e1d1|1509|s
0pN9l|r4b1r/3kp1p1/p4PQp/3pB3/7q/5P2/PPPKN3/R7 b - -|e7f6 g6f7 f8e7 f7d5 d7e8 d5a8|1509|sy
0K5pu|r7/1p2q1pk/p5p1/2n5/P1Q4P/4PN2/6P1/5RK1 b - -|c5e4 c4e4 e7e4 f3g5 h7h6 g5e4|1509|gmp
1JRPv|4Q3/pp3rqk/6r1/2B1b3/6P1/2P2P2/PP3K2/3R4 b - -|g6g4 d1h1 h7g6 e8e6 g7f6 e6g4|1509|gy
0msIQ|8/8/5kPP/5B2/1B3PK1/P7/1b6/3r4 w - -|h6h7 d1g1 g4f3 f6f5 h7h8q b2h8|1509|o
0k5In|1r4k1/2pp1pp1/7p/4qP2/8/PrbQ2P1/KP5P/1R1R4 w - -|b2c3 b3a3 a2a3 e5a5|1509|bmp
08Lcw|4b3/1pb3p1/p1p1p2p/2PpP1k1/PP1Pp3/4P3/4B1PP/4B1K1 b - -|e8h5 h2h4 g5g6 g2g4 h5g4 e2g4|1510|lB
00wUm|5rk1/pR1Q1ppp/4N3/3p1n2/8/7P/q1r2PP1/4R1K1 b - -|c2f2 d7f7 f8f7 b7b8 f7f8 b8f8|1510|cm
04yy4|8/p7/1pp5/8/PPP5/4Kp2/5Pk1/8 w - -|c4c5 b6c5 b4c5 a7a5 e3e4 g2f2|1511|uwz
0UcjL|5r2/p5kp/6p1/8/1PP2p1K/3Q1P1P/5r2/8 b - -|f8f5 d3d4 g7h6 d4f2|1511|gC
16V1p|8/5k2/p1KP1pp1/1p5p/1P6/5P2/7P/4n3 b - -|f7e8 c6c7 e1f3 d6d7|1511|nB
0lxWT|r1b3R1/4qB1k/p1p1Pr2/3p1p2/P2P2p1/1Pp5/2P4Q/2K5 b - -|f6h6 g8h8 h7h8 h2h6|1511|bop
0UPRg|8/1R4pp/p1R2p2/k1p2P2/8/P3b1r1/KP6/7r b - -|h1c1 b2b4 c5b4 a3b4 a5a4 c6a6|1511|c
0yibv|3rkr2/6R1/2p1P3/4p1pp/ppB1P3/1P4PN/P1P5/1K3n1R w - -|e6e7 d8d1 b1b2 a4a3|1511|b
1fywi|2k2r2/pp3R1p/2p3p1/2q5/6Q1/8/P5PP/7K b - -|c8b8 g4f4 b8a8 f7f8 c5f8 f4f8|1512|cd
1liSN|6k1/5pp1/4p3/1PQ5/2P5/r2rnP2/1K4PP/7R w - -|c5a3 e3c4 b2c2 d3a3|1512|g
0C0Ae|8/p7/1p3kP1/8/4K1p1/PP6/8/8 w - -|g6g7 f6g7 e4f4 g7f6|1512|vz
0ovL9|rr4R1/4kppQ/3p4/4q1P1/4p3/1p6/1P3PP1/1KR5 w - -|g8b8 a8a1 b1a1 e5a5 a1b1 a5a2|1512|cmp
0K1YS|8/6k1/1p1b2p1/1P2pp1p/P1K4P/6P1/4BP2/8 b - -|d6c5 a4a5 c5f2 a5a6|1513|B
1ZsMN|8/8/7P/1p6/r5P1/PK6/5P2/2k5 b - -|c1d2 h6h7 a4a8 g4g5 a8h8 g5g6|1513|nuA
1hgxZ|1k6/pp3p2/1b1q4/6p1/4P3/1PP2P1b/2K1Q3/3R4 b - -|d6a3 e2h2 b8a8 h2h3 a3a2 c2d3|1513|g
0FTT5|2bnr1k1/p1pp2p1/1p2p1Bp/4N3/8/P1P5/1P4PP/5RK1 b - -|e8f8 g6h7 g8h7 f1f8|1513|oy
12kvP|7R/3k4/1p3p1b/pNp1pP2/PnP4r/1P1p4/3P4/3K2R1 w - -|d1c1 h6d2 c1d2 h4h8|1513|j
0up6n|5rk1/5Np1/p3p2p/4P3/5Q2/6P1/pqr2PKP/3RR3 b - -|f8f7 d1d8 g8h7 f4f7 c2f2 f7f2 b2f2 g2f2|1513|o
0EGUR|2rq1rk1/pp3ppp/1bn1p3/8/4N3/2P5/PP2QPPP/R1B2RK1 b - -|d8h4 c1g5 h4e4 e2e4|1514|l
0yd8H|3r1rk1/ppp2qpp/8/8/4R3/2b5/PPP1QPPP/R1B3K1 w - -|b2c3 d8d1 e2d1 f7f2 g1h1 f2f1 d1f1 f8f1|1514|cdmo
0fqum|3r1k2/1pp2p2/1p1q3p/4p3/1PB1PpQ1/P1P2N1P/5P2/2K5 w - -|g4h5 d6d1 c1b2 d8d2 f3d2 d1h5|1514|y
1MHOX|8/pp3p1p/2p3pk/6q1/2PQ1n2/4N2P/PP3PP1/6K1 w - -|e3g4 g5g4 h3g4 f4e2 g1h1 e2d4|1514|gm
1lXYn|2brr1k1/5p1p/p1p1q1p1/2R1b1N1/PP1pN3/7P/5PP1/1Q1R2K1 b - -|e6d7 c5e5 e8e5 e4f6 g8g7 f6d7|1514|gm
19EzZ|3N4/6R1/2p5/1pr2p1k/8/3p4/5PK1/8 w - -|d8e6 d3d2 g7h7 h5g6 h7d7 c5d5|1514|n
0eKUI|8/8/1p1bk3/p5K1/P2p1p2/1P1N1P2/8/8 w - -|d3f4 d6f4 g5f4 e6d5|1515|vw
1WMKY|3r1rk1/pp3pp1/5q2/7p/3nPBQ1/2N5/PP3P1P/R3K2R w KQ -|g4g5 d4f3 e1e2 f3g5|1515|g
0r3Pt|1r5k/2q3pp/8/2PQ4/5P2/pr2PP2/KP4RP/2R5 w - -|b2a3 b3a3 a2a3 c7a5|1516|bmp
16Gn4|1R6/2p5/3p4/2k5/1p5P/pPq5/P1P3Q1/1Kn5 w - -|b1c1 c3e1|1516|a
1MJKB|rn2Nk2/1p3p2/1b6/1p4B1/1P2QPb1/q1PK4/7P/7R b - -|b8c6 g5h6 f8g8 e8f6 g8h8 e4h7|1516|cg
04Q6b|r7/5k1R/2p2P2/3p4/pp6/qP1Br3/P1P1N1R1/1K6 b - -|f7f6 g2g6 f6e5 h7h5|1516|b
0ecsr|r2q1rk1/pp2ppbp/3p2p1/3N3n/2Q1P3/7P/PP3PPB/3RR1K1 b - -|a8c8 c4c8 d8c8 d5e7 g8h8 e7c8|1516|gmp
1QBsZ|8/8/8/ppk2B1p/2p2P2/P1K1p1P1/1PP4P/8 w - -|f5g6 b5b4 a3b4 a5b4|1517|bB
1ZugF|rn2r3/pp2p1kp/1q4p1/3P1bB1/4N3/2Q5/PP4PP/R6K b - -|g7g8 g5h6 b6f6 e4f6|1517|uy
1SAwD|2r4r/pp1kb1pp/1q1p1nn1/6B1/8/2N5/PPP1QPPP/3R1RK1 b - -|d7c7 g5f6 e7f6 c3d5 c7b8 d5b6|1517|g
0AnXJ|r5rk/pp3pp1/2q2P2/4p1QN/2Pn3P/3P4/P7/3K1R2 b - -|d4f3 f6g7 h8h7 h5f6 c6f6 g5f6|1517|gn
1CMBk|q5r1/2R1np1k/4pn1p/pN6/3Pb3/P3PN2/1P2QPPP/5RK1 w - -|c7e7 e4f3 e7f7 h7h8 e2f3 a8f3|1517|h
15hJd|rn1qr1k1/pbp2pp1/1p1p1n1p/4pP2/2P1P3/2P3P1/PP2N1BP/R1BQ1RK1 b - -|b7e4 g2e4 f6e4 d1d5 e4f6 d5a8|1518|gl
1kuCK|8/8/2K5/3p2k1/p2P4/1p6/8/4B3 w - -|e1c3 a4a3 c3b4 b3b2 b4a3 b2b1q|1518|nB
0iNN3|2r3k1/p1r2p2/1p4p1/3B2b1/4P1R1/P7/1P6/1K1R4 b - -|g5f6 g4g6 f6g7 d1g1 g8f8 g6g7|1518|hu
0nXKW|8/8/8/2k3p1/1p2R1P1/1P1r1K2/8/8 w - -|e4e3 c5d4 e3d3 d4d3|1518|A
0C1wG|8/6pk/5pnp/1P6/4P3/B2B1P1P/2P2KP1/1r6 w - -|c2c4 b1b3 d3e2 b3a3|1518|g
0i6G6|6k1/p1Q2p1p/4p1pP/2p1P3/2Pp1P1K/3P3P/3B1q2/8 w - -|h4g5 f2g3 g5f6 g3h4|1518|b
0EIBd|r1bqrbk1/pp3ppp/2p2pn1/5N1P/3P2Q1/3B4/PPP2PP1/R1B2RK1 b - -|g6h8 f5h6|1519|aeh
0U4gN|3r1rk1/3bRp2/p2p1pp1/1p1P4/8/3B3P/P1P2KP1/4R3 b - -|f8e8 e7d7 d8d7 e1e8|1519|jko
15s5m|8/1p6/1K1k4/PR6/2r5/8/8/8 b - -|c4c7 b5d5 d6d5 b6c7 d5c4 c7b7|1519|oA
0ah9N|1k6/2p5/1nQ4p/p2r4/P7/1P1BP3/2PK2q1/R4R2 w - -|d2c3 d5d3 c3d3 g2c6|1519|j
0xLHu|5r1r/1p1bkq1p/p1np1N2/3pp3/8/3P4/PPP3PP/R1BQ1RK1 w - -|f6d5 f7d5 c1g5 e7e8 d1h5 f8f7|1520|f
0avWw|5rk1/4qb1p/6p1/pQ3pN1/3b3P/1P2pP2/1P4P1/2R1R1K1 w - -|g5f7 e3e2 g1h2 e7h4|1520|bjn
0gmkO|r1b2r1k/pp3pp1/4p2p/4q3/2pnB1Q1/3P3R/PPP2PPP/R1B3K1 w - -|c1f4 e5f4 g4f4 d4e2 g1f1 e2f4|1520|gmp
01jE5|8/7p/6p1/6Q1/8/2pK1PP1/1r5P/1k6 w - -|g5c5 c3c2 c5c2 b2c2|1521|nC
0UTxd|b7/1B6/P7/6k1/4p3/5pp1/8/6K1 b - -|g5f4 b7a8 e4e3 a8f3 f4f3 a6a7 e3e2 a7a8q|1521|fnB
1ZseL|r4rnk/1p5p/p1p1bq2/2Pp1Pb1/PP4pN/3P2Bn/2Q1P1BP/1R1N1R1K w - -|f5e6 f6f1 g2f1 f8f1 h1g2 f1g1|1521|cy
16LOL|5rk1/p5pp/2pN2b1/2PpR3/1r3p2/1P3QPq/P4P1P/4R1K1 b - -|f4g3 f3f8 g8f8 e5e8 g6e8 e1e8|1521|cmpy
1SZSt|2kr1b1r/ppp1pppp/5n2/q4n2/3P4/2NBBP2/PPPQ1P1P/2KR3R b - -|f5d4 e3d4 d8d4 d3f5 a5f5 d2d4|1522|j
1gw8v|3r4/1ppr4/3bkp1p/PN2p1p1/1P2P1P1/2PR1P2/7P/2KR4 w - -|b5a3 d6b4 d3d7 b4a3 c1c2 d8d7|1522|y
07faR|r2qkb1Q/pp1npp1p/1np3pB/3P4/2b1N3/8/PP3PPP/R3R1K1 b q -|b6d5 e4d6|1524|aeh
1B96Z|2r1kr2/4bRpp/3pP3/p1q5/1p6/3P1QP1/PP5P/4RK2 b - -|d6d5 f7f8 e7f8 f3f7 e8d8 f7d7|1524|cqy
1joDz|3r1rk1/4ppb1/2p3pR/p1N1P3/Pq1P1Q2/1p4P1/1P3PK1/7R b - -|d8d4 h6h8 g7h8 f4h6 d4h4 h1h4|1524|mq
0VLNl|4r1k1/ppp4p/2b2pp1/6q1/8/1PQ2P2/PB4PP/R5K1 w - -|c3f6 g5e3 g1h1 e3e1 a1e1 e8e1|1524|cdm
14ofE|4r2k/6p1/1Q5p/p7/P1P1r3/8/1P1p1PPP/3R1K2 w - -|b6a5 e4e1 d1e1 e8e1|1524|bC
0AQXX|8/7p/6k1/8/P4p2/5P1P/2KQq3/8 b - -|e2f3 d2d3 f3d3 c2d3|1525|C
1fCpW|8/8/3p3k/1P2pP2/2p1P3/n2B2P1/5K2/8 b - -|c4d3 b5b6 d3d2 f2e2|1525|B
15xNM|6k1/p1p2pp1/2p3rp/8/3PbB1P/1PP5/P4P1P/R5K1 w - -|g1f1 e4d3 f1e1 g6g1 e1d2 g1a1|1525|i
19o0E|4r3/8/2P5/6k1/PP1K4/6p1/8/3R4 w - -|b4b5 e8d8 d4e4 d8d1 c6c7 d1c1 b5b6 g3g2|1525|inA
1Iv2J|2r1r1k1/1pp2ppp/1b1p4/pN1Pn3/7q/PP2P3/2Q1BPPP/2R2RK1 w - -|b5d6 c7d6 c2c8 e8c8 c1c8 b6d8|1525|f
0wsSh|2R5/p7/1p1k3P/4pp2/4b3/3pK3/Pn1B1P2/8 w - -|f2f3 b2d1|1525|a
1J5Pl|r2q2k1/1pp1npp1/3prn1p/p1b1p3/P3P3/2PP2QP/1P3PPN/RNB2RK1 w - -|c1h6 f6h5 g3g5 e6h6|1525|j
0BNak|r1b1k1nr/bpp2ppp/3p1q2/p2Pn3/2P5/P1N2N1P/1P3PP1/R1BQKB1R w KQkq -|f3e5 f6f2|1526|ax
0Xwih|r3r1k1/p1n2p1p/3q1pp1/2pP4/2B2bP1/2N5/PP5Q/2K2R1R w - -|h2f4 e8e1 c1c2 d6f4 f1f4 e1h1|1526|r
1YOk6|6k1/p6p/1p4p1/8/4B3/1P2K1Pb/P1R4P/4r3 w - -|e3d4 e1e4 d4e4 h3f5 e4d5 f5c2|1526|imp
0b1vm|3r4/pp1rn1k1/4R2R/3q2p1/5p2/8/PPQ3PK/8 b - -|d5f5 e6e7 d7e7 c2f5 g7h6 f5f6 h6h5 f6e7|1526|gy
02ljf|2kr2n1/pppnqp2/3p2p1/4P2r/3BNP1p/3P1Q1P/P1P3B1/R5K1 b - -|d6e5 e4d6 c7d6 f3b7|1526|bjm
0VIO7|4r1k1/1p6/2pBp2p/2P2qp1/1P3n1b/2Q5/6RK/3R1N2 w - -|f1g3 f5h3 h2g1 h3g2|1526|b
0siZU|4r1k1/p1p3pp/5p2/q2p4/2bP4/2R2N1P/5PP1/2Q3K1 b - -|e8e2 c3c4 d5c4 c1c4 g8f8 c4e2|1526|g
0nU4K|2r4k/p2r2pp/3N4/4p2P/P5q1/1P5b/3R2P1/R2Q2K1 b - -|d7d6 d1g4 h3g4 d2d6|1527|r
0y4s4|2r1r1k1/ppb2pp1/2p3bp/2Pp4/1B1Pn3/P3PBPq/3N1P1P/2RQ1RK1 b - -|a7a5 f3g4 h3g4 d1g4|1527|gl
0u23O|8/6k1/4R3/7p/1p6/5PPP/r3pK2/8 w - -|e6e2 b4b3 e2a2 b3a2|1527|nA
0LeVn|8/8/4K2p/7P/5pP1/5Nk1/8/8 b - -|g3f3 g4g5 h6g5 h5h6 f3g2 h6h7 f4f3 h7h8q|1527|nz
1l5aQ|1rbq1b2/p3kppr/1p2pn2/1N1p4/2pP1B2/2P2P2/PPQ3PP/2K1R2R b - -|c8d7 f4d6 e7e8 b5c7 d8c7 d6c7|1527|g
1XVHm|4r1k1/2p2p2/1pn1r2p/p2Qp1pq/P5N1/2PP1PR1/1P3P1P/6RK b - -|c6e7 d5e6 f7e6 g4f6 g8f7 f6h5|1527|gm
0xGdm|n7/P6p/2K5/5k1p/P7/6P1/7P/8 b - -|h5h4 c6b7 h4g3 h2g3|1528|B
0rmmY|3r4/1k6/pp4p1/2P5/3bp3/4B2P/P4PP1/1R4K1 b - -|d4e3 b1b6 b7a7 f2e3|1529|r
0j177|2r5/1p2prk1/pq1p2p1/2b3Rp/2P1Q3/1P3P2/P3R1PP/7K b - -|g7f8 e4g6 e7e5 g6g8 f8e7 g8c8|1529|i
0tBgn|r1bq1rk1/pp1p2p1/2n1p1P1/8/8/2P5/P1P2PP1/R1BQK2R b KQ -|d8f6 h1h8 g8h8 d1h5 h8g8 h5h7|1529|cmpy
1jGKv|8/pp4Qp/2pk3P/3p4/8/PK6/1P3r2/3n4 w - -|g7h7 f2b2 b3a4 d1c3 a4a5 b2b5|1529|c
1l4h6|8/8/6p1/2p1Q1k1/4p2N/2P5/6PK/1q6 b - -|g5h4 g2g3 h4g4 e5f4 g4h5 f4h4|1530|cC
0CF33|2r2rk1/1p1bqppp/2p1p3/1p1pN1n1/3P3Q/3BPP2/PPP3PP/R4RK1 b - -|g5f3 e5f3 e7h4 f3h4|1530|f
0eVe0|r1b2r2/8/p1P1N1kb/1p1qp3/7P/8/PPP5/R3K1QR b KQ -|g6h5 e6g7 h6g7 g1g5|1530|bm
0q7jM|6k1/1p4p1/2p4p/3pPQ2/P2P2K1/1P4P1/4q2P/8 w - -|f5f3 h6h5 g4h5 e2f3|1531|opC
0mQOV|r4B1k/pp1qp2P/2ppn3/4bp2/7P/2N5/PP3PQN/5KR1 b - -|a8f8 g2g8 f8g8 h7g8q|1531|bny
0N3LV|2rq2k1/p3r1pp/1p3p2/3p4/2PQn3/5N2/P1P2PPP/3R1RK1 b - -|c8c4 d4c4 d5c4 d1d8|1532|j
1K0uh|4r1k1/2Q2p2/3P2p1/p3p3/6qp/1P4P1/PR3PKP/3R4 w - -|d6d7 h4h3 g2f1 g4d1|1533|b
12rZg|5r2/pp4kR/2p5/8/4P1b1/2q1B1K1/P5P1/7R b - -|g7f6 h1h6 f6e5 h7e7 g4e6 h6e6|1533|cy
05kuI|4q3/6pk/8/1p1Qp2p/p4pbP/2P1B1P1/PP4P1/6K1 w - -|d5d3 e5e4 d3d2 f4e3|1533|v
1I03A|2k2r2/1pq3p1/p1br2p1/4Q3/2PNp1P1/1P2P2P/PK6/3R3R w - -|d4e6 d6d2 d1d2 c7e5|1533|j
1LyDF|r1b1k2r/ppp2pb1/2n2n1p/4N1p1/1qB1P3/2N3B1/PPP2PPP/R2QK2R w KQkq -|e1g1 c6e5 g3e5 b4c4|1534|k
1BDzj|3R1k2/p1q2pp1/5nQp/2p5/2B1n2P/2P5/P4rP1/6K1 b - -|f6e8 d8e8 f8e8 g6e4|1534|p
06Ss1|1k2r3/1p5p/n2pN3/3P4/1P6/P4RP1/6KP/2b5 b - -|a6c7 e6c7 b8c7 f3c3 c7d8 c3c1|1534|gp
13KgA|r2b4/6R1/2p2p2/p1P2k2/NnBr4/1P4P1/1R3KP1/8 w - -|a4c3 d4c4 b3c4 b4d3 f2e3 d3b2|1534|gm
0Vjlk|3r1r1k/2R5/4Q1pp/pp6/3q1n2/P7/BP3PP1/5RK1 w - -|e6e3 d4e3 f2e3 f4e2 g1h2 f8f1|1534|jo
1eN3N|8/8/2k5/1p6/1Pr4R/8/6K1/8 w - -|h4c4 b5c4 g2f2 c6b5 f2e3 b5b4 e3d2 b4b3|1534|v
063io|2br2k1/ppq1rppp/3p4/2pP4/2P5/1P1P2PP/P3RQBK/5R2 b - -|d8e8 f2f7 e7f7 e2e8 f7f8 f1f8|1534|cmoy
0cpya|r4Nk1/1pqnppb1/p2pb1p1/8/2PP1n2/3BN2P/PP3PP1/2RQ1RK1 b - -|f4d3 f8e6 f7e6 d1d3|1535|r
1Jcx7|1rr3k1/Q2R1ppp/n7/2p5/2b2q2/1P6/P1P2PPP/1K5R b - -|c8c7 a7b8 a6b8 d7d8|1535|bdm
1dHnF|8/3Q2k1/p5p1/1p6/2p2PP1/P7/1q6/6K1 b - -|g7h6 g4g5 h6h5 d7h3|1535|bC
1VKbF|r1bq1r2/ppp2pk1/3b3p/5p2/3Q4/1P3N2/P1P2PPP/R1B3K1 b - -|d8f6 c1h6 g7g6 f3h4|1535|h
1hVBy|1r4k1/QP3pp1/2pq4/3p3p/8/4P3/R5K1/8 b - -|h5h4 a7b8 d6b8 a2a8|1536|hmq
1FSBM|8/p2R4/5p1k/5KPP/5P2/1r6/8/8 b - -|f6g5 f4g5 h6h5 d7h7|1536|bA
1fhC6|6R1/1pr1p1kp/p5p1/4q3/6n1/1B6/PPPQ2PP/7K b - -|g7f6 g8f8 f6g7 f8f7 g7h8 d2d8|1536|c
1XPYS|7r/p3ppk1/4b3/3p4/5P1q/3BQ3/2P3r1/1R3RK1 w - -|g1g2 h4h2 g2f3 h8h3|1536|b
0aUFx|6k1/p5p1/5n2/6R1/2p4P/2P2Q2/P7/4q2K w - -|h1h2 e1h4 f3h3 h4g5|1536|g
08QJS|r6k/pp4bp/3qp2p/3p4/b2n4/3BQP2/PP3P1P/2R3RK b - -|a8f8 g1g7 h8g7 e3d4|1537|kpy
0h0Zy|4r1k1/1Qp2pp1/5p1p/P2P4/8/5B2/3q2PP/1R4K1 w - -|b7b4 e8e1 b1e1 d2b4 e1e8 g8h7|1537|o
1SqJa|4rrk1/ppp2p1p/3p4/3N4/2BPP1nq/2P2Q2/PP4P1/3R2K1 b - -|c7c6 f3g4 h4g4 d5f6 g8g7 f6g4|1537|gmp
1dKIH|r2qk2r/1b1nppbp/3p2p1/1BpP4/4n3/2N1P3/PP3PPP/R1BQK2R w KQkq -|c3e4 d8a5 e4c3 g7c3 b2c3 a5b5|1537|g
0Yh7D|1r3k2/Qp6/3bbrq1/8/1P2pp1P/P5P1/4PPB1/3R1RK1 b - -|d6e5 a7c5 f8g7 c5e5|1537|g
0NYfv|r1bq1Bk1/ppp2ppp/8/8/2B5/5Q2/P1P2PPP/b3R1K1 b - -|d8f8 f3f7 f8f7 e1e8|1537|bhmy
1Jy67|5rk1/B3Rp1p/n3pq2/1p4p1/1P2b3/2r3P1/1Q3PBP/R5K1 w - -|g2e4 c3g3 h2g3 f6b2|1538|j
0ad9t|r7/8/1p4p1/pPb2k1p/4RP1B/5P2/6KP/8 b - -|a5a4 e4e5 f5f4 h4g3|1539|b
1aupP|2r3k1/1p3b1p/p5p1/5p2/8/1BB4P/P4PP1/4R1K1 b - -|c8c3 e1e8 g8g7 e8e7 c3b3 a2b3|1539|h
16lEo|6k1/ppq1p2p/1n4p1/5pN1/1P2B3/7P/1B3PP1/3R2K1 b - -|f5e4 g5e6 c7c8 d1d8 c8d8 e6d8|1539|g
0lWbs|r1bq1k1r/pp2bBpp/2pp1n2/n3p3/Q3P3/2PP1N2/PP3PPP/RNB1K2R w KQ -|f7b3 b7b5 a4b4 d6d5 b4a5 d8a5|1540|l
1cHLT|5r2/6pp/p1b1k3/2P3P1/8/1P1RB3/P4K2/8 w - -|f2e2 c6b5 a2a4 b5d3|1540|h
0ns1J|4r1k1/pp4pp/b1pN1n2/2b3B1/3q4/1QN5/P4PPP/R5K1 b - -|g8h8 d6f7 h8g8 f7h6 g8h8 b3g8 f6g8 h6f7|1541|cejmy
0K7XB|8/5p2/3Np1k1/3pP3/2bP4/8/pK6/8 w - -|d6c4 d5c4 b2a2 g6f5 a2b2 f5e4 b2c3 e4d5|1541|w
0lu4o|r1b1k1nr/ppppq1pp/5p2/2b1n3/2Bp3B/5N2/PPP2PPP/RN1Q1RK1 b kq -|g7g5 f3e5 f6e5 d1h5 e8d8 h4g5|1541|hq
0P75f|5k2/3Q1p2/4n2p/1p4p1/8/6BP/1qr2PP1/4R1K1 b - -|b2d4 g3d6 f8g7 d6e5 d4e5 e1e5|1541|g
1dDlv|2b5/p1k3p1/2p2p1p/N3q3/PQ6/4b1P1/1P2P1BP/K7 b - -|e5d6 b4d6 c7d6 a5c4 d6c5 c4e3|1541|gp
0NwPP|8/1p5p/p7/2k1p3/P1P4P/1K2P3/8/8 b - -|b7b5 c4b5 a6b5 a4a5|1541|vz
0JvOv|1kr5/1p3R2/pQ2p3/6p1/2P1q2p/7P/P4PP1/6K1 b - -|c8c4 f7f8 c4c8 b6d6 b8a7 f8c8|1541|o
01Z1w|r7/2p2pk1/q4np1/3PQ3/4P3/5PPp/2R2NKP/8 w - -|g2h3 a6f1 h3h4 a8h8 h4g5 h8h5 g5f4 h5e5|1542|i
1aZIE|3r1r1k/R4p1p/p5p1/2qBb3/4Pp2/5P2/P2Q2PP/5R1K w - -|a7a6 c5b5 f1d1 b5a6|1542|g
0xuoR|7k/6b1/2p4p/p1N3p1/3pp1P1/1P5P/P3p1K1/6B1 w - -|g2f2 d4d3 c5e4 g7d4 f2e1 d4g1|1543|ioqy
0kRWH|r3k1nr/pp1b1ppp/2q1p3/4P3/1Q6/5N2/4BPPP/3RK2R b Kkq -|g8h6 d1d7 e8d7 e2b5|1543|hm
0jRoT|7k/2R3p1/5n1p/1PQ5/8/6PP/1P1q1P1K/r7 b - -|d2e1 c5f8 f6g8 f8g7|1543|b
0zdNp|rn2kbnr/pQp2qpp/8/5b2/8/2N1p3/PP1P1PPP/R1B1K1NR w KQkq -|b7a8 e3f2 e1f2 f5e4|1544|jnx
0r1oP|3r2k1/2QP1p2/1p3qp1/4p2p/1P1bPp2/5B1P/5PP1/2R3K1 b - -|f6e7 c7d8 e7d8 c1c8|1544|hmq
1RGJw|r3qr1k/ppp1N1pp/3n1p2/8/1P6/3Q3R/P1P3PP/5R1K b - -|f6f5 h3h7 h8h7 d3h3 e8h5 h3h5|1544|cmpy
0ZAjw|r4rk1/1p3pp1/p1n4p/2p4n/3pq1P1/P6P/BPPQNP1N/R4R1K w - -|f2f3 e4e2 d2e2 h5g3 h1g2 g3e2|1544|gmpy
0Tqz9|r5k1/5p2/b5pp/2pQb3/1p2pN2/q1P1P3/5PPP/3NR1K1 b - -|e5f4 d5a8 g8g7 e3f4|1546|fr
1fnEs|r4rk1/5ppp/Npn1p1n1/3p4/1q1P4/3Q1N1P/PPP2PP1/R4RK1 b - -|b4b2 f1b1 b2a1 b1a1|1546|l
1XnGC|r4r2/p2k1Nb1/1p6/2q1p1B1/3n4/3P4/PP3QPP/R4RK1 w - -|a1c1 d4e2 g1h1 c5f2 f1f2 e2c1|1546|hjo
0NAOJ|8/8/2p3p1/3p1p2/2k5/1q5P/2p3P1/2Q2NK1 b - -|b3b1 f1d2 c4d3 d2b1|1546|g
0hMOM|4r1k1/5pp1/1p5p/pP1pr3/P1pN4/2P2K2/2n1R3/4R3 w - -|e2e5 c2e1 e5e1 e8e1|1547|t
1DCNb|5rk1/pR3Rpp/8/8/4p1Q1/3nq2P/6PK/8 b - -|f8f7 b7b8 f7f8 g4e6 g8h8 b8f8|1547|cdo
1PMdI|2r3kb/7p/3pN1p1/p2P2P1/1p6/3R2B1/Pr2K3/4R3 w - -|d3d2 b2d2 e2d2 h8c3 d2d1 c3e1|1547|ipy
086g1|1qrk2r1/pb1n1p2/1p1PB1pp/2p5/2P2P1P/1P3NP1/PB2Q2K/3R4 b - -|f7e6 e2e6 g8e8 b2f6 d7f6 e6f6|1547|y
0qE8q|8/p2q1pkp/2p3p1/1p2QbP1/1B6/3r3P/PP3P2/K3R3 b - -|f7f6 e5f6 g7g8 f6f8|1547|b
0t9Ni|3rr1k1/1p3p2/p1pp2p1/3N3n/4PP1q/2Q4R/PPP5/2K1R3 b - -|h4g4 h3h5 g4h5 d5f6 g8f8 f6h5|1547|gmp
0iCzp|5rk1/p5r1/3R3Q/1p5p/8/2P5/PP3qPP/4R2K w - -|e1g1 f2g2 g1g2 f8f1 g2g1 f1g1|1548|cmq
1IhBG|3k1b1r/ppp2p1p/6p1/3P1q2/Qn4b1/5N2/PP1N1PB1/2KR3R w - -|a2a3 b4a2|1548|a
0ZsPp|8/R7/3k4/3p3p/2p5/7r/1KR5/8 w - -|c2d2 c4c3 b2c2 c3d2|1548|gnA
0c9Xd|8/8/8/4pk1p/p3Bp2/3N1K2/P1r3PP/8 b - -|f5e6 d3f4 e5f4 e4c2|1549|j
1LFsl|4k3/p4r1p/1p2pqp1/3p4/8/2N2n2/PPP1QPKP/R4R2 w - -|c3d5 f6g5 g2h1 g5d5|1549|g
09c6n|6k1/1p2bqpp/p7/6B1/P3p1n1/1PQP4/2P1N1PP/6K1 w - -|g5e7 f7f2 g1h1 f2f1 e2g1 g4f2|1550|ceg
1lBrH|6k1/p4p2/2pbn1p1/B1p1q3/2P4p/1P3Q1P/P2R2P1/6K1 w - -|a5c3 e5e1 f3f1 d6h2 g1h1 e1f1|1550|oq
1LIpu|r5k1/2pqbppp/2n2n2/1B1pp3/1P2P1b1/2PPBN2/3N1PPP/3Q1RK1 w - -|f3e5 c6e5 b5d7 g4d1|1550|f
0rJVV|6k1/p4p1p/4bQpP/3p1p2/1p3P2/8/2r3PK/8 b - -|g8f8 f6d8|1550|a
0Rlyx|5rk1/p1q1ppb1/N4n1p/2Pp4/3P4/2NBPbPp/P1Q2P2/1R3RK1 w - -|a6c7 f6g4 d3h7 g8h8 f1c1 h3h2 g1f1 h2h1q|1550|cno
0a1sH|Q7/p3rkpp/1p3q2/8/3p4/6R1/PP3P1P/6K1 b - -|g7g6 g3f3 f6f3 a8f3|1550|h
0Ac46|2kr3r/p1p2ppp/1p2p3/nPP5/Q2P1bq1/P3B3/3N1PPP/R4RK1 w - -|d4d5 f4h2 g1h2 g4a4|1550|j
1VUxm|8/7p/1pk4P/2p2p2/P1Kp2p1/3P2P1/2P2P2/8 w - -|c2c3 d4c3 c4c3 c6d5|1551|vwz
07Kpo|6k1/4pr2/6Q1/3rP3/1p1p1p2/1P3P1P/P6K/8 b - -|f7g7 g6e6 g7f7 e6d5|1551|gC
0mtSZ|3k2rr/1p5q/pNp5/3RP3/4p3/P3PpP1/5QbB/2R3K1 b - -|c6d5 c1c8 d8e7 c8c7 e7e6 c7h7|1551|iy
0szr7|8/pp6/4Pk2/3p1P1p/4n3/1P3N1P/3r4/4R1K1 b - -|d2f2 e1e4 f2f3 e6e7 d5e4 e7e8q|1551|n
0GWFe|2r3k1/p4p1p/3q2p1/3p1P2/7Q/2P5/P4P1P/4R1K1 b - -|c8c4 e1e8 g8g7 f5f6 d6f6 e8g8 g7g8 h4f6|1551|o
1TWXA|8/2p5/2p3p1/Pk1p3p/1P1PpP1P/1K2P3/8/8 b - -|b5a6 b3a4 a6b7 b4b5 c6c5 d4c5|1552|wz
1UK2p|8/p1p5/2K1n1P1/2N2k2/4p3/P7/1P6/8 w - -|c5e6 f5e6 c6c5 e4e3 c5d4 e3e2|1552|n
1ijk9|r5r1/4qk1p/3pNb2/p2P1p2/1pP1pP2/5Q1P/4P1B1/1R4K1 b - -|f6h4 f3h5 g8g6 h5h7 f7f6 h7h4|1553|sy
1fQH6|8/8/8/6pp/8/4k2K/6PP/8 w - -|g2g3 e3f3 g3g4 h5g4|1553|bwz
1X4N9|4r3/1b4rk/4p1pp/p1p1q3/2P1N3/3NQ2P/PP4P1/4R1K1 b - -|e5d4 e3d4 c5d4 e4f6 h7h8 f6e8|1553|g
09Gi4|3r4/5kpp/5p2/1p6/2b1N3/P3K3/1P3PPP/2R5 w - -|e4d2 d8d3 e3e2 d3c3 d2c4 c3c1|1553|jy
1TXTU|R4b1r/2pk1Qpp/R7/1pqr4/8/8/2P2PPP/6K1 b - -|f8e7 f7e6|1554|a
0tyXR|r1r3k1/5p1p/3R3P/6P1/1p2PQ2/1P6/PB4q1/1K2R3 w - -|e1f1 g2c2 b1a1 a8a2 a1a2 c8a8 d6a6 a8a6|1554|cmp
1Rkrv|r2q1r1k/bpp3p1/p2p2np/8/PnP1p3/1N1b1NPP/1B1Q1PB1/R3R1K1 b - -|e4f3 d2h6 h8g8 h6g7|1555|bhy
01243|r7/pp1Qp1B1/8/3kb3/4q3/8/PP3PP1/5K2 b - -|e5d6 d7b7 d5e6 b7e4|1556|gio
0MsC9|r3r1k1/ppbq2pp/2p2p2/3p1NP1/3P1nQP/2P5/PP1N1P2/R3R1K1 b - -|f6g5 f5h6 g7h6 g4d7|1556|j
1FpKI|r3r1k1/1b3pqp/pp1p2p1/5PB1/P2b2Q1/3B4/6PP/1R3R1K b - -|a8c8 f5f6 g7f8 g4d4|1557|s
0M90o|r2qkb1r/ppp2ppp/3p1n2/4N1B1/4P1b1/1BN5/PPP2PPP/R2QK2R b KQkq -|g4d1 b3f7 e8e7 c3d5|1557|bhx
1KUZC|6k1/4Bp1p/6p1/4P3/2n1PP2/pb4PP/8/5BK1 w - -|f1c4 a3a2 c4b3 a2a1q|1557|nB
1MjRc|3r4/3P2k1/p1pRp1p1/4NnPp/4KP2/8/PP4P1/8 w - -|e5c6 f5d6 e4e5 d8d7|1557|f
1HXGs|5r1k/4Np2/1Q6/7R/P4B2/1b4P1/2q2PK1/b2q4 b - -|c2h7 h5h7 h8h7 b6h6|1557|bp
0ecnA|8/8/8/4P3/3P4/kp2Pr2/8/1KR5 w - -|c1c3 f3f1 c3c1 f1c1 b1c1 a3a2|1557|vyA
1QC52|r1b2rk1/pp3ppp/5P2/2pQ4/8/4P3/Pq4PP/R4RK1 b - -|c8e6 d5g5 b2f6 f1f6|1557|h
0DTS7|r6N/ppp2Q1p/3k4/3Bp3/3nn1bq/8/PPPP2PP/RNB3KR w - -|d5e4 h4e1 f7f1 d4e2|1557|bg
0VxfV|8/p3Q3/8/3k2P1/4p3/8/PPqp1P2/K6R w - -|h1b1 c2b1 a1b1 d2d1q|1557|bnp
06VOw|r1b1kb1r/2p2ppp/5n2/p5N1/2Q5/8/PPP2PqP/RNB1KR2 b Qkq -|c8a6 c4f7 e8d8 g5e6 d8c8 f7c7|1558|cx
0X9ly|8/p7/1p3kp1/7p/5P1P/1P2pP2/P3K3/8 w - -|e2e3 f6f5 a2a4 a7a5 e3e2 f5f4|1558|uwz
1WGba|2r1kb1R/3n1p2/2qQbp1B/p3p3/1p2P3/1N3P2/PPP5/1K6 w - -|h6f8 c6c2 b1a1 c2c1 b3c1 c8c1|1558|cm
0jmgR|r2qkb1r/2pb1ppp/p1np1n2/1p2p1N1/4P3/PB5P/1PPP1PP1/RNBQK2R b KQkq -|h7h6 g5f7 d8e7 f7h8|1559|gx
0fR0o|8/p6R/2nk1p1B/5P1p/8/8/r1p3PP/2K5 b - -|c6b4 h6f8 d6e5 f8b4 a2a1 c1c2|1559|i
0Dr5X|5k2/5qr1/p4p1Q/1ppp3p/8/5R2/PPP2PP1/6K1 b - -|f7g6 f3f6 g6f6 h6f6|1560|gt
0bLPP|rn1qk2r/pp2bppp/2p1pn2/4N3/3P1B2/8/PPP1N1PP/R2Q1RK1 b kq -|f6d5 e5f7 e8f7 f4c7|1560|jmx
0CCEb|r1r5/pp1k1ppp/2b1p3/1N1pq3/1Q6/3B4/PP3PPP/2R4K b - -|c6b5 d3b5 c8c6 b5c6 b7c6 b4b7 e5c7 b7a8|1560|gq
0YRPJ|r1b4r/ppq1npkB/2n1N1p1/3pP3/3P3Q/P1P5/5PPP/R1B2RK1 b - -|c8e6 h4h6|1560|a
0Av3a|r1b2r1k/pp2Npb1/2p2Rpp/6N1/2n5/6P1/PPP2PP1/4KB1R b K -|g7f6 h1h6 h8g7 h6h7|1560|by
0pqj9|r2qkbnr/ppp1p1pp/2np4/4p1N1/4P1Q1/8/PPPP1PPP/RNB1K2R b KQkq -|d8d7 g4d7 e8d7 g5f7 d7e8 f7h8|1561|l
1dgwv|r1bqkb1r/pp3p2/2np1p1p/3Np3/4P3/3B1N2/1BPP1PPP/3QR1K1 b kq -|c6e7 d5f6|1561|a
0FBUL|r2q1rk1/ppp2pp1/3b4/7p/2B2n2/1QPP3b/PP1N1PP1/R1B1R1K1 w - -|g2h3 d8g5 g1f1 g5g2|1561|by
0YTZr|r2qkb1r/pp2pppb/2p4p/7P/2BPnBP1/5Q2/PPP2P2/R3K1NR b KQkq -|d8d4 c4f7 e8f7 f4e5 e4f6 e5d4|1562|jmx
1ghkj|R1bq2k1/5p1p/5Pp1/3P4/1P4P1/Q4B1P/1r1r4/5RK1 w - -|f1e1 d8b6 a3e3 b6e3 e1e3 b2b1 f3d1 b1d1 e3e1 d1e1|1562|cy
1Usei|8/7p/5kp1/5p2/5P2/6KP/5P2/8 b - -|h7h5 g3h4 f6f7 h4g5 h5h4 g5h4|1563|wz
1UW5B|1r6/3p2kR/b1q1p3/4PP2/4nP2/1pp1B3/P1P5/6KR b - -|g7f8 h7h8 f8e7 h1h7|1563|b
0Vd5r|6k1/6p1/1p1N3p/p3Qp2/P3p3/1P1nPqP1/5P1P/6K1 w - -|e5f5 f3d1 g1g2 d3e1 g2h3 d1d6|1563|j
0sFeA|8/1r6/3bk1Bp/B3pp2/3p4/5P2/5P1P/2R3K1 w - -|a5d2 b7g7 g1f1 g7g6|1563|h
0gnZN|3r1k2/p4p1Q/4p1p1/2p5/2P5/1P5R/r3qPPP/5RK1 w - -|h3f3 e2f1 g1f1 d8d1|1563|bmp
1MZxz|4N3/8/1kp5/pp2r3/5Q2/P1PP2pq/1P3P2/4R1K1 w - -|e1e5 h3h2 g1f1 g3g2 f1e2 h2f4|1563|jn
0WPYk|8/1p3p1p/p2p1kp1/2rPp3/P1r5/2P4P/1P1R1KP1/R7 b - -|c5a5 b2b4 a5a4 a1a4|1564|lA
1Uz58|1r5k/2pR3R/2P3pP/p1q5/4P3/5P2/1P3P2/1K6 b - -|h8g8 d7g7 g8f8 h7h8|1564|bC
06SER|8/5p1k/6p1/7P/4Qpp1/8/PP3P1K/2r3r1 b - -|g1h1 e4h1 g4g3 f2g3 f4g3 h2g2|1565|C
1AEzg|8/8/8/2p5/8/1k3PP1/8/4K3 w - -|e1d1 b3b2 d1e2 c5c4 g3g4 c4c3 g4g5 c3c2 g5g6 c2c1q|1565|nuz
0vT01|3R4/pr4bk/1p4pp/8/5p2/1BP2p1P/PP3P1K/8 b - -|g6g5 b3c2|1565|a
1Cm4E|5rk1/2p3p1/1b1p2b1/1P2pnp1/4B3/2PPP2Q/qB1N1P2/4K2R b K -|a2b2 e4d5 f8f7 h3h8|1565|bhy
0nMQi|r1bqk1nr/pp1nppb1/3pP1p1/6Np/3p3P/3B4/PPP2PP1/RNBQK2R b KQkq -|f7e6 d3g6 e8f8 g5e6|1567|br
0BTgM|r1bqr1k1/p2nbpp1/4p2p/3p3n/P1PPP3/1Np2NB1/2B1QPPP/R3K2R b KQ -|d5e4 e2e4 d7f6 e4a8|1567|l
0JBXn|2rq1rk1/pp2ppbp/6p1/3Pn3/4P3/4BP2/P2QBP1P/1R2K2R w K -|b1b7 e5f3 e2f3 g7c3 e1g1 c3d2|1568|hmq
0X3Wp|1rb1kb1r/1p3ppp/p7/1N6/8/2P2N2/P4PPP/2KRR3 b k -|f8e7 b5c7 e8f8 d1d8 e7d8 e1e8|1568|cm
06ATO|1r3r1k/1p4p1/p3Q2p/8/NP5P/P5q1/8/2R1R2K w - -|e1g1 g3h4 e6h3 h4h3|1569|b
0naWG|2r3k1/1p1q1ppp/3P4/4pNPP/1br1Pn2/p1N2P2/P2Q4/K1R4R b - -|c4c3 f5e7 g8f8 e7c8 c3c1 d2c1|1570|g
0BV7I|3r2k1/2R2p1p/1Q2p1p1/4P3/4pP2/B2b2P1/1P4rP/3K4 w - -|c7f7 d3c2 d1c1 d8d1|1570|bj
0OSSY|r2qkbnr/pp3ppp/3p4/2P1N3/2B1Ppb1/2N5/PPP3PP/R1BQK2R b KQkq -|g4d1 c4f7 e8e7 c3d5|1571|bx
15K7T|8/6k1/1r3B1R/3K1bp1/p5p1/P1r5/8/7R b - -|g7f7 f6c3 b6h6 h1h6|1571|f
1IHu2|2r2rk1/1p3p1p/p1b1p1p1/3p3R/1q1B4/3B4/P4PPP/3QR2K w - -|h5h3 b4d4 d3g6 d4d1|1571|f
1Kcrk|4q2k/2Q4p/3p1R2/2pP2Pp/p1r4P/Pp2p3/1P3P2/1K6 w - -|c7d6 e8e4 b1a1 c4c1|1572|b
055lF|4rrk1/1p1n2p1/p2p2p1/3P1q2/1PP1p3/5N1P/P2Q1PP1/R3R1K1 w - -|f3g5 e4e3 e1e3 f5g5|1573|s
19Gec|r1b1k2r/pppp1ppp/8/q5b1/2B1P3/P4Q2/1PP2PPP/1K1R3R b kq -|e8g8 d1d5 a5b6 d5g5|1573|s
1SZuv|rn3rk1/p4pbp/1p1q2p1/3Pn1N1/P1p1BBb1/N1P5/1P4PP/R2Q1RK1 w - -|d1g4 d6c5 g1h1 e5g4|1573|r
0wfpZ|rnb1kb1r/1ppp1pp1/p3p3/6p1/3PNq2/3B4/PPP2PPP/R2QK1NR b KQkq -|d7d5 g2g3 f4f5 e4d6 f8d6 d3f5|1573|j
0c4OZ|2rk1b1r/RR4p1/5p2/2qppP2/4P3/2N3QP/2P3PK/8 b - -|c5c3 b7d7 d8e8 g3g6|1573|b
1Suin|8/1k3p2/p3p1p1/Pp2P2p/5P1P/3K2P1/2P5/8 b - -|b7c6 d3d4 c6c7 d4c5 c7d7 c5b6|1574|wz
1GSry|8/2p2p2/pp4r1/2p1B1P1/4R3/1P1Pk2r/PKP5/8 b - -|e3d2 e5c3 d2d1 e4e1|1574|b
0HPyk|r3k1n1/1b1p1pp1/1qnBpb2/p1P3Nr/1p6/1P2P3/P1QN1P2/4KBR1 b q -|b6d8 g5f7 c6e7 f7d8|1575|x
1WUp0|8/6p1/5pk1/7p/7P/2r1R1P1/5PK1/8 w - -|e3f3 c3f3 g2f3 g6f5 f3e2 f5g4|1575|wA
1mVQb|r1b1Rrkn/bppp1pp1/p6p/q2P3P/2P5/8/1P1NQPP1/2B1KB1R b K -|d7d6 e2e7 f8e8 e7e8|1576|y
0hLHO|5rk1/pb1R3p/4p1p1/1p3r2/6Q1/PB5P/1PP2qP1/R6K b - -|b7c8 b3e6 g8h8 e6f5 c8d7 f5d7|1576|g
0HMqz|8/8/5kP1/7P/pp1K4/2p5/PP6/8 w - -|b2c3 b4b3 a2b3 a4a3 c3c4 a3a2|1577|nz
0Z2cA|6k1/5p2/1p1q2p1/p1n1p2p/7P/1P2PQP1/P1Br4/5RK1 b - -|d6d7 c2g6 f7g6 f3f8 g8h7 f1f7 d7f7 f8f7|1577|gm
0iJHa|5nk1/1b2b1p1/4p1n1/p2pP3/Pp1P4/1PrqBNN1/5PKQ/R6R w - -|a1d1 g6f4 g2g1 d3d1|1578|s
0iOvg|3r2k1/1p3p1p/p1n3q1/8/3p3Q/1P3N2/P4PPP/2R3K1 b - -|d4d3 c1c6 b7c6 h4d8|1578|k
05F0r|r2q1rk1/p4p1p/1p2pPp1/3b4/5QPP/2P5/P1K2P2/R7 b - -|d8d7 f4h6 d7a4 c2d2 a4f4 h6f4|1578|v
16Crt|1k1r3r/pbp1q1b1/1p5n/4pB2/7p/2P1P2P/PP1NQ1PB/R4RK1 w - -|f5e4 d8d2 e2d2 b7e4|1579|k
09pOa|5r2/pp2nr1k/6pp/8/3pBP2/P2Pq3/2Q1N2P/5R1K b - -|e7f5 f1f3 e3f3 e4f3|1579|l
06a9D|4k3/4q3/7Q/1P1pp1pK/4p1B1/4P1P1/P4n1P/8 w - -|h6g5 e7h7 g5h6 h7h6 h5h6 f2g4|1579|p
0asf1|4rrk1/p5p1/2pq1p2/2pp2n1/8/2NP2Nb/PPP2PP1/R2QR1K1 w - -|g2h3 e8e1 d1e1 g5f3 g1g2 f3e1|1579|gp
1XKqI|rnbqkbnr/pp2pppp/8/8/2BppB2/2N5/PPP2PPP/R2QK1NR b KQkq -|d4c3 c4f7 e8f7 d1d8|1580|ox
1lbDX|r3k1r1/ppp2bP1/1b3n1Q/1P1q4/2p5/2Pp1N2/P4PPP/RN2K2R w KQq -|h6f6 d5e4 e1d1 e4e2 d1c1 e2c2|1580|c
0VxHs|5rk1/p1p2pb1/1p3qpp/3Br3/Q7/2P1P1P1/PP3P1P/3R1R1K w - -|d1d2 e5d5 d2d5 f6f3 h1g1 f3d5|1580|gmp
0WNTU|r4b1r/pp1n2k1/1q2p1pp/3p4/3P1Q1B/2P2P1P/PP3P2/2KR2R1 b - -|f8d6 g1g6 g7g6 d1g1 g6h7 f4f7|1580|cmp
1DdR5|8/7p/6p1/1p6/3kpPPP/8/2KP4/8 b - -|e4e3 d2e3 d4e3 f4f5 e3f4 f5f6|1580|z
0Dedk|8/6r1/p2R2nk/1p3Q1p/7P/6P1/P4PK1/2q5 b - -|c1c7 f5g5 h6h7 g5h5|1580|o
0EmiZ|3k4/R5p1/4N2p/3B3P/1b6/4r3/5r2/2K5 b - -|d8e8 d5c6|1581|a
1bM3i|3r2k1/5p2/8/2Rp4/1P1P1Bq1/4P2p/2Q2PP1/6K1 w - -|g2g3 g4f3 g1f1 h3h2|1581|n
12RG4|1k4r1/pp2n1q1/4Q2p/8/2PP1p2/7P/PP3Pr1/3RR2K w - -|e6e7 g2h2 h1h2 g7g2|1581|bmp
11NQd|2r3k1/1p1b1ppp/4p3/3p4/qb2nQ2/P2BPN2/1PP2PPP/1K1R3R w - -|a3b4 c8a8 f4b8 a8b8|1582|u
1L90X|r4r2/pQp1p1k1/5p1p/4n1p1/7P/2N3q1/PPP3P1/2KR1R2 w - -|b7c7 e5d3 d1d3 g3c7|1582|j
1mZIn|8/8/1pk2p1R/2p2Np1/3b4/8/2r3K1/1R6 w - -|g2f3 c2f2 f3g4 f2f4 g4h5 f4f5|1582|oy
0cCll|5rk1/8/p6Q/1p1p4/5r2/2P5/PP5P/6K1 w - -|h6a6 f4g4 g1h1 f8f1|1583|bC
1ZwEk|8/p1p2nkp/2p1N3/8/2Pr2PP/1P6/r7/5R1K b - -|g7g6 h4h5 g6h6 f1f6|1583|b
1jKKT|1k4r1/2p3r1/1p6/pP2RQ1p/P2p1BP1/5q1P/8/2R3K1 w - -|e5c5 g7g4 h3g4 g8g4 f5g4 f3g4|1583|my
1jaOB|5rk1/p4Rbp/6p1/3B1p2/Q2qP3/8/Pr3PPP/5RK1 w - -|a4d7 d4f2 f1f2 b2b1 f2f1 g7d4 g1h1 b1f1|1584|cdmo
11vNm|8/4N1kp/p4R2/6p1/PPbB2Pn/7P/5P1K/3r4 w - -|f6d6 d1d4 d6d4 h4f3 h2g3 f3d4|1584|gmp
12mw9|1r5r/pQ1n1kp1/2pq1pp1/3p4/3P4/4PN1P/PP3PP1/R4RK1 w - -|b7a7 b8a8 a7b7 h8b8 b7a8 b8a8|1585|lq
15tUB|6k1/pppb2p1/3p3p/P2Pp3/4P2q/2P1Qr1P/1P1N1rBK/R4R2 w - -|d2f3 h4h3 h2g1 h3g2|1585|bh
033TG|2kr4/1rp1Q3/5p1p/4bN2/2b1p1P1/4P2P/1q3P2/R1R3K1 b - -|b2e2 a1a8 b7b8 a8b8 c8b8 e7d8|1585|p
0KP8g|4r1k1/pp3ppp/4r2q/2bB4/8/2P2QP1/PP2R2P/4R2K b - -|e6e2 f3f7 g8h8 f7e8 e2e8 e1e8 c5f8 e8f8|1586|cdt
0AGoq|8/8/2p1k3/1p1p2pp/p2P1b2/P1P1NP1P/1P2K3/8 w - -|e2d3 f4e3 d3e3 e6f5 e3f2 f5f4|1586|w
1ZBPH|r7/2q1rpk1/p1pb1pp1/8/4P3/1P2QN1P/P4PP1/R3R1K1 w - -|a1c1 d6f4 e3e2 f4c1|1586|i
1horO|8/5p2/1K1kp3/1P6/8/8/5P1p/5n1N b - -|f7f5 b6a7 d6d5 b5b6 f1d2 b6b7|1587|nB
16IFL|8/2k5/8/PK2n2p/6p1/2P4B/8/8 w - -|a5a6 g4h3 a6a7 c7b7 a7a8q b7a8|1587|f
1Yw3b|r1k4r/8/pQ1R4/8/2P4P/2P1P1P1/1K6/4q3 b - -|a8b8 d6c6 c8d7 c6c7 d7e8 b6b8|1588|csy
09IR3|r1b1k1nr/pppp1ppp/8/4P3/8/2Q5/P1P1KPPP/RNq2B1R b kq -|g8h6 b1d2 c1a1 c3a1|1588|lu
1Vn4S|1n3rk1/3r2p1/p2p1pP1/1p2p3/4P1P1/5P1R/PPPR4/2K5 b - -|f8e8 d2h2 g8f8 h3h8 f8e7 h8e8 e7e8 h2h8 e8e7 h8b8|1589|ipuy
0frcf|1q6/1P5r/R1n1pkp1/3p2p1/3P2P1/3Q1P2/1R4K1/8 w - -|g2g1 b8g3 b2g2 g3e1 d3f1 h7h1 g1h1 e1f1|1589|opy
0huhV|R7/5p2/p4P2/1p3k2/1PbB4/2P5/5K2/r7 w - -|f2f3 c4d5 f3e3 d5a8|1589|g
0WxsC|r4rk1/ppp3p1/3p3p/4p2q/2P5/1N1BPnPb/PPQB1P1P/R4R1K w - -|d3g6 h3g2 h1g2 h5h2|1590|bjmpy
0QTgq|2r2rk1/3bppbp/3p2p1/2qR2B1/1p2PP2/1B5P/1PP1Q1PK/5R2 b - -|d7b5 e2b5 c5b5 d5b5|1591|t
0OZjz|8/2b1qp2/4p1p1/5k1p/3P3P/4QBP1/6K1/8 b - -|e7d6 e3g5|1591|a
1B4TY|r3kr2/1ppb1p2/p1n1pQ1p/3pP2B/3P4/1Pq5/P2R1P1P/4K1R1 b q -|c6d4 h5f7 f8f7 g1g8 f7f8 f6f8|1592|cmx
0R4YX|rn2r2k/1p1b1ppB/2p5/q3n1B1/p1P5/2P2N1P/P1Q3P1/2KR3R w - -|d1d4 e5f3 g2f3 a5g5|1592|jk
0FANh|4b3/4P3/3kPK2/p7/8/2pB4/P7/8 w - -|d3g6 e8g6 f6g6 d6e7|1592|B
0og8j|8/p3k1p1/1p3p1p/2pK1P2/2P5/1P5P/1P4P1/8 b - -|e7d7 g2g4 a7a6 h3h4 d7c7 d5e6|1593|uwz
1Azgi|r2q1rk1/pp3pp1/7p/2N5/3p1n2/P2P3b/BPP2PP1/2RQR1K1 w - -|g2h3 d8g5 d1g4 f4h3 g1h2 g5g4|1593|ghr
0GaIB|3q2k1/1R3p1p/7K/p4p2/P1pP1RP1/2P1P2P/8/8 w - -|f4f5 d8h4 f5h5 h4f6|1593|bC
0sHj2|3kr3/2q2p2/p7/np4Q1/P1p3P1/1P1p4/5K2/4R3 b - -|d8c8 e1e8 c8b7 e8e7 c7e7 g5e7|1593|fh
0pILG|8/1pR4R/pr2k3/3pp1K1/8/2P3P1/Pr6/8 b - -|e5e4 h7h6 e6e5 c7e7 b6e6 h6e6|1593|cA
07MiZ|5rk1/ppp2qbp/3p1np1/3Pp3/1PP5/4P2Q/P5PP/3R1RK1 b - -|f7d7 f1f6 d7h3 f6f8 g8f8 g2h3|1593|y
1A79s|2r3k1/1p4p1/p4p1p/4b3/Pq6/1P1R2P1/3R2PP/5Q1K w - -|f1f5 c8c1 d2d1 b4e1 d1e1 c1e1 f5f1 e1f1|1594|cdmt
0xyrB|r7/pp6/4Q3/3bn2p/P1k5/6P1/BP2q3/6K1 b - -|c4d4 e6d5 d4e3 d5e5 e3d3 a2c4|1594|os
02lbK|2k5/5p2/Q1p1p1p1/2P5/1r6/1P2q3/K1R5/8 b - -|c8d8 a6a5 d8e7 a5b4|1594|g
09Ff3|7r/p1Rk3P/4p3/4P3/1b3P2/4p3/P2nq3/K1R5 b - -|d7d8 c7c8 d8e7 c1c7|1594|b
1Vilk|8/5pk1/4p2p/4b1q1/8/3Q3P/8/3R3K b - -|g5f4 d1g1 g7f6 g1f1|1594|h
1Liqv|4Rrk1/p4ppp/3pp3/6Q1/4PP2/2r3RP/P1q3PK/8 b - -|c3g3 e8f8 g8f8 g5d8|1595|bp
02wLK|6k1/ppp2pp1/7p/8/2P3P1/1P2pP1P/PB2Rb1K/4r3 w - -|e2e1 f2e1 h2g1 e3e2|1595|n
14aMm|2Q5/6pk/2n4p/p3p2K/2p1bp2/P6r/6rP/R5R1 w - -|c8h3 g7g6 h5h4 g6g5 h4h5 e4g6|1595|c
0dF4P|r3k2b/4pp2/p1ppb3/q3n1p1/4P3/2N2PB1/PPPQ2P1/2KR1B2 w q -|d2g5 e5d3 d1d3 a5g5|1596|j
0HAuV|2r2kr1/p3np1p/5q2/1B1p1n2/4Q3/P1P2PP1/1P5P/R1B2RK1 w - -|e4f4 f6b6 f1f2 b6b5|1597|g
0Hai3|r1b2rk1/pppp1ppp/1bn2q2/8/2BP1B2/5N2/PPP3PP/RN1Q1RK1 w - -|f4e5 c6e5 f3e5 f6e5|1597|h
1JskE|6k1/3rrp1p/p4Qp1/3qp3/2R5/1P6/P5PP/2R3K1 b - -|d5e6 c4c8 e7e8 f6e6 f7e6 c8e8|1598|hk
0f0uh|8/8/5k2/4p1pK/1r2B2p/5P1P/8/8 b - -|b4e4 f3e4 g5g4 h5g4|1598|fw
14Ll1|8/8/8/5k2/4p1p1/6P1/4KP2/8 b - -|f5e5 e2e3 e5f5 e3d4 e4e3 f2e3|1598|wz
0wNPA|8/8/1K6/8/1P2p1Qp/8/2q5/5k2 w - -|g4h4 c2f2 h4f2 f1f2 b4b5 e4e3 b6c7 e3e2 b5b6 e2e1q|1598|nC
0QNjF|rn2k2r/pp3ppp/2p1p3/3pPb1q/3P1Pn1/2N1B2P/PPP1K1P1/R2Q1B1R w kq -|h3g4 f5g4 e2d2 g4d1 h1h5 d1h5|1598|i
1FO1F|8/2R4R/5ppk/1p2p3/1b2P3/1b3P1P/r5r1/6BK b - -|h6g5 g1e3|1598|a
0YPSB|5r1k/p5pp/1pR5/3Q4/3P4/2P3N1/P1Pq1r1P/R5K1 w - -|a1f1 f2f1 g3f1 d2f2 g1h1 f2f1|1599|coq
1TIzz|1k5r/1bp1n3/1pq5/3pb1pp/R7/6PB/Q2B1P1P/R5K1 b - -|d5d4 a4a8 b7a8 a2a7|1599|bmq
0Bpwo|2r1rb2/pbqR1p1k/1p3p1p/2P1NN2/8/6Q1/PP3PPP/R5K1 b - -|c7e5 d7f7 h7h8 f7f8 e8f8 g3g7|1599|cg
1kqLf|r2qk2r/1b1n1ppp/p3P1B1/1p2P3/3N4/2N5/PP4PP/R1B2RK1 b kq -|h7g6 e6f7 e8e7 c1g5 d7f6 e5f6|1600|nx
1TWEd|8/5ppp/1p6/p1p2PPP/8/1P1kp3/8/4K3 b - -|e3e2 g5g6 h7g6 f5f6 g7f6 h5h6|1600|mz
0CJdf|2r4k/1p1b2pp/1q6/pP1Br3/P1Pp1p2/3Q2P1/5P1P/2RR2K1 w - -|d3d4 e5e1 g1g2 b6d4 d1d4 e1c1|1601|r
1ADWs|2r1k2r/pp2n1pp/5p2/1b6/q2nP3/3Q1N2/PP3PPP/1K1R1B1R w k -|d3d4 a4c2 b1a1 c2c1 d1c1 c8c1|1601|cdm
0gcW1|8/8/1r6/8/8/K2k4/2R5/8 w - -|c2a2 d3c3 a3a4 b6a6 a4b5 a6a2|1601|iyA
0AKpp|2r1r1k1/1p1nqp1p/p3p1pP/1P2PnN1/P3NP2/2p3P1/5Q2/3RR1K1 b - -|f5h6 d1d7 e7d7 e4f6 g8g7 f6d7|1601|gmp
0IfeK|2rk1b1r/5ppp/1q2p3/2pp1b2/QP6/4B2P/4BPP1/2R2RK1 b - -|b6b4 a4b4 c5b4 e3b6 d8e7 c1c8|1601|oy
1iYAK|1r4k1/5pp1/4p2p/1q1pQ3/p1r5/PnP1R2P/1P3PP1/3R2K1 b - -|c4e4 e3e4 d5e4 d1d8 b8d8 e5b5 d8d1 g1h2|1601|o
0ZzhM|r3kb1r/pp3pp1/n3pnbp/qNpp4/3P1BPP/2P1PP2/PP6/R2QKBNR w KQkq -|f1d3 g6d3 d1d3 c5c4 d3c2 a5b5|1602|s
1bgSR|rn3rk1/pbp2ppp/1p6/3p4/2P5/P2B1QPq/2P2P1P/R1B2RK1 b - -|b8d7 d3f5 d5c4 f5h3 b7f3 h3d7|1602|l
02WQg|6k1/1PQ2p2/6pp/8/8/3q1KP1/6P1/8 w - -|f3f4 g6g5 f4e5 d3g3|1602|oC
0SHnp|8/1pp1R1k1/1p6/6p1/3p1n2/P2P1N1q/1PP5/4R1K1 b - -|g7h6 e7h7 h6h7 f3g5 h7g6 g5h3|1602|gmop
1i2gN|5b2/pB3pk1/5q2/4p3/PP5p/2PR2pP/5PP1/3R2K1 w - -|f2g3 f6b6 g1h1 b6b7|1602|g
1PrVJ|6k1/6p1/p4n1p/1p1p4/5P2/1P2P1R1/P6r/3RK3 w - -|d1d2 h2d2 e1d2 f6e4 d2d3 e4g3|1602|gpy
1PhUF|r4rk1/1pp2pp1/1b1p3B/p2Pp3/8/P1PP3P/1PQ2q2/2K3RR b - -|f2g1 h1g1 b6g1 c2g2 g1e3 h6e3|1602|h
1g9IC|r2q1b1r/p6p/b1n2kR1/1pp1pP1Q/3pP3/3P4/PPP4P/R2NKB2 b Q -|h7g6 h5g6 f6e7 g6e6|1603|b
1iDUx|5rk1/ppp2ppp/7q/8/1PP1brP1/Q4N1P/4BR2/2R3K1 w - -|a3e3 f4g4 h3g4 h6e3|1603|jy
0yquU|4k2r/4ppb1/1p4rq/1PpPP3/p4p2/P6B/1P1Q1PP1/2R1R1K1 w k -|d2d3 h6h3 d3h3 h8h3|1603|h
1Ugmx|8/p4ppp/k1p3rr/1p6/5q2/2RQ1N2/P4PP1/5RK1 w - -|a2a4 g6g2 g1g2 f4g4|1603|bmp
13PyB|rn2k2r/ppp2ppp/1b1p1q1n/4p2P/1P1PP1b1/P4N2/2P1BPP1/RNBQK2R b KQkq -|b6d4 f3d4 e5d4 e2g4 h6g4 d1g4|1604|j
0q97O|rn1qk2r/ppp1bppp/5n2/4p3/2B1P3/2N2Q2/PPPP2PP/R1B1K2R w KQkq -|e1g1 d8d4 g1h1 d4c4|1604|g
1cnbq|8/pp2p1k1/2n1b1pp/1Q6/1q4nR/2N2P2/PPP2P2/2Kr1B2 w - -|c1d1 g4f2 d1d2 b4h4|1604|j
1S00Z|8/pppq1pkp/5rpr/3p1PQ1/3PP1R1/P1P2P1P/7K/4R3 b - -|d7b5 e4e5 f6f5 g5f5|1604|h
0tBxC|3r1kr1/p3b2p/4p3/5p2/1p1n4/1B6/PP3PPP/1N1RRK2 b - -|f8f7 d1d4 d8d4 b3e6 f7g7 e6g8|1605|i
0s46q|r3r1k1/1p2bppp/pqn1bn2/3pN3/2pP1B2/PPN5/B1PQ1PPP/4RRK1 b - -|b6d4 e5c6 d4d2 c6e7 e8e7 f4d2|1605|m
0eIJw|4r3/pp6/2bP3k/2Pq2pp/8/P2BB3/3Q1P1P/2R3K1 w - -|g1f1 d5h1 f1e2 c6f3|1605|b
1gOVh|r6r/2p1kp2/bp3N2/4NPQ1/3qP2P/Pp2B3/1P3K2/8 b - -|d4e5 f6g4 e7d7 g4e5|1605|j
0c7Cl|r2q1r2/pp2bp1k/2p1pn2/4N1Bp/3P4/2P4Q/PP3PPP/4R1K1 b - -|f8g8 g5f6 e7f6 h3h5 h7g7 h5f7|1606|ky
1RqY3|5k2/1r6/8/8/1RKP4/8/8/8 b - -|b7b4 c4b4 f8e7 b4c5 e7d7 c5d5|1606|vw
0Wv8p|r3qb1r/1ppbk1p1/p1n2n1p/3B4/3PpP1Q/2P4P/PP4P1/RNB1R1K1 b - -|d7f5 d5e4 f5e4 e1e4 e7d7 e4e8|1606|hiy
0lymn|5rk1/1p4p1/p6r/4Pp1p/4Q1n1/2PB1N1q/PP3P2/R4RK1 w - f6|e4d5 g8h8 d3f5 f8f5 d5d8 h8h7|1606|v
1U88l|2kbQ3/1pp3rp/p7/3r1q2/5B2/6P1/PP3P1P/3RR1K1 w - -|d1c1 f5f4 e8e6 d5d7|1607|hv
0evkd|5b1r/Q2n1kpp/2p2p2/2Pq4/4p3/4p3/PB3PPP/R3K2R w KQ -|a1d1 e3f2 e1f2 f8c5|1608|npx
0xUFI|2bb1rk1/5pqp/pr2p1p1/1p6/4B3/4Q1B1/P4PPP/1R1R2K1 b - -|c8b7 d1d8 f8d8 e3b6 b7e4 b6d8|1608|gklp
0UVQ9|3k4/5R2/3PKp1p/7P/5p2/8/3r4/8 b - -|d8e8 d6d7 e8d8 f7f8 d8c7 f8c8|1608|nyA
0XZ72|8/5p1k/5qpb/4p2p/Pp1pP3/3P4/6PP/1R2Q1K1 w - -|b1b4 h6e3 g1h1 e3d2 e1e2 d2b4|1609|s
1fnHn|r4rk1/pp2bppp/3pbn2/q2Np1B1/2PpP3/3P4/PP1QBPPP/RR4K1 b - -|a5d2 d5e7 g8h8 g5d2|1610|fr
097wk|2r3k1/p3Qp1p/1p2p1p1/4P3/q4P2/6P1/PP5P/1K1R4 w - -|e7d7 a4c2 b1a1 c2c1 d1c1 c8c1|1610|cdm
0Sskx|4rr1k/p1pp3p/1p4p1/3Q4/2P4q/8/PP2RPPP/R5K1 w - -|a1e1 h4f2 e2f2 e8e1 f2f1 e1f1|1610|cmoy
0i30Y|r3k1nr/p1qnpp2/3p4/1Pp2P2/1P6/3B2pP/PN1BQbP1/R1R4K w kq -|d2e3 h8h3 g2h3 c7b7 d3e4 b7e4 e2f3 e4f3|1610|cmy
0aDwI|7r/1p6/p4k2/1b1p1p2/2nPr3/2P3Q1/PP2q3/1K4R1 b - -|e2d2 g3g7 f6e6 g1g6|1610|bg
18NFZ|7r/pb3k1r/1p2p1pq/4PpR1/2PP4/Q5RP/P1B4K/8 b - -|f5f4 c2g6 h6g6 g5g6 f4g3 g6g3|1610|g
0Nn5p|8/p5pp/2kN4/4Q3/8/P3n1PK/P4q1P/8 w - -|d6e4 f2g2 h3h4 g2h2 h4g5 h2h6|1610|co
1SsBG|r5k1/5p2/7p/3R1p2/3P1P2/PqQ5/5PPP/1rR3K1 w - -|d5c5 b3d1 c1d1 b1d1 c3e1 d1e1|1611|cdmt
1gLhe|3r2k1/R6p/4q1p1/5pQ1/1p6/2rP3P/5P1K/3R4 b - -|d8d3 g5d8 d3d8 d1d8 e6e8 d8e8|1611|cmt
0vXTW|3rrn1k/pR4p1/1p3p1p/3Q4/4P3/5PBP/Pq6/1B1R2K1 w - -|d5b3 b2b3 a2b3 d8d1|1611|k
199Sm|6k1/p2b1p1p/5Q2/3pp3/7N/3PP3/2q1KPPP/8 w - -|e2f3 c2d1 f3g3 d1g4|1611|b
08wdH|rnbqk2r/ppp2pp1/3b3p/8/6n1/2B5/PPP1PPPP/RN1QKBNR w KQkq -|g1f3 g4f2 d1d4 f2h1 d4g7 h8f8|1612|vx
0A9Wa|2k1r3/pp1R2Rp/8/8/2r5/8/6PP/5K2 w - -|d7b7 c4f4 f1g1 e8e1|1612|bA
0q1rH|1k1r3b/5p2/BP2p1p1/3QNn2/3P1q2/2P2N2/5PP1/5K2 b - -|e6d5 e5c6 b8a8 b6b7|1612|bgn
0PGDB|4Q3/pp4pk/2pb2p1/5q1p/3P1n2/1P3P1P/P4BP1/4RK2 w - -|g2g3 f5h3 f1g1 h3g2|1612|b
1CfxQ|1q4k1/5pp1/7p/Q4P2/2r1r3/2n1N3/P4PPP/R4RK1 w - -|e3c4 c3e2 g1h1 b8h2 h1h2 e4h4|1612|cmp
0B4bV|r3r1k1/p4p2/5p1p/3Pn3/P1P2P2/6PB/3p3P/2R2RK1 w - -|c1c2 e5f3 g1f2 e8e1 c2d2 e1f1 h3f1 f3d2|1613|q
1ig4G|3r3k/p1p2Qp1/1p1q4/8/5N1P/2P5/PP3PPK/8 b - -|d8f8 f7f8 d6f8 f4g6 h8g8 g6f8|1613|gmp
04U7q|7k/6p1/3P3p/8/1p6/4KB2/rP4PP/8 b - -|a2a7 f3c6 a7a6 d6d7 a6c6 d7d8q|1613|nu
1fHf3|7k/ppr4p/5R2/2Pp3Q/qP6/8/P5PP/6K1 b - -|a4b4 h5e8 h8g7 e8f8|1613|b
1dmj8|7r/2Q1kppp/3n1n2/4p3/4P3/1q5P/rP4P1/1K1R3R b - -|e7f8 c7d6 f8g8 d6d8 f6e8 d8e8|1614|cf
0GVME|8/6p1/8/3R3p/8/5pkP/8/4n1K1 w - -|d5h5 f3f2 g1f1 e1f3|1614|nv
0Llk5|r6r/6k1/p3P3/1p1N2Pp/1b1P3K/8/2n5/5R2 b - -|c2d4 f1f7 g7g8 d5f6|1614|b
0vvTg|4r2k/1p4bp/8/pqPB4/5P2/6PP/P4Q2/3R2K1 w - -|d1e1 e8e1 f2e1 b5c5 g1h2 c5d5 e1e8 d5g8|1614|gy
0B7og|7k/6p1/p1p2p1p/8/8/1P1QB1PP/n2K1P2/7q w - -|d3a6 h1c1 d2e2 a2c3 e2d3 c1f1 d3c3 f1a6|1614|iy
0xegF|8/8/4p1k1/3q2pp/8/4QPP1/5K1P/8 b - -|e6e5 e3e4 d5e4 f3e4|1615|C
0qu5d|8/5ppp/1p1rk3/8/1pR1KP2/1P4P1/3r3P/7R w - -|c4b4 f7f5 e4f3 d6d3|1615|bA
1HWIo|8/2q2k2/1p3rpp/p1rb1p2/P1PQp2P/2R5/4BPP1/3R2K1 b - -|h6h5 c4d5 c5c3 d5d6 f6d6 d4d6 c7d6 d1d6|1615|m
126Eu|2bR1rk1/6p1/p3p3/4ppQ1/7R/6P1/Pqr2P1P/6K1 b - -|c8b7 h4h8 g8h8 d8f8 h8h7 g5h5|1615|cop
1FrDH|3r4/p5p1/4Rnkp/1p6/2KB2PP/8/PP6/8 w - -|c4c5 d8d5 c5c6 d5d4|1615|o
0YEQv|3r2k1/3q2bp/5pp1/4p3/p1Q4B/1P1p3P/5PP1/3R2K1 b - -|d7d5 d1d3 d5c4 d3d8 g8f7 b3c4|1616|imr
0PmSU|8/p7/1pp2k2/8/1P1K4/6P1/P7/8 b - -|f6g5 d4e5 c6c5 b4c5 b6c5 e5d5 g5g4 d5c5|1616|z
1MnjM|r3k3/5P1R/8/3p1BB1/2p2P2/2n5/6K1/q7 b - -|e8f8 g5h6 f8e7 f7f8q|1616|bjn
0tQtP|2k5/1R6/P2p4/3P2pp/2p5/2Kp3P/r5P1/8 w - -|c3c4 d3d2 b7b1 a2c2 c4d3 c2c1 d3d2 c1b1|1616|nA
1brNG|1r3rk1/p2b1pnp/nq2p1p1/3pP1NP/2pN1PP1/b1B5/PPP1Q3/2KR1B1R w - -|h5g6 a3b2 c3b2 b6b2 c1d2 b2d4|1617|s
0pvLy|2k3r1/ppp2p2/2n1pQ2/8/4R3/1B1P4/PPP1KP2/q7 b - -|g8g1 b3e6 f7e6 f6e6 c8b8 e6e8 c6d8 e8d8|1617|c
19DRA|5r1k/4Np2/2Q5/4PN1p/p4qp1/8/PP3bK1/8 b - -|h5h4 c6f6 h8h7 f6g7|1617|b
1dH2w|r2qk2r/ppp1nppp/2nP4/2b2b2/5B2/P4N2/1PP1PPPP/RN1QKB1R w KQkq -|d6e7 c5f2 e1f2 d8d1|1618|ox
1AhFU|rn2k2r/pp2bppp/1qp1pn2/6B1/4P3/1PN2Q1P/P1P2PP1/3RKB1R b Kkq -|e8g8 e4e5 f6d5 c3d5 e6d5 g5e7|1618|k
122RJ|5r1k/5p1P/5R1N/4p3/4P2K/5PRB/5q2/q7 b - -|h8h7 h3f5 h7h8 h6f7 f8f7 f6h6 f7h7 h6h7|1618|cmy
1EmS3|6Q1/pppkB3/3p4/8/8/2P1pqP1/PP5P/6K1 w - -|g8d8 d7c6 d8f8 f3d1 g1g2 e3e2|1618|n
0tXDk|rn1qkb1r/1p1b1p1p/p3p1p1/2p5/2BP4/1QP1P3/P4PPP/R1B1K1NR w KQkq -|b3b7 d7c6 b7b3 c6g2|1619|s
1KShM|8/5k2/5Pq1/4K3/5R2/7p/8/5R2 w - -|f1h1 g6g5 e5e4 g5g2 e4d4 g2h1|1619|gC
0hECP|6k1/pp1n1ppp/2p5/3p1PQn/8/3B3P/PPPr1qNK/4R3 b - -|h5f4 e1e8 d7f8 e8f8 g8f8 g5d8|1619|cmpy
0EVg0|r1bqk2r/ppp1n1pp/2np4/4N2Q/2BP4/N7/P4PPP/R3K2R b KQkq -|g7g6 c4f7 e8f8 h5h6|1619|b
0qADe|8/2p5/7p/b1KP3P/P4k2/6pB/8/8 b - -|f4g5 c5b5 a5e1 a4a5 g5h5 a5a6|1619|uB
135ei|6rk/1p3p1p/p4PpQ/8/6rP/PPB1RK2/2q2P2/8 b - -|g4g1 h6g7 g8g7 f6g7 h8g8 e3e8|1619|cmn
0yCkK|3q2k1/p4ppp/4b3/2Q5/1P6/6PP/r4PB1/4R1K1 b - -|d8d2 c5c8 e6c8 e1e8|1620|bdm
0yp2T|r3k3/pp3pp1/2n1p3/3p1r2/3P2K1/2P1P1bP/PP1NQ1Pq/R6R b q -|f5g5 g4g5 g3f4 e3f4 h2g3 e2g4|1620|f
0DvcD|r4rk1/pp3ppp/2b1p3/2Q5/4pP2/2P3Pq/PP5P/RNB1K2R w KQ -|c1e3 h3g2 h1g1 g2b2 c5a3 b2a1|1621|hl
0auG7|2rr1b1k/pp1q1pp1/8/P2PpN2/6R1/2P4P/2Q2PP1/4BK2 b - -|d7d5 g4h4 h8g8 f5e7 f8e7 c2h7 g8f8 h7h8|1621|cmqy
0yTJJ|r2qr2k/pppR1B2/5bpB/8/8/2P5/PP2pPP1/2K4R b - -|d8d7 h6f8 d7h3 h1h3 f6h4 h3h4|1621|cjy
1DS9t|4rrk1/p1p3p1/1p1p3p/n4R1Q/2P1P3/2q3P1/P5BP/5RK1 b - -|a5c4 f5f8 e8f8 h5d5 g8h7 f1f8|1621|oy
1cr6k|2r1r3/p6Q/b1pkp1p1/3pN3/1P2qP2/8/2RK2PP/7R b - -|c8c7 c2c6 c7c6 h7d7|1621|bgm
1D728|8/2p3pk/p6p/3Qp2b/2Np3q/3P2rP/P2B3K/1R3R2 w - -|d5d7 h5g4 d7g4 g3g4 d2e1 h4h5|1621|h
1SZZV|6R1/p4p2/4pk2/5p1P/8/6PK/r1r5/7R b - -|a2a4 h5h6 a4g4 h6h7|1621|nA
0BAYE|8/8/P3k3/1KB1P2p/6p1/8/5b2/8 b - -|g4g3 a6a7 f2c5 a7a8q|1621|nB
0lPs7|r1b1k2r/5pBp/p3p3/qp1p2N1/3P4/n1b2Q2/B1P2PPP/2KR3R b kq -|a3c4 f3f7 e8d8 g7f6|1622|bx
0tmYk|1k1r3r/ppp1b3/q4p2/3P1Q1p/5Rn1/P1N5/1PP2BP1/3R2K1 b - -|e7d6 f4a4 g4f2 a4a6|1622|l
1LLyK|r1bq1rk1/3n2p1/1pp1p2p/p3Pp1P/3P2P1/2PQ1N2/P4P2/1B2K2R b K -|f5g4 d3h7 g8f7 b1g6 f7e7 h7g7 f8f7 g7f7|1622|coy
0KpjT|r5rk/pp1nRRb1/2p3Qp/1q4p1/8/8/PPP3PP/7K b - -|d7e5 g6h6 g7h6 f7h7|1622|bmy
0d5kw|2kr4/pp3p2/2p1b3/3p4/8/2NB2q1/PPP1Q1Pr/R4RK1 w - -|e2f2 h2h1 g1h1 d8h8 d3h7 h8h7 h1g1 g3h2|1622|cmpy
1eWGi|8/5p2/8/p2p1PP1/k3bK2/P7/8/8 b - -|a4a3 g5g6 f7g6 f5f6|1622|B
0PbtT|8/1p4pk/p3P2p/2Q5/1P2q3/P6P/2p3PK/8 w - -|e6e7 e4f4 g2g3 f4d2|1623|C
05wPY|3b4/8/6K1/4k1PP/8/8/8/8 b - -|e5f4 h5h6 d8c7 h6h7 c7e5 g6h6 f4f5 g5g6 f5e4 g6g7|1623|nB
0apy3|2b3k1/6pp/8/1p1q4/2p3P1/4b1P1/1PB1Q1K1/R7 w - -|g2h3 d5h5 h3g2 c8b7 e2f3 b7f3|1623|h
1HQkp|r4k1r/pq2b1p1/6Qp/3R4/4pN2/4Pn1P/P1P2P1P/7K b - -|a8d8 f4e6 f8g8 g6g7|1623|bg
0Duxf|6k1/5pr1/2p5/3p4/3P1P1Q/2P1q1PK/P4R1P/8 w - -|f2b2 g7h7 b2b8 g8g7 h4h7 g7h7|1623|h
1IVac|5k2/5p2/5p1p/7P/4PKP1/8/8/8 b - -|f8e7 f4f5 e7f8 f5f6|1624|wz
1VfeF|8/pQb1r1kp/6p1/2P1q3/8/5R1P/PP4P1/5RK1 w - -|b7a7 e5h2 g1f2 c7g3 f3g3 e7a7|1624|j
1mRlL|8/6p1/p1k2p2/P6p/2K1PP1P/8/8/8 b - -|g7g6 e4e5 f6e5 f4e5|1624|z
0o0DB|r4k2/ppp2qp1/3p4/3P2Q1/4Pn2/3n4/P3R1PP/RN4K1 w - -|e2e3 f4h3 g2h3 f7f2 g1h1 f2f1 g5g1 d3f2|1625|cmqy
0QstX|1r1q2k1/5p2/1p4pp/p1n5/P2bB3/5Q1P/1P3PP1/R3B1K1 w - -|a1d1 c5e4 f3e4 d4f2 g1f2 d8d1|1625|jy
0byQE|5r1k/1p4pB/p1n5/4p3/3p2qP/PP1Q2Nb/1BP2K2/R3R3 w - -|f2g1 f8f3 d3f3 g4f3 h7e4 f3g3|1625|y
1AFDh|8/5pkp/4p1p1/1R6/1P3PP1/3bP2P/3r2B1/6K1 w - -|b5b7 d2g2 g1g2 d3e4 g2g3 e4b7|1625|gmpy
1WTEJ|r1bqrk2/pp3p1p/2p3P1/3pN3/3P4/3Bn3/PPQ3PP/2R2RK1 b - -|e3c2 f1f7 f8g8 g6h7 g8h8 e5g6|1625|cn
0ZJKV|7R/3r1ppk/6p1/6Q1/2P4P/P1B3P1/KP1p1q2/5r2 b - -|h7h8 g5h6 h8g8 h6g7|1625|bh
0njUf|1kr3r1/1bp1N1b1/1p2P2p/1p1p1Pp1/1PnP2p1/q1Q5/4B1PP/2R2RK1 w - -|e7g8 a3c3 c1c3 g7d4 g1h1 d4c3|1626|gkp
1ZtLy|rn3rk1/1pp1bpp1/pq2pn1p/4N3/7B/2NR3P/PPP1QPP1/5RK1 b - -|f6d5 c3d5 e6d5 h4e7|1626|k
18v9X|5r1k/p5nP/4p2q/3p3r/2pP4/5PQ1/P3BKR1/8 b - -|g7f5 g3g8 f8g8 h7g8q|1626|bn
0xLGy|8/pk6/1b3QP1/8/5PK1/2P4P/PP4q1/8 w - -|g4h4 b6f2 h4h5 g2h3 h5g5 f2h4 g5h6 h4f6|1626|cjo
05mYC|r2q1r2/2pbn2k/p2p2B1/1p1P4/2P1pB1P/1P6/P4P2/b2Q1KR1 b - -|e7g6 d1h5 h7g8 h5g6 a1g7 g6g7|1626|coy
02nli|r2q2rk/pp1n1pnp/2p5/3pP3/3P1Q1N/8/PPP2PPP/R4RK1 b - -|f7f5 h4g6 h7g6 f4h6|1626|bmy
0gS1Q|r3r1k1/ppQ2p1p/3P2p1/8/5P2/2N2R2/PPqb2PP/3R3K w - -|d6d7 c2d1 c3d1 e8e1 f3f1 e1f1|1627|cdgm
0H77I|2r2rk1/1p4p1/4p1Q1/p2p4/3q4/PP1B1P2/2P2P2/1K5R b - -|f8f6 h1h8 g8h8 g6h7|1627|bmp
0vZyo|2k2r2/1pp5/p3p3/4P3/3Q1Bp1/2P2q2/PP4pP/3R2K1 w - -|f4g3 f3f1 d1f1 g2f1q|1627|bn
1Hgj0|3r2k1/r2P1p1p/6p1/4N3/p7/1b4KP/3R2P1/2R5 b - -|a4a3 c1c8 a7d7 c8d8 d7d8 d2d8|1628|t
1Znvj|3r1r2/ppk4p/2nN4/4Pp2/3p4/8/PP4PP/R3R1K1 b - -|c6e5 d6b5 c7b8 e1e5 a7a6 b5a3|1628|rv
0q3wE|6k1/5pp1/5b1p/8/1Bn2P2/p1p2KP1/2R4P/8 w - -|b4c3 f6c3 c2c3 a3a2 c3c1 c4d2|1628|n
0NdCE|4r3/4Pk2/1p4p1/p1p2r1p/4R1pP/P2P2P1/2q3Q1/4R2K b - -|f5f2 e4f4 f2f4 g2c2|1628|o
1FUln|8/8/6B1/1Pb2PkP/R3P3/1r6/3K4/8 w - -|a4a5 c5b4 d2c2 b3c3 c2b2 b4a5|1629|gy
06Owt|r2q1rk1/1pp2pp1/3p3p/p1b1p3/2b1n2B/P1N4P/1PP2PPN/R2QR1K1 w - -|h4d8 c5f2 g1h1 e4g3|1629|bg
1jFrZ|1r5k/pq3pnp/3R1Np1/6P1/8/1pQ1P3/P4P1P/2K5 w - -|c3b3 b7c7 b3c2 c7d6|1630|g
185S1|r1b1kbnr/pp1p1p1p/5qp1/3B4/3pP3/1Q6/PPPP1PPP/R1B1K2R b KQkq -|f6b6 d5f7 e8e7 f7g8 b6b3 g8b3|1631|x
1EhWi|8/1p6/2p5/p2k2Kp/P2P3P/1P6/8/8 b - -|b7b5 g5h5 b5a4 b3a4|1631|z
0wf62|2r2r2/1pp1R3/p4p1R/4nkp1/8/P1B5/1PP3P1/2K5 b - -|f8f7 e7f7 e5f7 h6f6 f5g4 f6f7|1631|g
0LcRa|4rr1k/R5Rp/1p1nqn2/3pN3/1P1P4/1P1BP3/4K1PP/2B5 b - -|f8g8 g7h7 f6h7 a7h7|1631|by
1NcYP|2rr2k1/1pp2pR1/2n4p/p2bp3/8/PB1P1P2/1PP2P2/2K3R1 b - -|g8f8 b3d5 d8d5 g7g8 f8e7 g8c8|1631|i
0jnGC|r4r1k/3b3p/3P1b1P/p2PBp2/1q4p1/2Q2P2/PP1KB3/5RR1 w - -|f3g4 f6e5 c3b4 a5b4|1631|h
09YY4|r4r1k/ppp3pp/2n5/3Q2N1/3b1P2/1B4Pb/PPPBq2P/R4R1K b - -|h3f1 d5g8 f8g8 g5f7|1632|bemy
0Si5t|5k2/2qn1p2/1p1P2p1/2p1p3/2P1P1PQ/3BbP2/r3N1K1/7R b - -|c7d6 h4d8 f8g7 d8h8|1632|b
0dm7e|6k1/pb1Q1ppp/1p3b2/8/8/1BP4P/PP1N1PP1/4r1K1 w - -|g1h2 f6e5 f2f4 e5f4 g2g3 e1h1|1633|c
0wW2F|8/5k2/5p2/3K3p/3P4/p1P1RP2/7P/r7 w - -|d5c4 a1b1 e3e2 b1b2|1633|uA
0ojQb|5bk1/1R3ppp/1Q1p1n2/5N2/2P2BP1/3P3P/5PK1/r3q3 w - -|b7b8 e1h1 g2g3 a1g1 g3h4 g1g4|1633|ch
02wxP|4rbk1/pp1n3p/3p2p1/2pPn3/4NB2/6Pq/PPP1Q2P/R4RK1 w - -|e2f2 e5g4 f2g2 h3g2 g1g2 e8e4|1635|y
058MB|1rR3k1/pQ1b2pp/1p3n2/q3N3/3P4/P7/1B3PPP/6K1 b - -|d7c8 b7f7 g8h8 f7f8 f6g8 e5f7|1636|ce
02kQm|8/8/8/pp6/4k1p1/P1P3P1/1P3K2/8 w - -|f2e2 a5a4 b2b3 a4b3|1636|uwz
06qkY|8/6p1/p3bp2/P6P/2p2k1K/2B4P/1P6/8 w - -|h5h6 g7g5 h4h5 e6f7|1636|bB
00axT|3R4/8/8/5p2/8/3p3P/1k2rPP1/3K4 b - -|e2f2 d8d3 f2g2 d3d2 g2d2 d1d2|1636|A
0REpQ|rn6/ppp4p/3p2p1/7k/2P2Qb1/1P1B3P/P5PK/4q3 b - -|e1e5 h3g4 h5h4 g2g3|1636|b
0CbLE|R7/5pk1/2n4p/p7/Pb5P/2p3P1/2K1BP2/8 w - -|a8a6 c6d4 c2d3 c3c2|1636|gn
0K9j4|k7/8/3p4/1K1P4/5ppp/8/5PPP/8 w - -|b5c6 g4g3 f2g3 h4h3 g3f4 h3g2|1636|nz
0tRET|2r1rR2/1b2k1pp/p3p2B/1p2P3/8/PNqP2Q1/6PP/6K1 b - -|e8f8 g3g7 f8f7 h6g5 e7e8 g7g8 e8d7 g8f7 d7c6 f7e6 c6c7 e6d6|1636|co
1g33m|4r3/2p3kp/5pp1/p1p5/P1Q5/1P1rqPP1/5R1P/2R3K1 w - -|c4c5 d3d1 c1d1 e3c5|1636|o
12Xq3|8/1p6/p7/4pQ2/8/2P3P1/PPK3k1/4q3 w - -|c2d3 e1b1 d3d2 b1f5|1637|iC
0Bq6o|6k1/pQ3p1p/2p2pp1/2q5/1P6/5P1P/P4P2/6K1 b - -|c5b6 b7b6 a7b6 a2a4 g8f8 a4a5 f8e7 a5a6|1637|uC
0eEpL|7r/4N1pp/p5bk/4R3/8/1P5P/P7/3rR1K1 b - -|h8d8 e7g8 d8g8 e1d1|1638|o
0E5BE|4r1k1/p4pb1/6p1/1pB5/1P6/P2r2Pp/2Q1KPqP/1R2R3 w - -|e2d3 g2d5 c5d4 d5d4|1638|b
1BNF1|8/2p1k1pp/2p1b3/1pQ1p3/p3P1q1/P7/1P3P1K/3R4 b - -|e7f6 c5f8 e6f7 f8d8 f6g6 d1g1 g4g1 h2g1|1638|h
0BlAf|4R3/p4k2/Pp3pp1/3p3Q/8/8/q4rPP/1R4K1 w - -|h5h8 f2g2 g1h1 g2h2 h8h2 a2b1|1638|g
0XQTh|8/1p4b1/p5P1/B2k1p2/P7/1P1K4/8/8 w - -|a5c3 g7c3 d3c3 d5e6 g6g7 e6f7 g7g8r f7g8|1639|B
0NUfg|8/7p/p2p1k2/4nP2/2P1BR2/1P1p3r/P7/4K3 w - -|f4f2 h3e3 e1d2 e3e4|1639|g
1Jbzy|6r1/8/4R3/3k4/2n5/1Bp5/P3K1r1/2R5 w - -|e2d3 g8g3 e6e3 g3e3|1639|b
1iQB5|1r4k1/1rq2p2/3P1Qpp/2p5/2P5/3B2P1/5PKP/4R3 b - -|c7d7 e1e7 d7c6 d3e4 b7e7 e4c6|1639|v
0Ttnf|4r1k1/1pp1rpp1/p2pb3/8/4PNn1/3B4/PPP4P/1K3RR1 b - -|d6d5 f4e6 e7e6 g1g4|1640|k
0Y3it|3Q4/1q6/k1p5/Pp6/1K6/P7/8/8 w - -|a3a4 b5a4 b4a4 b7b5 a4a3 b5a5 d8a5 a6a5 a3b3 a5b5|1640|jopvwC
1SxWa|7R/p7/6pR/6k1/5p2/6q1/6P1/7K b - -|f4f3 h6g6 g5g6 h8g8 g6f6 g8g3|1640|impC
0TiX1|7k/p2r1Qb1/1p3n1p/2p1B1p1/8/2q4P/P4PP1/3RR1K1 w - -|d1d7 c3e1 g1h2 e1e5 g2g3 f6d7|1640|fg
1btQD|r3kb1r/3qpppp/3P1n2/2p5/1n1N4/5Q1P/PPP3P1/R1B1K2R b KQkq -|c5d4 f3a8 d7d8 a8a4|1640|f
0o247|2rr2k1/4ppbp/N1p3p1/2P1P3/5B2/1b5P/1P3PP1/2R1R1K1 w - -|a6b4 d8d4 b4c6 c8c6|1640|g
0vYtn|8/8/4p1p1/1p1k4/1P1P1K2/P2R1P2/4r3/8 w - -|d3e3 g6g5 f4g3 e2e3|1640|oA
0A5sQ|r4rk1/p1pp2p1/1pn1p3/4q1R1/2P4Q/5P2/PP5P/R6K b - -|e5f4 g5g7 g8g7 a1g1 g7f7 h4f4|1641|mpsy
17sw1|rn3rk1/pp2qp1p/6p1/2pR4/5Q2/8/PPP1NnPP/2K2BN1 b - -|f2e4 d5e5 e7f6 e5e4|1641|s
1Gs0P|r2r2k1/5pp1/3p2bp/1p1Pp1q1/p1p1P1P1/P1P2P1P/1PBN2Q1/5RK1 b - -|f7f6 f3f4 e5f4 d2f3 g5e5 f3e5|1642|l
0BTl3|3rk2r/1Bq2p2/p3pn2/Pp2n3/8/1NN1bQ2/1PP2BP1/R4RK1 w k -|f3f6 e5f3 g2f3 c7h2|1642|bmqy
02woL|6k1/Q5p1/3rb2p/8/8/2P2qN1/PP3P1P/5RK1 w - -|a7b8 g8h7 b8d6 e6h3 d6d5 f3d5|1642|mv
12inZ|r1b1r1k1/pppp1p1p/5qp1/3P4/8/1Pb2BP1/P2BNP1P/R2QK2R w KQ -|d2c3 f6c3 e1f1 c3f3|1642|h
17178|2kr1b1r/ppp2pp1/2n1pnp1/8/1P1P4/P3BPN1/2P1NKPq/R2Q1R2 b - -|f8d6 f1h1 d6g3 e2g3 h2h1 g3h1|1643|l
0wq7X|8/5n2/6P1/3k3P/5K2/8/8/8 b - -|f7h6 f4g5 h6g8 h5h6 g8h6 g5h6|1643|B
1TaDD|5r1k/bb2N1p1/p7/8/1p4P1/7P/PP1R1P2/6K1 b - -|a6a5 e7g6 h8g8 g6f8 g8f8 d2d7|1643|g
13feh|2k1rr2/pp6/2b1p2p/q5p1/Pn1PQ3/2R3PP/5PB1/1R4K1 b - -|b4a6 c3c6 b7c6 e4c6 a5c7 c6a6|1643|o
0iuiO|r5k1/ppp5/2n4p/5Npb/8/3B4/PPP3P1/5RK1 b - -|g8h7 f5g3 h5g6 f1f7 h7g8 d3g6|1644|hjoq
0IVFa|8/1p4rk/p1pRQ1p1/8/P3Pbp1/1P3p1P/2P2N2/q2B2K1 w - -|e6g4 f4d6 g4h4 h7g8 h4d8 d6f8|1644|fhv
14BF5|5rk1/5p1p/8/5Q2/1nP1p3/4Pp2/Pr2qPPP/4RK1R w - -|e1e2 f3e2 f1e1 b4d3|1644|bn
18SmH|8/1p1k2Q1/p1r1b3/1PPp4/P3p2n/4P1p1/1B4Bq/5K2 b - -|d7c8 g7f8 c8d7 b5c6 b7c6 f8d6 d7e8 d6e6|1644|o
0V8Z2|6rk/5Qpp/p2p4/1p6/3B1R2/P6P/1Pr3PK/4q3 b - -|c2c1 f7g7 g8g7 f4f8|1645|bhmq
0xim3|r4r1k/pQ3Npp/1np3q1/8/8/1B3P1P/PP2n1P1/3R3K b - -|f8f7 b7a8 b6a8 d1d8 f7f8 d8f8|1645|cdgm
03VxU|7Q/pp3k2/8/3pn1p1/3P4/6PK/PP2q2P/8 w - -|d4e5 g5g4 h3h4 e2h2 h4g4 h2h8|1645|ioC
0elA9|3r1rk1/1b2bp2/pqn1N1B1/1p2P3/1P4Q1/P7/5PPP/R2R2K1 b - -|c6e5 g6h7 g8h8 g4g7|1645|bjy
1a98x|2kr3r/2pq1nbp/p1n5/1p1Nppp1/3P1pbP/PBQ2N2/1PPB2P1/2KR3R b - -|e5d4 c3c6 d7c6 d5e7 c8d7 e7c6|1645|gmp
0N9bF|1k1r4/pp3ppp/2p5/2b5/4Q3/1Pq4P/PBPr1PP1/2K2B1R w - -|b2c3 c5a3 c3b2 d2d1|1645|bh
0wTQw|2k3r1/2n5/4p1q1/8/Q4b2/3P4/PP3P1P/2R2K2 w - -|a4f4 g6d3 f1e1 g8g1|1646|b
1OYBq|r6k/ppq4N/2p1b1Q1/4Pp2/4p3/2P1B3/PP3PK1/R7 b - -|c7h7 a1h1 h7h1 g2h1|1646|h
1BvoE|r1b1kb1r/1p1n1pp1/p2p1B2/4pN1p/4PP2/2N2Q2/PPP3PP/2KR1Bq1 b kq -|d7f6 f1b5 a6b5 d1g1|1646|j
1fNLI|r4rk1/pp3ppp/2n1pn2/3p4/3P4/P1N2B1P/1qPQ1PP1/R3R1K1 b - -|a8c8 e1b1 b2a1 b1a1|1647|l
0pAyD|r1b1k2r/pp1pnppp/1q6/1Pb1p3/2PnP3/5P2/1B1P2PP/RN1QKBNR w KQkq -|g1e2 d4f3 g2f3 c5f2|1647|bmq
1DDGt|4k3/1pQq1pp1/p2P3p/Pp2P3/1P5P/8/6P1/6K1 w - -|g1f2 d7c7 d6c7 e8d7 c7c8q d7c8|1647|C
0nyik|8/3bk3/3p1p2/1p5p/1P1KP1P1/4P3/6P1/3B4 b - -|d7g4 d1g4 h5g4 d4d5 e7d7 g2g3|1648|vwB
1juUh|8/1p6/6K1/P7/4p3/5k2/8/8 b - -|b7b6 a5a6 e4e3 a6a7 f3f2 a7a8q|1648|nz
0CpyF|1r4k1/p4r1p/3NR1p1/2pQ4/1q6/1P6/P4PPP/b5K1 b - -|b8d8 e6e8 d8e8 d5f7 g8h8 f7e8|1648|gjp
1lkS1|r1bq2nr/pppp2p1/3k3p/2b1nQ2/4PP2/3P4/PPP3PP/RNB1K2R b KQ -|d8f6 f4e5 f6e5 c1f4 e5f4 f5f4|1649|gh
1R8HJ|5nk1/5pbp/Q5p1/3pp3/P7/3BKN2/r4nPP/1R6 w - -|d3e2 f2g4 e3d3 e5e4|1649|b
1Qq5e|8/1kP5/1P6/8/8/5B1P/3K1b2/1q6 b - -|b7c8 f3g4 c8b7 c7c8q b7b6 c8b8|1650|ny
1NnHT|r1bqr1k1/ppp2pb1/2n2nQ1/3N4/2B5/5N2/PPP2PPP/R3R1K1 b - -|f7g6 d5f6 g8h8 e1e8 d8e8 f6e8|1650|gjy
0tCfa|8/p2R4/q3r1k1/4Bp1p/3p1P2/7P/6P1/2R4K b - -|e6c6 c1c6 a6c6 d7d6 c6d6 e5d6|1650|g
1MegZ|r1b1kb1r/pppn1ppp/2n5/4P1N1/Q1B2Bq1/8/PP3PPP/RN2K2R b KQkq -|c6d4 c4f7 e8d8 a4d4|1651|jx
1OT6x|4r3/1p3p1k/p4qp1/P6p/3Rp3/2P1Q1R1/1P4K1/8 w - -|d4e4 f6c6 g3f3 e8e4 f3f7 h7g8|1651|r
1VN7a|r6k/1R4b1/3p4/pP1Pp1p1/P3P3/3Q1p2/5Pn1/2R1KNq1 w - -|e1d2 g1f2 d2c3 a8c8 c3b3 c8c1|1651|iy
1EW7B|2k2r2/1p6/p1p5/8/3R4/2P1P2r/PP3p2/3R1K2 w - -|d4f4 f8f4 e3f4 h3h1 f1f2 h1d1|1651|iyA
1TU1r|2r5/5k2/3K1p2/2PN2pp/7P/5bP1/8/2R5 w - -|c5c6 c8d8 d6c7 d8d5|1652|io
09Qv5|5rk1/5ppp/p6b/1p1N1Q2/4P2q/8/PPPr4/1K4R1 b - -|h4f2 d5f6 g8h8 f5h7|1653|bh
17jGE|2kr4/ppp3p1/2nr4/5p1p/6bP/1N3NP1/PPq3B1/R3QK1R w - -|e1c3 d6d1 a1d1 d8d1 f3e1 c2e2|1653|y
1QTqH|8/8/7p/1p2k3/1Pp5/2P1K2P/8/8 w - -|h3h4 h6h5 e3f3 e5f5|1654|uvwz
1bYOb|5rk1/1p4p1/4p2p/pq2Pp2/1bpP3P/2R1PNP1/1K2Q3/2R5 w - -|e2c4 b4c3 b2c3 b5c4 c3c4 f8c8 c4b5 c8c1|1654|ijpry
0LZZv|1b6/p4k2/P3p3/3p1pQN/2p1qP2/4P1P1/4nK2/7R b - -|e4h1 g5g7 f7e8 h5f6 e8d8 g7d7|1654|c
1H1ua|R7/8/8/3p1k2/2bK4/2P5/p7/8 w - -|a8a5 f5f4 a5a3 f4f3|1654|v
00WqT|r4r2/1ppb1p2/p2p2pk/5P2/4P3/2PBB1R1/PKP2P1q/8 b - -|h6h5 d3e2 h5h4 e3g5|1655|b
1FZT6|r4k2/1p3pb1/pB1p1q1n/4n2p/2R4P/3B1P2/PP1Q4/1K2R3 w - -|b6d4 e5c4 d3c4 f6d4 d2d4 g7d4|1655|j
0cvh7|N4rk1/5ppp/p7/1p1Qn3/8/1B2P1Pb/PP3q2/R1B1R2K w - -|d5d2 h3g2 h1h2 e5f3|1655|b
1c8u7|rn3rk1/p1p2ppp/1p1bp3/5b2/2PPp3/P3P1Pq/1PQNBP1P/R1B2RK1 w - -|f2f4 e4f3 e2f3 f5c2|1655|j
1kfQF|3r2k1/3rqpp1/p2Nb2p/1p2P3/2pR4/P4Q1P/1P3PP1/4R1K1 b - -|f7f6 e5f6 e7f6 f3f6 g7f6 e1e6|1656|k
1X6KE|6rk/p1p2p2/3pb3/2p5/4B2q/2P1Q1P1/P1P2K2/R7 b - -|h4h2 e4g2 h8g7 a1h1 h2h1 g2h1|1656|lv
1jUpY|r1bqkbnr/ppp1pppp/2n5/1N6/2B5/5N2/P1PP1PPP/1RBQK2R b Kkq -|c8g4 c4f7 e8f7 f3g5 f7e8 d1g4|1657|jmpx
0woTR|4q3/p2N1pk1/1p1Q2pp/2p3n1/8/4P3/P4PPP/6K1 b - -|e8e4 d6f8 g7h7 d7f6|1657|b
0RlUH|3R4/2p2ppk/1pP2rb1/pB5p/P3n3/4QNqP/2P3P1/2B3K1 w - -|e3e4 g6e4 f3g5 h7g6 g5e4 g3e1|1658|f
1M7fs|8/P7/4B3/6p1/5k1p/3pbP1P/2r3P1/R2K4 b - -|c2g2 a1a4 f4e5 a4e4 e5d6 e4e3|1658|g
0fkIX|3rk2r/p1p5/2p1qp1b/8/3p1P2/8/PPPQB1PP/R3K2R w KQk -|e1c1 e6a2 e2h5 e8f8|1658|v
0WP7Q|r1br2k1/1p1qbppp/p1n1pn2/2p5/P1NP4/2P2N2/1P2BPPP/R1BQ1RK1 b - -|c5d4 c4b6 d7e8 b6a8|1658|g
1FvJL|6R1/8/6P1/4r3/4k3/8/p7/K7 b - -|e5g5 g6g7 g5g1 a1a2|1658|nA
0cogD|1r4k1/1rq2pp1/3p3p/p4Q2/3PP3/4R2P/5PP1/R5K1 w - -|a1a5 b7b1 g1h2 d6d5 f5e5 c7a5|1659|js
1JBSj|6rk/2PR2p1/1p1P3p/1n6/p7/5P1P/6P1/6K1 b - -|b5c7 d6c7 a4a3 d7d8 a3a2 d8g8|1659|fn
1bHSP|3q1k1r/4ppbp/6p1/1Q6/8/3p4/P1P2PPP/R3KB1R w KQ -|a1d1 g7c3 d1d2 d3c2|1659|hn
07Jg5|3r1rk1/pppb1pb1/6pp/2qNp3/3nP3/P1PP2P1/1P4BP/R1BQ1RK1 b - -|d4b3 c1e3 c5d6 d1b3|1659|v
0FHYg|7k/p5pp/2p5/2p5/2B1P3/2B1b1Pb/PP3r1P/R6K w - -|a1e1 h3g2 h1g1 f2e2|1659|bj
1QIMT|1r4k1/4Qp2/1q1p2pp/3P1P2/p5n1/P7/1PB3PP/1R2R1K1 w - -|g1h1 g4f2 h1g1 f2h3 g1h1 b6g1 e1g1 h3f2|1660|cejmy
0OEiy|5r2/7P/6k1/4r3/6K1/8/2R5/7R w - -|h7h8q e5g5 g4h4 f8h8|1660|bsC
1iUmo|5rk1/p1p2ppb/2p4p/4p3/1PP2qPb/P6P/1B2QP2/R3K2R w KQ -|b2c1 h4f2 e2f2 f4e4 c1e3 e4h1|1660|gmx
0SGMO|8/1R6/8/7P/8/8/1pkr1PK1/8 w - -|g2g3 d2d3 g3g2 d3b3|1660|A
0PbuS|r1bqkb1r/1pp4p/p3pn2/3NQ1p1/3P4/6P1/PPP2PBP/R3K2R b KQkq -|f8g7 d5c7 e8f7 c7a8|1660|g
0JZyC|8/5p2/2k1p2p/p1p3p1/K1P1P1P1/5P1P/8/8 b - -|c6d6 a4a5 d6e5 a5b5 e5d4 e4e5 d4e5 b5c5|1661|ouwz
1fzmf|r1b1k1nr/ppp2ppp/3p4/2bNq3/3pP1Q1/3B4/PPPP1PPP/R1B1K2R w KQkq -|d5c7 e8d8 g4f3 d8c7|1661|v
06pJP|r7/pp1n1kp1/2p5/3pp1B1/8/2PP3b/PP2PPBq/R2Q1K2 w - -|g2h3 h2h1|1661|a
1ca8a|r2q1rk1/1b1p2p1/n1p3P1/1p6/p2P4/8/PP3PP1/RN1QK2R b KQ -|d8f6 h1h8 g8h8 d1h5 h8g8 h5h7|1661|cmpy
1Nren|3qr1k1/1pp3pp/3pb1nr/p1b1Pp2/2P2P2/2B3N1/PP2B1PP/R2Q1R1K w - -|e5d6 h6h2 h1h2 d8h4|1661|bmpy
01ctt|8/ppp1kpp1/3b3p/3pn2b/3P1B2/2P4P/PPBN1PP1/5K2 b - -|e5g6 f4d6 e7d6 g2g4 g6f4 g4h5|1662|l
1WgWV|8/R5R1/4K1p1/P5k1/4r3/r7/5P2/8 w - -|e6f7 a3f3 f7g8 e4e8 g8h7 f3h3|1662|cA
0OWYA|r4rk1/2p3bR/p2p4/1p1PpqN1/2P2B2/8/PP1Q4/2K1R3 b - -|f5f4 h7g7 g8g7 g5e6|1662|mp
0KNwr|7k/p2Br1p1/1q5p/8/5Q2/8/PP2RpPP/6K1 w - -|f4f2 e7e2 f2b6 a7b6|1662|h
1OXUA|r1bqkb1r/pp2pp1p/3p1np1/4P3/2BQ4/2P5/PP3PPP/RNB1K2R b KQkq -|d6e5 c4f7 e8f7 d4d8|1663|ox
0ZgWo|8/8/3k4/3p2p1/8/4K1P1/8/1B2n3 b - -|d6e5 e3f2 e1f3 f2f3|1663|l
0EL47|8/8/3P4/2P5/1K6/3r4/8/6k1 b - -|d3d1 b4b5 g1f2 b5c6|1663|vA
05jkz|8/8/8/8/3p4/3k1P2/1K6/8 w - -|b2c1 d3e2 c1c2 d4d3|1663|z
0wOfW|rn1k3r/pp1b1ppp/4pn2/qNQ1N3/3P1P2/6P1/P4P1P/1R3K1R b - -|b8a6 e5f7 d8e8 b5d6|1663|g
1abeH|1k6/1p4P1/p7/2Q5/5P2/PP6/1KPrq3/8 b - -|d2d8 c5f8 e2d2 g7g8q d8f8 g8f8|1663|n
00LNH|1k2r3/pp2r2p/2pqbpp1/3n4/2BP1p2/5N1P/PPQB1PP1/1K1RR3 w - -|c4b3 e6f5 c2f5 g6f5|1663|h
1Z1OE|6k1/1Nn5/2P5/8/2K2ppp/8/5PPP/8 w - -|c4c5 g4g3 h2g3 f4f3 g2f3 h4h3|1664|mB
1DSw1|8/B2R1pkp/b7/2p1r1p1/4p1P1/1Bb1K3/P1P2P1P/8 b - -|c3d4 d7d4 c5d4 a7d4|1665|ht
0Z1IL|r1bqkb1r/1pppnppp/p5n1/3NP3/2BP4/1Q6/PPP2PPP/R1B1K2R b KQkq -|b7b5 d5f6 g7f6 c4f7|1665|bjmx
0Dhm5|8/p7/P1p3p1/2p2p1p/3k1P1P/1Pp2KP1/2P5/8 b - -|c5c4 b3b4 d4d5 f3e3 d5e6 e3d4 e6d6 d4c4|1665|uwz
135oP|8/8/2p2kP1/2p5/2K2n1N/3P4/8/8 b - -|f4g6 h4g6 f6g6 c4c5 g6f5 c5c6 f5e5 c6c5|1666|vB
1AH4i|8/8/8/6pk/7r/4K3/8/7R w - -|h1h4 h5h4 e3f3 h4h3|1666|v
0yiCe|8/8/8/p7/2N3p1/1P3k1p/P4P2/6K1 w - -|c4a5 h3h2 g1h2 f3f2 a5c4 g4g3 h2h3 g3g2|1666|noB
1XXRM|1r5k/4Npbp/3p2p1/2qQ4/2nRP3/5P1P/5BP1/6K1 w - -|d4c4 b8b1 g1h2 g7e5 d5e5 c5e5|1667|t
0C9sV|r2qk1r1/1b3p2/p1pp4/1p2pP1Q/4P2b/1BNP2Pp/PPP2R2/6K1 b q -|d8g5 h5f7 e8d8 f7g8 g5g8 b3g8|1667|gx
0mzRP|8/8/2R2kp1/1p6/pr2P3/5K2/3r4/6R1 b - -|f6e5 g1g5 e5d4 g5d5|1667|bA
1Mq3j|8/p7/1p3k2/7p/1PP5/6K1/P7/8 w - -|g3h4 f6e5 a2a4 e5d4 c4c5 b6c5|1667|z
052aq|r7/2k3p1/1np1p2p/1p2p3/1P2P3/1R2N2P/1K1R1PP1/r1N5 w - -|c1d3 a8a2 b2c3 b6a4|1667|b
1aNjn|r4r2/ppp4Q/3p1k2/3q1PP1/4b3/8/PP5P/5RK1 b - -|f6e5 h7g7 f8f6 g7f6|1667|b
1abOa|8/4r1k1/1pPq1ppp/p2Pn3/2P5/5B1P/P2Q1PP1/1R4K1 w - -|b1b6 e5c4 d2c3 c4b6|1667|g
1HuXj|8/4r1pp/p4k2/1p3b2/5R2/KP6/P1r4P/5BR1 b - -|a6a5 f4f5 f6f5 f1d3|1667|mp
1P4i3|8/2p1k3/1p1pPb2/p5P1/P1P1Q3/8/q1KB4/8 w - -|c2d3 a2b1 d3e3 f6g5|1669|s
1cETo|8/8/2p1k3/6p1/1P2KP1p/7P/8/8 b - -|e6f6 f4g5 f6g5 e4e5|1669|vwz
1fkdg|8/1pN3pp/p4p2/8/4kB2/8/r7/4KR2 w - -|c7e6 a2a1 e1f2 a1f1 f2f1 e4f5 e6g7 f5f4|1669|y
1LmB8|8/3q4/3bkpQ1/4p3/2r5/7P/P4PP1/3R1K2 b - -|d7e7 g6g8 e7f7 d1d6 e6d6 g8f7|1669|o
0nX5G|4Q3/p1q4k/2p2ppN/3p3p/2n2PPP/2P3K1/PP6/8 b - -|h7h6 e8h8 c7h7 g4g5 f6g5 f4g5|1669|c
11SsH|2r2rk1/ppb2p1p/3qp3/8/1P1BPnp1/PQ6/5PPP/R3RBK1 w - -|d4c5 f4e2 f1e2 d6h2 g1f1 h2h1|1669|cjmy
1FUUI|r1bqk2r/pp1n1ppp/3Q1n2/4p1B1/2B1P3/8/PPP2PPP/RN2K2R b KQkq -|f6e4 c4f7 e8f7 d6d5 f7g6 g5d8|1670|mpx
0Wsl6|r1b2rk1/2Bq1ppp/p4b2/1ppp1P2/8/3P2QP/PPP1N1P1/R4RK1 w - -|c7e5 f6e5 g3e5 f8e8 e5g3 e8e2 f5f6 g7g6|1670|iv
0fMlb|2k5/pRp3pp/2Bb1p2/3p1q2/Q2P4/2P4P/P1b2PP1/2B1rNK1 w - -|a4a7 e1f1 g1f1 f5d3 f1e1 d3d1|1670|cmpy
1IAwo|8/R5P1/1P3p2/4pP2/2k3r1/7p/3K4/8 b - -|h3h2 a7a4 c4b5 a4g4 h2h1q g7g8q|1670|inA
1EMzW|1r3r1k/1p2Npbp/p2p2p1/2n5/2PNn1q1/1P2P1Pb/PB1Q1P1P/2RR2KB w - -|d2e2 g4e2 d4e2 g7b2|1672|k
0j8sa|r2qkb1r/ppp3p1/4bn1p/4pp2/1PP5/2N1P3/PB2BPPP/R2QK2R b KQkq -|f8b4 d1a4 c7c6 a4b4|1672|g
13aZ2|r4rk1/p2nqppp/8/2p2b2/8/Q3PP2/PP4PP/R1B1KB1R w KQ -|f1c4 e7h4 g2g3 h4c4|1672|g
1d975|6k1/6pp/p1bN4/8/8/4BP1P/PPKR2nr/8 w - -|e3g1 g2e1 c2d1 h2d2 d1d2 e1f3|1672|jp
0bUbY|r1b1k2r/1p3pR1/p3p2p/3p3Q/5q1P/2PB4/PP3P2/R3K3 b Qkq -|c8d7 g7f7 f4f7 d3g6 f7g6 h5g6|1673|hmx
00Qqp|6k1/8/p3P1p1/8/8/2P3PP/1r5r/R3RK2 w - -|e6e7 h2h1|1673|aA
1QaLI|r2q4/1b3Pk1/p2p2n1/1pp5/8/1B1PQ1P1/PPP3pK/R4R2 w - -|f1f5 d8h8 h2g1 h8h1 g1f2 h1a1|1673|i
1W0qL|1R6/8/8/8/8/1k1K4/8/r7 b - -|b3a2 d3c2 a2a3 b8a8 a3b4 a8a1|1674|iA
14RTI|5rk1/p3R1pp/Q1p1p3/P1P1P3/6P1/3bB2P/8/3q1BK1 w - -|e7g7 g8g7 a6d3 d1d3 f1d3 f8f3|1674|f
1TsPf|1k5r/p1p3pp/1pq5/4P3/5n2/2PQ1P2/P6P/1R2R1K1 w - -|d3e3 c6g6 g1f1 g6g2|1675|b
1Tu3l|1k1r3r/pp4bp/2pN2p1/2P5/3P2q1/1PQ1R3/P5PP/R5K1 w - -|e3e4 g4e4 d6e4 g7d4 c3d4 d8d4|1675|gm
0DsMJ|r4rk1/1pp3bp/p2p2pn/2P1p1n1/1P6/PN2P2q/1B2BP1N/2RQ1RK1 w - -|e2g4 h6g4 d1g4 g5f3 g4f3 f8f3|1676|y
1l9mT|r3r1k1/R1pq1pp1/2p2b1p/8/4p3/1PN2Q2/1PP2PPP/R5K1 w - -|c3e4 a8a7 a1a7 e8e4|1677|r
1HEYM|r2q3k/1p3QpR/p4b2/2pBp3/P7/8/1PP2PPP/6K1 b - -|h8h7 f7h5|1677|a
0Je8V|r4r1k/pN4pp/2p1b3/8/2P2Pnq/4P2P/PPnPQPB1/1RB1K2R w K -|e1f1 e6c4 d2d3 c4d3 h3g4 d3e2|1677|h
02qoc|4r2r/1R3pk1/4R3/5P2/2p5/2Pn1K2/7p/7N b - -|e8b8 e6g6 g7f8 b7b8|1678|hs
0SCl8|2r3k1/pq3pbp/6p1/2n1B2n/2P5/P1Qp4/BP1N1PPP/3R2K1 w - -|e5g7 h5f4 f2f3 f4e2 g1h1 e2c3|1678|g
1Jhzo|2k4r/ppp1rR2/3bq1p1/4p2p/3pB1P1/3P3P/PPP1P3/R4QK1 w - -|e4g6 e6g6 f7e7 d6e7 f1f5 g6f5|1679|f
1VS95|1r6/5Q2/p3p2p/3p2r1/P4pk1/5N2/4B1KP/2q5 b - -|c1e3 h2h3|1679|a
0dErd|5rk1/1R5p/2p1p2r/P4q2/2PP2p1/4P1P1/P4PQ1/4RK2 w - -|f1e2 f5c2 e2f1 h6h1 g2h1 c2f2|1679|cmo
0h0CE|rnbqkb1r/pp2pppp/2p2n2/6N1/8/3B4/PPP2PPP/RNBQ1K1R b kq -|h7h6 g5f7 e8f7 d3g6 f7g6 d1d8|1680|jmpx
0JcRo|8/8/8/3p4/3Kp1k1/1p6/8/2B5 w - -|d4d5 e4e3 c1e3 b3b2 e3d4 b2b1q|1680|nB
1jBSX|8/1R5p/6pk/8/3n1P2/pP6/4KP1P/8 w - -|e2d3 a3a2 b7a7 d4b3 a7a2 b3c1 d3e4 c1a2|1680|gny
1R1WJ|8/1p2qk2/8/p3pbp1/2QPn3/2P1K3/1P6/7R b - -|f7g6 c4g8 e7g7 g8e8 g7f7 h1h6 g6h6 e8f7|1681|o
0qkVG|r1b1k2r/pp2qpb1/4p2p/4P1p1/8/1QN3P1/PP2B1PP/R4RK1 b kq -|g7e5 b3b5 c8d7 b5e5|1682|g
0DR3L|5k1r/Q5p1/2p1q2p/5n2/3P3N/7K/P4PPP/R6R w - -|a1b1 f5e3 h4f5 e6f5 h3g3 f5g4|1682|cjy
1Zw5h|1k6/2p3pp/8/1Pp5/P3P3/3Q2PK/5q2/8 b - -|f2d4 d3d4 c5d4 h3g2|1683|vC
0kS8b|8/4bpp1/7p/Pk1p4/1B1P4/1K3P2/P4P1P/8 b - -|e7b4 a5a6 b5a6 b3b4|1684|oB
0oUPR|B5k1/5p1p/1q2b1p1/8/pr4P1/Q4P2/P6P/2KRR3 w - -|a8e4 b6c5 e4c2 b4b1 c1b1 c5a3|1684|hjy
1O9dN|r1q2rk1/ppb2p1p/1np2p2/8/3P2N1/P6P/1PQ2PP1/2R1R1K1 b - -|c7f4 g4f6 g8g7 f6h5|1684|y
0X4CL|2B1b3/4Pk1p/P4bp1/6B1/6P1/3p4/P6P/6K1 w - -|g5f6 d3d2 g1f2 d2d1q|1684|nB
08dao|2k3nb/1b6/p1nppq2/8/2P1PNp1/3p2P1/P2Q1PB1/2KR4 w - -|d2d3 f6b2|1685|a
0Xvpi|5r1k/3n1N1P/3p2p1/3P4/p4Q2/1bP5/4qPP1/R5K1 b - -|h8h7 f4h6 h7g8 h6g6|1685|bo
1ShrN|r1bq1rk1/ppp1np2/3b1n2/4p2P/3p4/3P2P1/PPP1PP2/R1QNKBNR b KQ -|c8f5 c1g5 g8h7 g5f6|1685|g
1NGDO|5k2/6p1/4p1Kp/p2pPp2/P2P1P1P/6P1/8/8 w - -|g6h5 f8f7 g3g4 g7g6 h5h6 f5g4 h6g5 g4g3 g5g4 g3g2|1686|nowz
07oTu|8/7p/5kp1/p1N2p2/Ppp5/5P1P/1P3P2/6K1 w - -|c5b7 c4c3 b2c3 b4b3 b7a5 b3b2|1686|mnB
0YDRD|8/6r1/8/P1R3P1/5p1P/3k3K/2p5/8 w - -|h4h5 g7g5 c5g5 c2c1q|1686|noA
1Ncpl|r1b1kb2/2q2pp1/p3P3/2p3P1/1p2P3/2N1B3/PPP5/2KR1Q2 b q -|b4c3 e6f7 c7f7 d1d8|1687|nx
1SQlJ|R7/1p5p/1k2p3/1b2q3/1Q6/P7/6PP/6K1 w - -|a3a4 e5e3 g1h1 e3c1 b4e1 c1e1|1687|cd
1TRaC|r5k1/pppn1ppp/7r/8/5N1q/1P2PBb1/PBPP2Q1/R4RK1 w - -|f3b7 g3h2 g1h1 h2f4|1687|jy
1c6WW|8/8/8/3p4/8/3k2P1/5KP1/8 w - -|f2e1 d3c2 e1e2 d5d4 g3g4 d4d3|1687|uz
1GSTd|8/2R2pkp/6p1/8/5R2/7P/1r3PPK/5r2 b - -|b2f2 c7f7 g7h6 f4f2|1688|rA
0FxIr|8/8/7p/p2k4/P1pp1P2/5K1P/2P5/8 b - -|d5e6 f3e4 d4d3 c2d3 c4c3 e4e3|1689|vz
1TvSi|3r3k/p3np1p/1p6/2p5/4pNB1/1Pq1P3/PRPr1P2/2K2QR1 w - -|f1h3 d2c2 b2c2 c3a1|1689|bm
0Eg30|3r2k1/3Prp2/1Q4p1/6p1/5b2/P3Bb2/1PBR1Pqp/1K2R3 b - -|e7d7 b6d8 d7d8 d2d8 g8g7 e3d4|1691|t
1C6wB|5rk1/3r2p1/p2Nn3/1p2P2Q/1PpP3q/P5P1/2R2n1K/8 w - -|h5h4 g7g5 h4h5 d7h7|1691|hq
1btfw|r3r3/ppp5/2kq2Q1/3pR3/8/2P1P3/PP3P2/R3K3 w Q -|g6e8 a8e8 e5e8 d6g6 e1c1 g6e8|1691|p
0yyPF|5rk1/p1p2pp1/5r1p/8/1Q2R2P/2P1Bq2/PP3P2/R5K1 w - -|e4f4 f6g6 g1f1 f3h1 f1e2 h1a1|1691|i
0ihPk|r4rk1/bppb1pp1/p2p1q1p/P2Pn3/1PB1P3/6Q1/1B1N1PPP/R4RK1 w - -|d2f3 e5f3 g3f3 f6b2|1691|j
06g3s|1Q1Rqk2/5pp1/1p6/p4PP1/P3r1K1/1P6/2P5/8 w - -|g4h5 g7g6 f5g6 f7g6 h5h6 e4h4|1693|c
1EWxc|3r3k/6pp/pp6/2p2q2/P2np3/6P1/1P1Q1PBP/4R1K1 w - -|g2e4 f5e4 e1e4 d4f3 g1g2 f3d2|1693|gm
0prd9|2r3k1/2rb1pp1/p6p/q2pPp2/3P4/1PN1PR1P/2RQ2P1/6K1 w - -|c3e2 a5a1 d2c1 a1c1 c2c1 c7c1|1694|t
0ATnP|8/1pp5/5p1p/P2p1k2/P2P1p2/2P2K1P/5P2/8 b - -|h6h5 h3h4 c7c6 a5a6 b7a6 a4a5 c6c5 d4c5|1694|uwz
1HV02|2k5/ppp4p/3r4/7Q/1P2p3/P1P1q1r1/6P1/5R1K b - -|g3g2 f1f8 d6d8 h5f5 c8b8 f8d8|1694|cdo
1eXpK|5rk1/b4ppp/p2Q1n2/Ppp2q2/1Pr5/2P4P/4R1PB/4R2K b - -|c5b4 d6f8 g8f8 h2d6 f8g8 e2e8 f6e8 e1e8|1694|cdmp
1YABf|r2k2nr/pppq2b1/5nQp/4P3/5R1P/2N5/PPP3P1/R5K1 b - -|f6e8 a1d1 d7d1 c3d1|1694|h
0Qvv9|r6r/1p5p/pk1p1q2/3P1b2/1R4Q1/3P3P/PP4P1/2R3K1 b - -|b6a7 b4b7 a7b7 g4b4 b7a7 c1c7|1694|cmp
0DY8b|2rr2k1/p4p1p/1p1q2p1/3B1b2/2P5/5Q1P/P1R2PP1/3R2K1 b - -|f5c2 d5f7 g8g7 d1d6|1695|j
0TD5k|2kr1r2/1p2b1p1/p6p/2p1Rb2/P1Bp1P2/2P4P/1P1B1KP1/R7 b - -|e7d6 e5f5 f8f5 c4e6 c8c7 e6f5|1695|gmp
1eDJp|r7/P3R3/2p5/8/5P2/2kp2PP/5K2/8 w - -|f2e1 c3c2 e1f2 d3d2|1695|nA
0Q8NC|8/8/7p/2r1k3/3p4/3R2P1/4KP2/8 b - -|c5c3 d3c3 d4c3 e2d3 c3c2 d3c2|1696|A
1Nibr|8/8/p1k2ppp/P7/2K2PP1/8/8/8 b - -|h6h5 f4f5 g6g5 g4h5|1696|z
0FKht|8/R7/1p6/PP4p1/7k/7r/5K2/8 b - -|b6a5 a7h7 h4g4 h7h3 g4h3 b5b6|1696|A
18N91|3r1rk1/pp4b1/2b5/4P3/4p1PN/2B2p1P/PP2Q3/4K2R w K -|e2f2 e4e3 f2e3 f3f2 e3f2 f8f2 e1f2 c6h1|1697|nxy
0XofW|8/8/7p/4K1p1/6Pk/5P2/8/8 b - -|h6h5 e5f5 h5g4 f3g4 h4h3 f5g5|1697|wz
0pwqH|1r2k2r/p1Qn1pp1/1p1b3p/3qp3/8/4B3/PP3PPP/RN3RK1 w k -|c7a7 b8a8 b1c3 d5c6 a7a8 c6a8|1697|l
0p6MO|r3rbk1/1p1n1ppp/2p1pqb1/3p4/3P2P1/pPn2NBP/P1N1PPB1/R1Q1R1K1 b - -|c3e4 g3h4 f6e7 h4e7|1697|l
1d0KD|1k2r3/p1q2p1p/4bPp1/2p5/8/Rp2BN1P/1P2NPP1/7K b - -|c5c4 e3f4 c7f4 e2f4|1697|h
0dDdi|r3r1k1/pp3pp1/6q1/1b3nNp/3p1Q1P/3P1R2/PP1N1PP1/R4K2 w - -|f4f5 g6f5 f3f5 b5d3 f1g1 d3f5|1698|gkp
1QEms|7k/pp5p/4R3/2p5/2P5/1K1PP1Q1/Pq3rPP/8 w - -|b3a4 b2b4|1698|a
0SUew|Q2k1b1r/3nq1p1/4p2p/1rp5/8/P7/1B3PPP/R2R2K1 b - -|b5b8 a8b8|1698|ah
0xQf3|3r2k1/pp1PR2R/5pp1/4n3/6r1/8/5K2/8 b - -|g8f8 e7e8 d8e8 h7h8 f8e7 d7e8q|1699|mny
0Ah7z|r4r2/1b2k3/p3p1q1/1pp3p1/6Q1/3P2R1/PPP3P1/4R1K1 b - -|f8f4 g4f4 g5f4 g3g6|1700|j
1DIta|r3kb1r/pp1b1ppp/2n1p1n1/q2pP3/B7/1QP1BN2/PP3PPP/RN2R1K1 b kq -|a7a6 e3b6 a5a4 b3a4|1701|l
0tHpV|2r1r3/1p1b1pkp/pq1p1np1/4p1Q1/P1n1P3/1BN2N1P/1PP2PP1/4RRK1 b - -|c4b2 g5f6 g7f6 c3d5 f6g7 d5b6|1701|gmp
1Ocpq|7k/4q1p1/3r1pQp/1p1P1B1P/2p5/6P1/1P3PK1/8 b - -|h8g8 g6h7 g8f7 f5g6 f7f8 h7h8|1701|c
0MW7S|8/p3Q1rk/1p6/8/2qP1B2/5b1P/PP2RP2/5K2 w - -|e7e5 f3e2 e5e2 g7g1 f1g1 c4e2|1701|o
0JUV3|4rn1k/pbq2p1p/1pp1r1p1/4N1Q1/2P1n3/1P4P1/PB1RPPBP/3R2K1 b - -|e4g5 e5f7 h8g8 f7h6|1701|bjy
1Qzwa|r2qk2r/pbp1bpp1/1pnp3p/4p2n/4P3/2PP1NB1/PP2BPPP/RN1Q1RK1 w kq -|f3e5 h5g3 e5c6 g3e2 d1e2 b7c6|1701|y
1HNHY|1r2R2k/8/p4q1p/8/P2P1P2/4Q3/4KP2/1r6 b - -|h8g7 e3g3 f6g6 e8e7 g7f8 g3g6|1701|o
01lcr|2r3k1/5p1p/4pnpP/Bb1p4/p2P3Q/q2BPP2/1rPK2P1/3R3R w - -|h4f6 a3d3 d2e1 d3e3|1701|bho
0my0o|6k1/p1p3pp/2pb4/3p4/3P2Q1/2Pq2P1/Pr1B3P/R5K1 b - -|d3d2 g4e6 g8f8 a1f1 d6f4 f1f4|1701|y
10uwU|2r3k1/1p3pp1/p4b1p/3n1N2/3R4/Pb3P2/1P1Q2PP/1B3qNK w - -|b1e4 c8c1 d2c1 f1c1|1701|u
01wIv|3r4/p5R1/8/2p2p1k/2K1rB2/2P2bR1/PP3P2/8 w - -|c4b3 f3d1 b3a3 e4a4|1702|b
1XX0O|r4r2/1b3pkp/pqnp1np1/1pp1p1Q1/4P2P/PBNP1N2/1PP2PP1/2KR3R b - -|h7h6 g5f6 g7f6 c3d5 f6g7 d5b6|1702|gmp
0nd6y|3r2k1/1p2Q1pp/1pqPRp2/8/8/6P1/PP5P/6K1 b - -|d8c8 d6d7 c6c1 e6e1|1702|nv
05lM6|2kr3r/pppq1p2/1b5p/3P2p1/4P2P/2N2PQ1/PPPK4/3R1B2 b - -|f7f6 f1h3 d7h3 g3h3|1702|h
05rIL|6k1/3q1pp1/7p/p2p4/P4P2/1r6/1P2Q1N1/1R5K w - -|e2d2 b3h3 h1g1 d7a7 d2f2 h3h1 g1h1 a7f2|1702|oy
0yF2g|5rk1/1Q3p1p/3p2pP/3Pb1P1/1P2p1q1/3n4/2R3P1/5RK1 b - -|g4g3 b7f7 f8f7 c2c8 f7f8 f1f8|1702|cm
1lrZe|8/5b2/8/2k5/1pp3PP/2B5/4KP2/8 w - -|c3e1 c4c3 e1c3 b4c3 e2d3 c5b4|1703|vB
0cTMy|6r1/8/8/r5pR/8/4k3/1KP2R2/8 w - -|f2g2 g8b8 b2c3 a5c5|1703|bA
0ipoR|2kr2r1/2p1qp2/p1p4p/2NpP3/3P1R1P/1QP4b/PP1Nn1P1/R5K1 w - -|g1h2 g8g2 h2h3 e2f4|1703|b
1gw6r|r1b1k2N/p1p3pp/2p5/4p3/5n1q/3P1Q2/PPP4P/RNB2K2 w q -|c1f4 c8h3 f1e2 h3g4|1703|h
0XXgu|8/6pp/3Pk3/2K1p3/6PP/8/8/8 b - -|e5e4 c5c6 e4e3 d6d7 e6e7 c6c7|1703|nvz
0dwrX|r4k1r/2p2ppp/p1Nqpn2/3p4/Q2P4/P1PbP1P1/1P3PP1/RN2K1R1 w Q -|b1d2 d3b5 a4c2 b5c6|1704|s
0IPDv|r1b1k2r/1p3ppp/pqn1pn2/2bp4/P7/2N1PN2/1PPB1PPP/R2QKB1R b KQkq -|b6b2 a1b1 b2a3 b1b3 a3b3 c2b3|1704|l
1Raed|8/8/P7/8/6k1/4pp2/6p1/1R4K1 w - -|a6a7 g4g3 b1f1 f3f2 f1f2 e3f2|1704|cnyA
03fUR|2r3k1/p2pqpp1/1p6/2r5/5Q2/P2P3R/1P4PP/5R1K b - -|c5g5 f4h4 f7f6 h4h8 g8f7 h8c8|1704|i
0wso3|8/8/1p6/8/1bRNk1p1/6P1/P3K3/6r1 b - -|b4c5 d4f3 e4d5 c4c5 d5c5 f3g1|1704|j
1KoR1|r1bq1rk1/ppp2ppp/2np4/2b3B1/2B5/2N2Q1P/PP3PP1/R3R1K1 b - -|d8g5 f3f7 f8f7 e1e8|1704|bhmy
05Syx|6r1/pp3prk/1bpp4/8/1P1Pn1q1/P2B2B1/3Q1PK1/R4R2 b - -|h7h8 f1h1 g7h7 h1h7 h8h7 a1h1|1705|hpy
03MWw|r1b3k1/pp4r1/2pqp1n1/5n1Q/3P2P1/7R/PPB2P1P/3R2K1 b - -|g6f4 h5e8 d6f8 h3h8 g8h8 e8f8|1706|opqy
0qZuB|8/p7/1p2k1pp/1P6/P3KP1P/8/8/8 w - -|e4e3 e6f5 e3f3 h6h5 f3e3 f5g4|1707|uwz
0GjFW|r1b1k1r1/p4pBp/1q6/2b1p3/2p5/1P3Q2/P1P2PPP/RN3RK1 b q -|g8g7 f3a8 b6b7 a8b7 c8b7 g2g3|1707|fhv
0yReJ|3qr1k1/p4pbp/1p1p2p1/3P4/4N1n1/1P2Q1P1/P4PBP/2R3K1 w - -|e3f4 g7h6 f4g4 h6c1|1707|i
1NV2J|8/p7/1p3pp1/1P1p3p/R2P1P1P/2r3k1/3K4/8 b - -|c3c4 a4c4 d5c4 d4d5 g3f4 d5d6|1707|uA
0GY2R|8/kpp5/p4P2/4p1Q1/2P3P1/1P2RK2/P2q2P1/6r1 w - -|g5e5 d2g2 f3f4 g2g4|1707|b
02Q8P|r2q1rk1/5p1R/ppb1p1p1/n7/P2P1B2/2PB4/5PPP/1R1Q2K1 b - -|g8h7 d1h5 h7g8 d3g6 f7g6 h5g6|1708|ho
0nh8l|4rr1k/pp4pp/3pBb2/1q1n4/3B4/1P3P2/P5PP/1R1QR1K1 w - -|e6d5 e8e1 d1e1 f6d4 g1h1 b5d5|1708|y
0Mspr|8/5ppp/R7/1r2p1k1/1P1p4/1n2PPP1/2r1NK1P/3R4 b - -|b5b4 h2h4 g5h5 g3g4 h5h4 d1h1 h4g5 h1h5|1708|c
1arg5|4k3/Q2b1p1p/4p3/3p4/4Pq2/1Bb5/1rPr4/2KR1R2 w - -|f1f4 b2b1 c1b1 d2d1 b1a2 d1a1|1708|cop
1fszy|5rk1/1p3ppp/1p1q4/2p5/2P2N2/P2P1rPP/1P2Q2K/6R1 b - -|d6c6 f4d5 f3f6 d5e7 g8h8 e7c6|1708|g
1Ut0u|6k1/2r1rpp1/3n2p1/1p1Pp3/3qP3/1B4QP/1P2R1P1/5R1K b - -|d6e4 e2e4 d4e4 d5d6|1709|m
1UpY6|B5k1/5pp1/p6p/1pp5/8/P1PPQ2P/1R4PK/4rq2 w - -|e3f3 f1g1 h2g3 e1e3 b2e2 e3f3|1709|h
0G2eZ|r1b1k2r/p2p1ppp/2p5/4p3/2B5/2P3P1/P1PKQ2P/R1B4q b kq -|e8g8 c1b2 h1a1 b2a1|1710|lu
158Vu|3rr1k1/p1p2ppp/1pn5/8/4nP2/1P3b1P/PBPP2P1/R2K1BR1 w - -|g2f3 e4f2 d1c1 e8e1|1710|b
05Sv2|5q1k/1p4p1/p1p2r1p/6b1/3PQ3/1BP5/P5PP/4R1K1 w - -|e4e8 f6f1 e1f1 f8e8|1710|o
08h7Y|3q1rk1/r1p3pp/pp2ppn1/8/3N4/2P1Q3/PP3PPP/R4RK1 b - -|d8e7 d4c6 e7d7 c6a7|1710|g
0U0O9|8/8/8/5Rp1/8/4rPK1/4k3/8 b - -|e2f1 f5g5 f1e2 g5f5|1710|vA
0k9uj|8/2r2rk1/5qp1/P6p/1N2R1p1/1Q4P1/5P1P/4R1K1 w - -|b4d5 f6f2 g1h1 c7c2 b3c2 f2c2|1710|u
0EVtf|r3q2k/ppp1N1p1/4Q2R/3p4/4b3/8/PP4P1/K7 b - -|g7h6 e6h6 e4h7 h6f6|1710|b
1L2qD|2r5/1p2k1p1/p2bp2p/1n1p3P/1P1P4/P1nK1N2/1B3PP1/2R5 b - -|b5a3 b2a3 c8c7 c1c3 c7c3 d3c3|1711|f
0hOB7|8/pp3p2/3k1Pp1/3Pp1P1/B1p1K2p/P1P5/1P6/8 w - -|a4e8 h4h3 e4f3 e5e4 f3g3 e4e3|1711|B
0OdF3|8/3k1p2/p3p2P/3p4/2pP3K/1pP1PB2/1P6/1b6 b - -|a6a5 e3e4 d5e4 h6h7 e4f3 h7h8q|1712|nB
04kFZ|r2qr1k1/ppp2p1p/5pPB/8/6Q1/2Pp4/P1B3PP/bN3K1R b - -|d3c2 g6h7 g8h7 g4g7|1712|bjnpy
1UGSQ|r1b1rk2/pp3p1p/5npQ/2qp3P/P1P5/1P3BR1/5PP1/R5K1 b - -|f8g8 h5g6 f7g6 g3g6 h7g6 h6g6 g8h8 g6f6|1712|gm
1Li1h|r3r1k1/5pbp/Q1R3p1/4Pb2/5P2/4B3/PPPR2P1/2KNq3 w - -|a6e2 a8a2 c1b1 e8a8|1712|v
0w8XK|8/pp2ppkp/1qprbrp1/4Q3/2P3P1/1P3B2/P3R2P/5R1K b - -|g7g8 c4c5 b6b5 c5d6 b5e5 e2e5|1712|g
03lYP|2r2k1r/pp1Q1ppp/2n3q1/1B6/8/8/PP3PPP/4R1K1 b - -|c8d8 d7d8 c6d8 e1e8|1713|bm
0ZmqD|1r2r3/1p4k1/p1q1b3/5p2/8/2Q3P1/PP3KP1/7R b - -|g7f8 c3f6 e6f7 h1h8|1713|bh
02Jjx|2r3k1/p4p2/1p2p2P/6QP/2r1P3/2q5/P7/1K1R3R b - -|g8f8 d1d8 c8d8 g5d8|1713|b
0FMoq|4rkr1/5pnp/4b1pB/2R3Q1/2p3P1/2P5/B1P4q/4RK2 w - -|a2c4 e6c4 c5c4 h2h1 f1f2 h1e1|1713|y
0UChs|6k1/5p1p/p5p1/1p1Q1nn1/1P2P3/PN4P1/1Br4K/1R3R2 w - -|f1f2 c2f2 h2g1 g5h3 g1h1 f5g3|1713|cf
15HlY|R7/5ppk/4p3/3p2P1/P2P4/6R1/5KP1/3rr3 b - -|e1e4 g5g6 f7g6 g3h3 e4h4 h3h4|1713|cA
1Qfbs|r7/ppp1k1pp/2n5/3Qp3/6P1/2N1q1P1/PPP1Br2/3RK3 b - -|a8d8 d5d8 c6d8 c3d5 e7e8 d5e3|1714|gmy
1gFca|7k/8/2R5/p4pN1/5r2/1Pb5/8/2K5 b - -|c3b4 c6c8 h8g7 g5e6 g7f6 e6f4|1714|gy
17yn0|8/4k3/5R2/1K4p1/1P3Pr1/8/8/8 w - -|f4g5 g4g5 b5c6 e7f6 b4b5 f6e7|1714|vA
1EIHj|r2q1rk1/pp4bp/2p3p1/3p4/P2P4/1P2PR1P/6P1/R1BQ2K1 b - -|d8e7 c1a3 e7d7 a3f8|1714|i
0n2Wp|1k6/8/8/1P2R1P1/P4p2/5P2/1r4rK/R7 w - -|h2h3 g2g3 h3h4 b2h2|1714|bA
1Ytu3|r3kb2/pPp2pp1/5q2/5b2/2P1p3/P2pPK2/1B1P2Pr/R2Q1BNR w q -|f3f2 f6h4|1714|a
0CAGo|4k2r/p2b1ppp/1p2p3/4b3/3PqBP1/1QP5/P1P4P/R4RK1 w k -|d4e5 d7c6 g1f2 e4f4|1715|su
0HoZd|6k1/pp1bp2p/q5p1/3R4/1nr3P1/1Nb2P2/PBP1Q3/1K5R w - -|b2c3 a6a2 b1c1 c4c3|1715|r
0wmoa|8/3b4/2p1p2b/8/2k3Q1/2P5/PP2p3/1KR2q2 b - -|c4b5 g4b4 b5a6 b4c4 a6b7 c1f1 e2f1r c4f1|1716|t
0Sno7|5rk1/pp3pp1/1qp1pb2/3rN2p/1P1P4/P4Q1P/2P2PP1/3RR1K1 b - -|d5d4 e5d7 d4d7 d1d7|1716|gt
15xVR|r3r1k1/pp3pR1/2pP3p/4PP1Q/4R3/P1P1n3/1q5P/7K b - -|g8g7 f5f6 g7g8 e4g4 e3g4 h5g4 g8h8 g4g7|1716|cm
1ifxv|r2q1rk1/pp3ppp/3p1bB1/3np3/1P6/2P2N1P/P2N1PP1/R2Q1RK1 b - -|f7g6 d1b3 g8h8 b3d5|1716|h
0Wp4X|8/p7/1p6/kP1K4/2P5/8/8/8 b - -|a7a6 d5c6 a6b5 c4b5 a5b4 c6b6|1717|wz
04fUn|2k1r3/R7/3K4/2P5/4B3/p2P4/r7/8 b - -|e8d8 d6c6 a2b2 a7a8 b2b8 e4f5|1717|vy
0b0ME|2R5/pp3k2/1q2p2p/3rPp1P/1P1P2p1/2Q5/P5P1/6K1 b - -|d5e5 c3c7 b6c7 c8c7 f7f6 d4e5|1717|g
0Q0u5|3r4/2p1kp1p/1pQbp3/6P1/3q3P/1P3R2/P1R5/1K6 w - -|f3f1 d6e5 c6c3 d4c3 c2c3 e5c3|1717|u
1A9pW|1q6/2p5/2n3k1/n1P1p2p/p1NpP1pP/P2Q2P1/1PK5/2N5 w - -|c1a2 b8b3 d3b3 a4b3|1717|g
0sfEC|5k2/3Q1p1p/3Np1p1/p1b1P3/5PP1/1r5K/qP5P/3R4 w - -|h3h4 c5f2 h4g5 h7h6 g5f6 f2h4 g4g5 h4g5 f4g5 b3f3 d6f5 f3f5|1718|cm
1GjOx|r3q3/pp3r1k/4p1Np/2bbQ1p1/5pRP/2B5/PPP3P1/3R3K b - -|h7g6 g4g5 h6g5 e5g5 g6h7 g5h5 h7g8 h5h8|1718|cm
1lnXN|7k/p3N1pp/4Q3/8/5q2/7P/PPP2KP1/3r3R w - -|f2e2 d1d2 e2e1 f4f2|1718|b
1DSCl|3r1r1k/4bp2/p1p1bn2/q3p1Q1/N1P1P3/1P6/P3B1PP/3R1RK1 w - -|f1f6 d8d1 e2d1 a5e1 f6f1 e1f1|1719|g
0aX6a|6k1/pp3r2/3pNb2/3Pn2p/1P2Pp2/5PqP/P3Q1B1/2R3K1 w - -|e2f2 g3f2 g1f2 e5d3|1719|py
11yn8|rr5k/4bp1p/1q6/p2pPR2/2pP4/P1P5/3BQ2P/R5K1 w - -|f5f7 b6g6 g1h1 g6f7|1720|g
1WGsD|2r3k1/p3R1pp/8/5p2/2pp1P2/1P4P1/P1P4P/6K1 w - -|e7a7 d4d3 c2d3 c4c3 a7e7 c3c2|1720|nA
0SC89|8/3b1pk1/2p3q1/3p3p/3P3P/2P1NQb1/8/5RK1 w - -|e3f5 d7f5 f3f5 g3f2 g1f2 g6f5|1721|jprsy
1GyMq|1r3rk1/p1p2ppp/3b1q2/4n3/8/4P1P1/P1Q2PBP/R1B2RK1 w - -|c1b2 b8b2 c2b2 e5f3 g2f3 f6b2|1721|jm
1PxQ4|5k2/R5p1/6P1/4pK2/3pr3/8/8/8 b - -|e4e1 f5e6 e1b1 a7a8 b1b8 a8b8|1721|cA
1EGqD|r2q3k/1Q1b2rp/p3p2p/P1bpP3/3N1p2/2PB4/5PPP/RR5K b - -|d7b5 b7g7 h8g7 d4e6|1721|mpy
0QCWA|r2qkb1r/pp1npppp/2p2nb1/8/3P4/3B1NN1/PPP2PPP/R1BQK2R w KQkq -|g3f5 g6f5 d3f5 d8a5 c1d2 a5f5|1721|g
15POc|3rk2r/1q3p2/p5Bp/1p2P3/1P1B2Q1/P7/5PbP/2R3K1 b k -|h8g8 g4e6 b7e7 g6f7|1722|hx
121E9|5k2/1R6/3P1ppp/8/8/2K3P1/5r1P/8 b - -|f2h2 b7b8 f8f7 d6d7|1722|nA
0xOml|3r1k2/pbq1np1B/4r3/Ppp1p1Q1/7R/2PP2P1/2P2P1P/R5K1 b - -|e7g6 h7g6 e6g6 h4h8 f8g7 g5d8 c7d8 h8d8|1722|q
1Af0o|1k2r3/pp4pp/q4p2/3p4/P3r3/N1P3P1/3Q1PP1/R4K1R w - -|a3b5 e4a4 a1a4 a6b5 f1g1 b5a4|1723|ghkp
0TOrD|r2q1r2/p4ppk/1p2p2p/2p5/3P2R1/2PQ4/P1P3PP/5RK1 b - -|g7g6 f1f7 f8f7 d3g6 h7h8 g6f7|1723|gmp
0J7JM|4Q3/5npk/p6p/8/P2B2q1/4PpP1/1P3P1r/3R2K1 w - -|e8f7 h2h1 g1h1 g4h3 h1g1 h3g2|1723|cmp
0qx95|r1bq1rk1/ppp1p1bp/4p1p1/6N1/2P3B1/2Nn4/PP3PPP/R1BQK2R w KQ -|e1e2 f8f2 e2e3 d8d4|1723|b
0BQPu|r1b2rk1/6p1/4p1P1/1p2n3/1PpBP3/5Pq1/2PQ2B1/3K3R b - -|e5f3 h1h8 g8h8 d2h6 h8g8 h6g7|1723|chmp
19vA4|8/pR2R2p/1b6/5Pp1/5kP1/5P2/PPr5/7K w - -|f5f6 f4g3 b7b6 c2c1 e7e1 c1e1|1723|cmy
18csj|3rr1k1/pp3pbp/8/3p1qNR/3PNB2/2P3P1/PPQ2P2/2K5 w - -|e4d6 e8e1 c1d2 e1e2 d2e2 f5c2|1723|op
0D4YP|3k4/8/8/8/1p6/5qp1/2R5/2R3K1 b - -|b4b3 c2d2 d8e8 c1e1 e8f7 e1f1|1723|hyC
0di7r|1k6/pp3ppp/1p3n2/3P4/3n4/1BN3P1/PP1q1PKP/R2Qr3 b - -|d4f3 d1d2 f3d2 a1e1|1724|jk
005gP|8/8/3p4/2kP4/1p4P1/2pK4/P7/8 w - -|g4g5 c5d5 g5g6 d5e6 g6g7 e6f7 a2a4 b4a3 g7g8r f7g8|1724|z
1msHc|7r/1P6/8/2k5/2P4p/6pK/6B1/8 w - -|b7b8q h8b8 h3h4 b8g8|1724|v
0AZjN|7k/R4R1p/8/2p5/P2b4/1P1PpK1P/2P2r2/8 w - -|f3e4 f2f7 a7f7 e3e2|1724|n
0w3tP|5rk1/1RQ2ppp/2B5/4p3/8/2q1P1P1/r3bP1P/1R4K1 b - -|e2d3 c7f7 f8f7 b7b8 f7f8 c6d5 g8h8 b8f8|1725|cdgmo
06Oak|r3kbnr/2Q2ppp/p3p1b1/3qP3/2N2B2/7P/PP3PP1/R4RK1 b kq -|d5d7 c7d7 e8d7 c4b6 d7c6 b6a8|1725|gp
1maAt|2R5/6pk/3p1r2/3Pp2B/1B5b/4nPp1/8/6K1 b - -|h7h6 c8h8 h6g5 b4d2 f6h6 d2e3 g5h5 e3h6|1725|hiy
0UzCE|6k1/p1p2rp1/1p2P2p/8/2qP4/B1PQ4/P1P2pKP/8 b - -|c4d3 e6f7 g8f7 c2d3 f2f1q g2f1|1726|nr
1GTcW|6k1/1p5p/3r4/3r4/P2B2p1/1QP2pPq/4nP1P/4R1RK w - -|b3b7 h3h2 h1h2 d6h6|1726|bmp
0FfNt|r7/5kp1/8/3p1q2/3P4/1PQ1P3/7R/1K6 w - -|c3c2 f5f1 c2c1 a8a1 b1a1 f1c1|1726|opy
0vwip|rqr5/3nkp2/pP2p1bb/1N3p1p/3P3P/1NP2QP1/1P3P2/R3KB1R b KQ -|a6b5 a1a8 b8a8 b6b7|1727|n
1GMz1|8/2P3p1/4k2p/3N4/5KP1/7P/2r3P1/8 w - -|f4e4 c2c4 e4f3 e6d5 c7c8q c4c8|1727|o
1dTM0|6k1/p1q3b1/2p5/1p4Q1/4B3/1P1Pp1nP/P1P5/5RK1 w - -|g5e3 g7d4 e3d4 g3e2 g1h1 e2d4|1727|ghmpy
0mcPd|8/6k1/1p4pp/2p2p2/1P2p2P/2PqQ1P1/5PK1/8 w - -|b4c5 d3e3 f2e3 b6c5|1728|krC
1WGQv|2k3br/5Bp1/1ppBPb1p/7P/p5p1/8/5R2/3K4 b - -|c8d8 f2f6 g7f6 e6e7 d8d7 e7e8q|1728|mny
0Zxxr|6k1/q4pb1/4p2n/3pP2P/2rP1Bp1/3Q2N1/2PK2P1/5R2 w - -|f1b1 c4d4 b1b8 g7f8|1728|gh
0H9u3|5rk1/5ppp/b3pn2/2pp4/rb6/PN2PP2/2K3PP/RN3B1R b - -|b4e1 f1a6 a4a6 h1e1|1728|j
0Va3N|8/5pk1/4pnqp/4Q3/3PPRPP/P1r1B1K1/8/8 w - -|f4f3 g6g4 g3f2 c3c2 e3d2 c2d2 f2e3 d2d3 e3d3 g4f3|1729|op
0wPKr|r2r2k1/1pp1b1pp/2n1qp2/p2np3/P4N1P/1PPP1QP1/1B1N1P2/2KRR3 b - -|e6f5 f4d5 f5f3 d5e7 c6e7 d2f3|1729|m
0iL9t|3r2k1/pb2bNp1/1p2pn1p/2q5/2Pr4/1P1B2B1/P3QPPP/3RR1K1 b - -|g8f7 e2e6 f7f8 d3g6 b7d5 c4d5|1729|u
18B8f|rnb2rkb/pp5p/2p4P/3p1n2/2PP2pN/2NBq3/PPQ3P1/R2K3R b - -|f5d4 d3h7 g8f7 c2g6 f7e7 h1e1|1729|hy
01Ja1|4r1k1/p6p/1p1rNb1P/5K2/1P3p2/PR3P2/6P1/7R w - -|e6f4 e8e5 f5g4 e5g5 g4h3 f6e5 g2g4 e5f4|1730|q
0n1qC|R7/1P4kp/6p1/3n1pP1/7P/3p1Pb1/8/5K2 w - -|b7b8q d5e3 f1g1 g3b8 a8b8 d3d2|1730|n
1TC6f|4r1k1/7p/1R2B1p1/2QpP3/4pP2/3b3P/6PK/r1q5 b - -|e8e6 b6b8 e6e8 b8e8 g8f7 c5f8|1730|c
0rrhN|4k3/8/p3B3/1p6/1P1p4/5K2/2pr4/2R5 w - -|e6f5 d4d3 f3e3 d2d1 c1c2 d3c2|1730|n
1QLXk|2k5/7p/2P3p1/8/pNnB4/rp3P2/6PP/3R1K2 w - -|d4f6 c4e3 f1e2 e3d1 e2d1 b3b2 f6b2 a3b3|1731|gnq
0THBB|b7/n4ppk/7p/1Bb1pPq1/P1N1n3/4B2P/1P2Q1P1/2R3K1 w - -|e3c5 g5c1 e2f1 c1f1|1731|fy
1kgLE|1r2r1k1/2qR4/2n2B1p/4pBpP/p7/P7/1P3PP1/R5K1 b - -|c7b6 f5h7 g8f8 f6g7|1731|b
0OxlD|bn1qrbk1/2p2ppp/8/3pN3/3P4/2PB4/3N1PPP/3QR1K1 b - -|b8d7 d3h7 g8h7 d1h5 h7g8 h5f7|1731|mpy
0t3C4|2k5/8/4P3/2bP1N2/p1K5/1p4P1/8/8 w - -|c4c5 b3b2 f5d6 c8d8 e6e7 d8e7|1731|nvB
1E2RM|3r2k1/p3Q1p1/1q4pp/1p6/2p5/P6P/1P4P1/5R1K b - -|b6d6 f1f8 d8f8 e7d6|1731|o
1hO9o|r1r3k1/3b2p1/p1q4p/3R1p2/3P4/2PQ4/P1B2P1P/R5K1 w - -|d3g3 c6d5 c2b3 c8c4|1731|f
0FXwj|5rk1/4Q1p1/6Bp/3p4/8/5pPb/q4P2/4R1K1 b - -|a2a6 e7f8 g8f8 e1e8|1731|bmp
1hBU2|rnbk3r/pppq1Qp1/3p4/2bNp2p/8/3K2N1/PPPP3P/R1B2R2 b - -|d7b5 c2c4 b5d7 f7f8 h8f8 f1f8 d7e8 f8e8 d8e8 d5c7 e8d8 c7a8|1731|gmpv
0T0wy|rn2kb1r/pQ1bqppp/5n2/2p5/2BPP3/5P2/PP4PP/R1B1K1NR b KQkq -|d7c6 b7c8 e7d8 c4f7 e8f7 c8d8|1732|hox
0UaKd|4r3/pkp2ppp/2Nr4/3P4/3Rb3/1P5P/P2R2P1/2K5 b - -|e4d5 c6a5 b7b6 d4d5|1732|r
0EyXN|2rqr1k1/Qp3pp1/5np1/P3n3/2P1p3/1N5P/1P2BPP1/R4RK1 w - -|a7b7 c8b8 b7a7 b8b3|1732|i
0s7QI|r4b1r/p7/2p5/k1Npq3/7p/7P/P5P1/5QBK b - -|d5d4 f1a6 a5b4 c5d3 b4c3 d3e5|1732|g
0o30C|8/7p/4P1k1/8/3Q2K1/1p1P2P1/4rr2/8 w - -|e6e7 h7h5 g4h4 f2h2|1732|bC
1hazn|1r6/rBk2p1p/P2p2p1/1R2n1P1/P1p1PK2/1R6/6P1/8 w - -|b3b4 e5d3 f4e3 d3b4 b5b4 a7a6 b7a6 b8b4|1732|g
1fCZg|1r2k2r/p3npp1/1qpQp3/3pP2p/8/2P2N2/PPK2bPP/RNB2R2 w k -|b1d2 f2c5 d6b8 b6b8|1732|l
1Oe98|5k2/8/8/3P2pp/5p2/P5PP/1P6/2K5 w - -|g3f4 g5g4 h3g4 h5h4 c1d2 h4h3 d2e3 h3h2|1733|nuz
0KIs3|r4rk1/R4ppp/1P6/4q3/8/3QP2P/p4PP1/3R2K1 b - -|a2a1q d1a1 e5a1 a7a1 a8a1 g1h2|1733|v
08dio|5R2/p2rp1k1/7p/1p3Qp1/3P1p2/1BP5/P1Pq1KPP/8 w - -|f2f3 d2e3 f3g4 e3e2 g4h3 e2h5|1734|cy
0sRcA|r2qk2r/1p2bppp/p1b1pn2/2ppN3/3P1B2/2N1PQ2/PPP2PPP/R4RK1 b kq -|f6d7 e5f7 e8f7 f4c7 d7f6 c7d8|1735|jmx
05b0P|4rk2/pp2rpp1/2p4p/3p4/3PnN2/6PP/PPP1R1PK/5R2 b - -|e4g3 f4g6 f8g8 g6e7 e8e7 e2e7|1735|h
0oUeW|1r1qr1k1/pp3p2/3p3Q/2pN2b1/8/3P4/P1P4P/6RK b - -|e8e5 d5f6 d8f6 h6f6|1735|h
0drOA|8/1p1r1k2/p4p2/2Pp3p/PP1Q2bq/4R3/5KP1/4R3 w - -|f2f1 g4e2 e1e2 h4d4|1735|j
1WS2n|2kr1bnr/ppp2ppp/8/5b2/1n5q/2NNB3/PPP1B1PP/R3Q1KR b - -|f8e7 e1h4 e7h4 d3b4|1736|k
0Bu5N|3r4/5pk1/6pp/3PPn2/8/5BqP/4Q1PK/4R3 w - -|h2g1 f5d4 e2e3 d4f3 e3f3 g3e1|1736|h
0vSyf|4r3/1pp2Q2/p2p2pk/3P4/6P1/2P2RK1/P2q4/8 b - -|d2e2 g4g5 h6g5 f7f4 g5h5 f4h4|1736|cp
0bQuN|r3r1k1/pp3ppp/1qp2n2/8/4nQb1/5NP1/PPP2PBP/R1B1RNK1 w - -|h2h3 b6f2 g1h2 g4f3 f4f3 f2e1|1737|ky
1Botb|8/4rp1p/p5k1/1p3R2/6PP/5R1K/PP6/6r1 b - -|g1e1 f5g5 g6h6 f3f6|1737|bA
1lOrJ|2B3k1/5q2/1p5p/p2bp1pQ/3b2P1/P7/6PP/4R2K w - -|h5h6 d5g2 h1g2 f7f2 g2h3 f2f3|1737|cgmp
0qmaZ|8/4k3/8/4P2R/3pr3/4p1PP/4K3/8 w - -|h5h4 e4h4 g3h4 e7e6 h4h5 e6e5|1737|A
13NG9|6k1/p1r1nppp/1p2p3/3bP3/3P2P1/PB2KP2/4N2P/7R w - -|h1c1 d5b3 c1c7 e7d5 e3d2 d5c7|1737|gm
0Ut2b|8/p7/Kp6/2p5/3b1pB1/1P3P2/P4k2/8 w - -|a6a7 b6b5 a7b6 c5c4 b6b5 c4c3 b5c4 c3c2|1738|jnuB
0o86S|2k4r/5p2/p1p1r3/1q3p2/1P3P2/2Q2RP1/PPR2K2/8 w - -|c3c4 h8h2 f2g1 h2c2 c4c2 e6e1 g1h2 e1e2 f3f2 e2c2|1738|g
0Tvzg|3r2k1/p5r1/1p2R3/4Q3/5Pn1/3b4/6P1/6K1 b - -|d3c4 e6e8 d8e8 e5e8 g8h7 e8e4|1739|y
1Bj0D|5B2/2p5/p7/1p1k4/4p1K1/P1Pb4/4B3/8 w - -|e2d3 e4d3 g4f3 d5c4 f8g7 c4b3 f3e3 b3c2|1739|B
0hoON|r4k2/pp1q2bp/6p1/8/2QPR3/P1P4P/1P3PP1/6K1 b - -|a8e8 e4f4 f8e7 f4f7 e7d8 f7d7|1739|giy
1IxDi|4nk1r/1Q2Rp2/1p3P1p/1q4p1/8/7P/6P1/7K b - -|b5c4 e7e8 f8e8 b7e7|1740|bmp
0s2tN|8/2p5/2k5/5n2/1PK5/N7/8/8 w - -|a3b5 f5e3 c4d3 c6b5|1740|oB
18rGv|r1b1k1nr/pppp1p1p/2n4b/3N4/2BqPp2/3PBQ2/PPP3PP/R4RK1 b kq -|f4e3 f3f7 e8d8 f7f8 h6f8 f1f8|1742|cmx
0yZqj|3Q2k1/5p2/1p2r1p1/3pP2p/1p4PP/8/5P1K/2r5 b - -|g8g7 g4h5 g6h5 d8g5 g7f8 g5c1|1742|gC
0APYD|8/3Q4/6pp/p4p1k/5P2/1q5P/6PK/8 b - -|a5a4 g2g4 h5h4 d7e7 g6g5 e7e1 b3g3 e1g3|1742|cC
0vyQC|3r4/pp1bkp1p/4p3/8/3Qn3/P7/1P2NqPP/R1BK1B1R w - -|d4f2 d7a4 d1e1 d8d1|1742|bj
11Gsn|2kr4/1pp3Qp/p7/8/1q1n1PP1/7N/PB1n2B1/K2R3R w - -|d1c1 d4b3 a2b3 b4a5 b2a3 a5a3|1742|cm
1a9TT|8/5pk1/8/3RP1K1/p5P1/4r3/8/8 w - -|d5a5 e3e5 a5e5 f7f6 g5f4 f6e5|1742|gmpA
1VpzC|1r6/1r3p1k/q2p2p1/4p2p/4P2P/pP1R1P2/K4P2/1Q5R b - -|b7b3 d3b3 a6e2 a2a1|1742|v
1g9Vz|5r1k/7p/1p3p2/2qpR3/p7/P1P3Q1/1P4PP/5RK1 w - -|g3f2 f6e5 f2c5 f8f1 g1f1 b6c5|1743|jr
09OQD|1k4rr/pp1R1p2/2p5/4p1p1/2P1Pn2/1P3PP1/P2Q2Bq/3R1K2 b - -|h2g3 d2d6 b8a8 d7d8 g8d8 d6d8 h8d8 d1d8|1743|cdm
1jVNh|4rbnk/pp2Np1n/2p1rq2/3p3Q/3P4/3B1P2/PPP2P1P/6RK b - -|g8h6 g1g8 h6g8 h5h7|1743|bmy
0UbQJ|1R6/5p1p/5p2/8/2k1KP2/1r6/1P6/8 w - -|b8b3 c4b3 e4f5 h7h5|1743|v
0FaHf|5rk1/pp2R1pp/2p2n2/1r6/1P2N3/P4P2/6PP/R6K b - -|f8f7 e7f7 g8f7 e4d6 f7e7 d6b5|1743|gp
0NBgk|r2q1rk1/ppp1p3/3p3Q/2n1n2R/2P1P2B/2P2P2/P3KP2/8 b - -|g8f7 h5f5 f7e8 f5f8 e8d7 f8d8|1743|i
125yA|2kr4/pppq1ppp/8/2b1p2b/2B1P3/4Qn2/PPP1N2P/R1K4R w - -|e3c5 d7d2 c1b1 d2d1 h1d1 d8d1 e2c1 f3d2|1744|cem
0aanS|5r2/3b1pkp/1q3n2/2b5/1p1p1Q2/1P1PP3/1B3PPP/5RK1 b - -|d4e3 f4g5 g7h8 b2f6 b6f6 g5f6|1744|o
0ovjp|r2r4/pp3N1k/3P1Q2/5p2/8/7P/5PPK/1q6 b - -|d8d6 f7g5 h7g8 f6f7 g8h8 f7h7|1744|cy
1EzFT|4r2k/ppq3rp/2p2p1R/3p1B2/2PPnP2/1P5Q/P6P/5R1K w - -|h3h5 e4f2 f1f2 e8e1 f2f1 e1f1|1745|cmqy
0znTQ|Q4b1r/1p1k1ppp/2n5/4Pb2/1q1Pn2B/5N1P/3N1PP1/4KB1R b K -|c6d4 a8d8 d7c6 f3d4|1745|r
0c5VN|5rk1/1Q3ppp/8/4P1b1/qp1p4/3P2P1/1B4BP/2R3K1 w - -|c1c8 g5e3 g1h1 a4d1 g2f1 d1f1|1746|c
0Oqid|r5rk/3n1p1R/p2P4/1p6/2pPN3/4QP1q/PP3P1P/1K4R1 b - -|h8h7 e4g5 g8g5 e3g5 h3h6 g5f5|1746|g
0Di6g|2rqkbQ1/1p1bn2N/2n2r2/1pp5/3p4/3P4/PPP2PPP/R3R1K1 b - -|f6f5 g8g6 f5f7 h7f6|1747|beh
1acH2|3r3k/4b1q1/2p1Q3/1p2B3/p7/P6P/6PK/8 b - -|e7d6 e6h6 h8g8 h6g7|1747|bh
0RuQr|2r1r1k1/pp3pp1/2n5/3pN2p/3Pn3/PQ2P1P1/3BBPqP/R3KR2 w Q -|e2f3 g2f1 e1f1 e4d2 f1g2 d2b3|1747|gp
1dZoK|3r3k/5qpp/1p1rP3/pP3p2/2P1p3/4P3/1Q4PP/3R2K1 w - -|e6f7 d6d1 g1f2 d1d2 b2d2 d8d2 f2e1 d2d8|1748|fgvC
0Qof6|3q1r1k/7p/2p1P1pP/p4p2/5P2/1P2P3/1Q4PK/8 b - -|d8f6 e6e7 h8g8 b2f6 f8f6 e7e8q|1748|hn
0htib|5q1k/p6p/6p1/3Q2B1/P2P3P/1P1b4/4r1P1/R5K1 w - -|a1f1 f8f1 g1f1 e2e5 f1g1 e5d5|1748|jm
0mTuM|2rq3r/pb3pk1/4p1p1/2b1P3/4BP2/2N5/PP2Q1PP/R4R1K w - -|e4b7 h8h2 h1h2 d8h4|1749|bmpy
1KWt8|rn2k2r/ppq3pp/2pbp3/4N3/8/8/PPPPQPPP/R1B1K2R w KQkq -|e2h5 g7g6 e5g6 c7f7|1749|v
1hov4|8/8/p2K4/1pp5/3pP3/P2P4/1Pk5/8 w - -|e4e5 c5c4 e5e6 c4d3 e6e7 d3d2|1749|nz
13f6V|r3kb1r/2ppqppp/b1p5/p3n3/2P5/1B6/PP2QPPP/RNB2RK1 b kq -|e5c4 b3c4 e7e2 c4e2 a6e2 f1e1|1749|h
0cBZ2|8/5R2/2Q1p1pk/3p4/3bnP2/r3BK2/6P1/8 w - -|c6e6 a3e3 f3g4 e4f2 g4h4 e3e6|1749|j
0MfIy|8/5p2/1P3kp1/R6p/P5rP/4p3/2K5/8 b - -|e3e2 c2d2 g4b4 a5b5 e2e1q d2e1 b4a4 b6b7|1750|nA
1J7N1|8/6pk/7p/1R6/8/KP1PR3/2r4r/8 w - -|b3b4 c2c3 a3a4 h2a2|1750|bA
1Us8C|6k1/2p3p1/1pppP2p/8/6R1/1P2Q2P/1Pq2rPK/8 b - -|g8h7 e6e7 f2e2 e7e8q e2e3 e8e3|1751|n
06fhB|8/r7/5kP1/8/3K3P/8/2p5/4R3 w - -|h4h5 a7d7 d4c3 d7d1 e1e6 f6e6|1752|A
0nEGN|6k1/1p3pp1/1p5p/3pPq2/3Pn3/P3B1rP/1P2QPP1/2R4K w - -|f2f3 g3h3 g2h3 e4g3 h1g2 g3e2|1752|gm
0CJ5Y|r3kb1r/1bq2ppp/p1np4/1p3P2/3BN3/1PP5/1P2Q1PP/R4RK1 b kq -|c6d4 e4f6 e8d8 e2e8|1753|bj
0KEkx|r2q1k1r/1b2b1p1/p1p1pnQp/1pPp2B1/1P1P2P1/P1N1PN1P/5P2/R3K1R1 b Q -|h6g5 f3g5 d8e8 g5e6 f8g8 g6g7|1753|c
1R0FC|4r3/pb2rp1k/1p4pp/2p1b2q/P1P1P3/R3QN1P/1P2R1P1/1B4K1 b - -|e5c7 g2g4 h5h3 f3g5 h6g5 e3h3|1753|j
0gF7p|1B1R3k/1b3rpp/4Qbn1/8/2P5/1P6/2r3PP/5R1K b - -|f6d8 e6e8 g6f8 e8f8 f7f8 f1f8|1754|cdgt
0TTz3|1k2b3/1r6/p2Qp2p/B3Ppp1/8/2P2P2/q5PP/5K2 b - -|b8a8 d6a6 a8b8 a5c7 b7c7 a6a2|1754|jy
1QpVH|8/Q4p1p/2b1k1p1/P1K5/2P2P2/4P3/1q5P/8 b - -|c6d7 a7b6 b2b6 a5b6 d7c8 c5c6|1754|v
0qUVS|7k/1p2q1pp/pb6/3B2N1/3p1P2/P7/P1r4P/4RR1K b - -|c2e2 g5f7 h8g8 f7e5 g8f8 e1e2|1755|js
1Xr83|8/8/8/8/6pk/4Rr2/7p/7K w - -|e3f3 g4f3 h1h2 h4g4 h2g1 g4g3 g1f1 f3f2 f1e2 g3g2|1755|nvw
12pXn|3q4/6kp/8/2pp2pQ/P5PP/8/5P2/6K1 b - -|d5d4 h5g5 d8g5 h4g5 d4d3 g1f1|1755|vC
0qWzi|3r4/8/6p1/5p1p/pPkr1P2/2P3P1/1K1R3P/8 w - -|d2d4 d8d4 c3d4 c4b4|1756|A
19NJj|r1bq1r1k/p1p3b1/1p1p2pp/3P2N1/3n1P1Q/1PP5/1P1B2PP/R4RK1 b - -|d4f5 g5f7 h8g8 h4d8 f8d8 f7d8|1756|hj
0px1q|5r1k/6p1/3pB1p1/2pP4/2P5/2B1b2n/1P4PP/R5K1 w - -|g1h1 h3f2 h1g1 f2d1 g1h1 f8f1|1757|cdj
01AcF|8/6k1/4pRP1/3pPp2/2r2K2/2P5/8/8 w - -|f4g3 c4g4 g3f3 g4g6|1757|A
1Qn3j|8/8/8/8/5kp1/R7/4r1PK/8 b - -|e2e3 a3e3 f4e3 h2g3 e3e4 g3g4|1757|A
1mraw|2r3k1/5p2/5Pp1/6Q1/8/8/1q3PP1/3R2K1 w - -|d1d3 b2b1 g1h2 b1d3|1758|g
0KexO|1b6/1P6/6p1/4p3/2k1K3/2P3P1/7P/8 b - -|c4c3 h2h4 c3b4 g3g4 b4c5 h4h5 c5d6 h5h6|1758|uB
0vpjG|8/p7/8/5R2/1P3pp1/Pn1Bp1k1/4K3/8 w - -|f5f7 b3c1 e2f1 c1d3|1758|o
1f8WO|8/pp2kpp1/2p5/5PP1/P1R1K2P/1P6/8/7r w - -|e4e5 f7f6 g5f6 g7f6 e5d4 h1h4|1759|sA
1azgK|8/3k4/8/8/6P1/1R6/1p3K2/1r6 w - -|b3b4 b1h1 b4b2 h1h2 f2e1 h2b2|1759|iuyA
1dVNV|6rk/pp2BQbp/2p5/8/3qN1n1/8/PPP3PP/R6K w - -|f7f5 d4e4 f5e4 g4f2 h1g1 f2e4|1759|gmp
0UZvZ|6k1/p4p1p/6p1/2p5/3q1QN1/2p3PP/5P1K/8 w - -|h2g2 d4f4 g3f4 c3c2|1759|n
19DR8|1r1q1rk1/pB2p2p/6p1/2p1Q3/8/7P/P1P3P1/R4RK1 b - -|b8b7 f1f8 d8f8 e5d5 f8f7 d5b7|1759|g
0eKC8|8/8/P1N5/8/8/1p2kpp1/1P6/5K2 w - -|c6e5 g3g2 f1g1 f3f2 g1g2 e3e2 a6a7 f2f1q|1760|nyB
1VHs2|8/5pk1/1P2p1pp/R1K5/7r/8/8/8 b - -|h4h1 b6b7 h1c1 c5b6 c1b1 a5b5 b1b5 b6b5|1760|nvA
00gym|r2qkb1r/pp2pppp/3p1nb1/4n3/4P1PN/2PB3P/PP3P2/RNBQK2R b KQkq -|g6e4 d3e4 f6e4 d1a4 e5c6 a4e4|1761|g
0I1MJ|6k1/p1q2ppp/8/3p4/6n1/4BR2/PPP3PP/R2Q2K1 w - -|f3f7 c7h2 g1f1 g4e3 f1f2 e3d1|1761|g
1kmL5|6k1/p4ppp/4r2q/5Q2/3P4/1P2pKP1/PBr2nBP/R5R1 w - -|f5c2 h6h5 g3g4 h5g4|1761|b
0XOMB|8/8/6p1/3p4/5P2/3k2PP/1K6/8 w - -|b2c1 d3e2 c1b2 d5d4 h3h4 d4d3|1762|uz
13Eso|5r2/p1p3k1/7r/2P2p2/5R2/5QK1/P4RP1/4q3 w - -|f3e2 h6g6 g3f3 e1c3 e2e3 g6g3 f3g3 c3e3|1762|opy
1ZRxm|3r2k1/p3q1pp/2p2p2/8/P3n1Q1/1P5P/1B2N1P1/2R3K1 w - -|c1c6 d8d1 g1h2 d1h1 h2h1 e4f2 h1g1 f2g4|1762|gmp
1QdzY|6rk/1bpr4/pp1p1b1p/3Ppq2/P1Q1Nn1P/1P3NR1/2P2PBK/6R1 b - -|b7d5 g3g8 d5g8 c4g8 h8g8 g2h3 f6g7 h3f5|1763|jmty
0mOHg|2n1r1k1/1p3pp1/p3p2p/2BpP3/3P2Pq/5P2/2rNN1K1/Q2R4 b - -|h4g5 a1a4 e8d8 a4c2|1763|g
0vg0F|r2q1rk1/p1pb1p2/1pnp1n1p/6p1/2PPB2B/2PQ1N2/P4PPP/1R3RK1 w - -|f3g5 f6e4 g5e4 d8h4 d3g3 h4g3|1763|j
0Zmzr|4r1k1/3q1ppp/8/p3P1N1/PpPpB3/1P2b2r/4Q1K1/4RR2 b - -|e3g5 e4f5 d7c6 g2h3|1764|gs
1lVNg|8/2R5/p7/8/8/8/r2pKPPP/1k6 w - -|c7b7 b1c1 b7c7 a2c2 c7c2 c1c2|1764|vA
0cRHx|3r1k2/1p2ppbQ/p4q2/8/6RP/2P5/PP2Br2/6RK b - -|f2e2 h7h8 g7h8 g4g8|1764|bm
15amo|2r2r2/6k1/p1bR2p1/4pq1p/1Q3p2/7P/PP3PPN/3R2K1 b - -|f5g5 d6c6 c8c6 b4b7 f8f7 b7c6|1764|gmp
1JIap|3r4/1p4pk/2r2p1p/p1nN4/P3P3/6P1/1P3P1P/2RR2K1 b - -|c5e4 c1c6 b7c6 d5f6 g7f6 d1d8|1764|j
0zmdM|2k5/2p5/4r3/8/6KP/6p1/1R2p1n1/4R3 w - -|e1e2 e6g6 g4f3 g2h4 f3f4 g3g2|1764|no
1iQx4|7k/1p2R3/2p2P1p/p2q4/6P1/P3B3/5K1P/8 b - -|h8g8 f6f7 g8f8 e3h6 f8e7 f7f8q|1764|ny
0VEZG|2Q3k1/6p1/7q/5r2/2p3n1/P1Pp2P1/1P6/5BK1 b - -|g8h7 c8f5 h6g6 f5g6 h7g6 a3a4|1765|fgv
0ycOM|8/7p/3R3k/p2N1pp1/2Pbp3/1P4P1/P4r1P/6K1 b - -|h6h5 d5f6 d4f6 g1f2|1765|o
0HU3B|8/4Qrk1/4p2p/P3p2q/4P1n1/2PP4/3R1PP1/R5K1 w - -|e7e6 h5h2 g1f1 h2h1 f1e2 f7f2|1765|c
1XR7v|3r4/1p5p/p2P4/4K3/1P4Pk/2P4P/1P3p2/3R4 w - -|e5e6 d8e8 e6d7 e8e1|1766|A
0sWfz|5r2/ppp1p1kp/6p1/4n3/6P1/2PbP1KP/PP3R2/3R4 b - -|d3b5 f2f8 g7f8 d1d5 e5d3 d5b5|1766|g
1aBkS|8/p2k1pp1/P3p2p/2K1P3/4P1P1/7P/8/8 b - -|f7f6 e5f6 g7f6 h3h4 d7e7 c5c6|1767|uvwz
0pBWw|8/8/8/5pk1/8/5pPK/5P2/8 b - -|f5f4 g3g4 g5f6 h3h4 f6g6 g4g5|1767|uwz
134rf|8/5ppk/4p2p/8/2P2PP1/3bQ2K/1P5P/3r4 w - -|c4c5 d3f1 h3h4 d1d3|1767|q
00rw0|r2q3k/5Pb1/2n3Bp/3p2pP/pp1P2Q1/6B1/1PP5/6K1 b - -|g7d4 g4d4 c6d4 g3e5 d8f6 e5f6|1767|cgmy
1L60q|3r1r2/q5kp/p3Q1p1/1p1N4/3P3b/P4R2/1P4P1/4R2K b - -|h4e1 e6e5 g7g8 d5e7 a7e7 e5e7|1767|g
1BfmM|3k4/5p2/6p1/2N1PbKP/3n4/8/8/8 b - -|d4e6 c5e6 d8e7 h5h6 e7e6 h6h7|1767|n
15e5F|r1b2rk1/p4p2/2p3p1/4p3/3pPb2/3B1Q2/P1P2R1q/4RK1N b - -|c8h3 f1e2 h3g4 f3g4|1768|v
03DWu|4Q3/8/5r1p/P4kp1/8/3r3P/5K2/8 b - -|f6e6 e8b5 f5e4 b5c4 d3d4 c4e6|1768|gC
09eZH|8/b7/P7/1BP3pp/2K1k3/8/8/8 b - -|g5g4 c5c6 g4g3 c6c7 g3g2 b5c6 e4f4 c6g2|1769|inqB
1Syo8|7R/P4p2/1K2pk2/6p1/2P5/8/r6p/8 b - -|g5g4 h8h2 a2h2 a7a8q|1769|noA
1QiDW|1r3k1R/pp2prb1/3pqnp1/2p5/5PP1/2B1P2Q/PP6/2K4R b - -|g7h8 h3h8 f6g8 h8g8 f8g8 h1h8|1769|cmp
1AJOH|r1qn1r1k/1pp1b1pp/2b2p2/3nBN2/7Q/3B4/PPP2PPP/R4RK1 b - -|g7g6 f5e7 d5e7 e5f6 h8g8 f6e7|1769|g
0hTiA|r1bq2rk/pp3p1p/5PpQ/3pPB2/5R2/2N5/PP5P/R6K b - -|c8f5 h6h7 h8h7 f4h4|1769|bmpy
0ghKe|3Nr3/b1pR3p/4P1p1/7k/pP6/q6P/6P1/5R1K b - -|a3b4 d7h7 h5g5 d8f7|1769|b
0V5Cw|r3r1k1/pp3ppp/2b5/8/3R4/P1BQ1PPq/1P5P/R5K1 b - -|e8e6 d4h4 h3h4 g3h4|1770|l
0RHQx|5rk1/2p1n2p/p1q1p1p1/6P1/P1P2PN1/5R2/3r4/5RQK b - -|d2d3 g4e5 c6b7 e5d3|1770|g
00CMj|7R/8/8/6p1/2p1p1k1/2PbK2p/P7/8 w - -|e3f2 e4e3 f2e3 g4g3|1771|v
1gtHy|rn3rk1/pp3ppp/3p4/q1p2b2/2PPn3/P2BP3/1B1N1PPP/1R1QK2R b K -|e4f2 e1f2 f5d3 d2b3 a5d8 d1d3|1771|j
1ZFnH|8/8/3k1bp1/B7/PP2K3/2pP1P2/8/8 w - -|e4e3 f6g5 f3f4 g5f4 e3f4 c3c2|1771|mnB
0VgE4|3r4/8/1Pp1k1pp/5p2/3B1P2/4PKP1/7P/8 b - -|e6d5 d4e5 d8d7 e5c7 c6c5 b6b7 d7c7 b7b8q|1771|nu
1IqRp|6k1/p1p2ppp/1p5q/5n2/N1P2b2/1PBPrN2/P5PP/4R1QK w - -|e1e3 f5g3|1772|aeh
0a2gC|r6r/1k3B2/ppq2b1p/2pn4/P7/2PP2BQ/6NP/4R1K1 b - -|f6c3 f7d5 c3d4 g1h1|1772|hv
0pXB1|6k1/4Rp2/6pp/1p6/1Pb2PP1/r1P4P/2B5/6K1 w - -|e7e3 a3a1 g1g2 a1a2 g2f3 a2c2|1772|h
1DHgA|r3Rk1r/pp1q2b1/n1p2p1p/7Q/2BP1B2/8/PPP2PPP/R5K1 b - -|a8e8 f4d6 e8e7 h5f7|1772|bh
1ITjS|4r1r1/p3k1p1/2pq1pQP/1p6/3P4/2P5/PP1B4/1K4R1 b - -|g7h6 g6h7 e7d8 g1g8 e8g8 h7g8|1772|j
0VCUu|8/8/7p/3p1ppk/2bP4/P1pNKPP1/7P/8 w - -|d3e5 f5f4 g3f4 g5f4 e3f4 c3c2|1772|n
0KPBp|6k1/5pp1/1q4p1/p3Q3/p2R4/7P/1Pr2PP1/6K1 b - -|b6c6 e5b8 c6c8 d4d8 c8d8 b8d8|1773|gt
15t9S|1k6/1p1r4/6r1/Q2R4/6P1/1NP4q/PP3P2/5RK1 w - -|d5g5 h3g4 g5g4 g6g4 g1h1 d7h7 a5h5 h7h5|1774|cmt
0HS8g|8/8/1PR2pk1/8/p7/P3r3/2K5/8 b - -|e3a3 c6c3 a3a2 c2b1 a2e2 b6b7 e2e8 c3c8|1774|nvA
1MrmH|r1b3k1/1p4pp/p5r1/2bNPp2/4nP2/1P6/PB2B1PP/2R2RK1 w - -|g1h1 e4g3 h2g3 g6h6 e2h5 h6h5|1774|cmy
0fOgM|8/4k3/2P5/1P6/8/5p2/P4b1p/1K3R2 w - -|f1h1 f2g1 c6c7 e7d7 b1c2 f3f2|1774|nu
1gGsb|r1b2r2/pp3p2/2p1p1n1/6k1/8/1P3PN1/P1P3N1/R2K3R b - -|b7b5 g3e4 g5f5 h1h5|1774|b
1bizv|6k1/pR2Rr1p/2p3p1/3p1r2/3P4/8/PP5P/6K1 w - -|b7a7 f5g5 g1h1 f7f1|1775|bA
0RxIQ|4kbK1/5p2/6P1/p2p1P2/Pp1P4/1P2P3/8/8 b - -|f7g6 f5g6 e8e7 g6g7 f8g7 g8g7 e7e6 g7g6|1776|lnvB
0NL4m|r4rk1/1R3ppp/p1p5/3nP3/8/P4Q1B/2q2PPP/5RK1 b - -|a8b8 f3f7 f8f7 b7b8 f7f8 h3e6 g8h8 b8f8|1776|cdmo
05kdD|8/P7/8/8/8/5p1k/1KP3pp/7Q w - -|h1g2 h3g2 a7a8q h2h1q|1776|fn
0HUDO|r4rk1/pp3ppp/8/5bQ1/2qP2n1/5N2/PP4PP/RN3RK1 w - -|g5f5 c4f1 g1f1 g4e3 f1f2 e3f5|1776|gmp
0WwmS|5rk1/6pp/p3N3/8/1Ppbnq2/P7/6PP/3QR2K w - -|d1d4 f4f1 e1f1 f8f1 d4g1 e4f2|1777|cehm
1dY6G|r1b1r1k1/ppp3p1/3pp1P1/3P4/2P3q1/P1P5/7Q/1K3B1R b - -|g8f8 h2h8 f8e7 h8g7 e7d8 g7f6|1777|o
0OAXt|8/8/4k3/1p1p2p1/2pP2P1/P1n1BK2/P7/8 w - -|e3d2 c3a2 f3e2 c4c3 d2g5 c3c2|1778|n
0FqnO|2rk1b1r/pQpb2pp/3pB3/5P2/6nq/8/PPP2PPP/RNB1R1K1 w - -|e6d7 h4f2 g1h1 f2e1|1778|bg
0I6B7|5k1r/3q2p1/2p3Q1/2Pp1pNr/1P3P1P/P5P1/5P2/R5K1 w - -|a1e1 h8h6 g5e6 f8g8 g6g7 d7g7 e6g7 g8g7|1779|v
0jSDu|3R3r/prp1bk1p/2N3p1/8/2b1p3/2P5/P1P2PPP/4K2R w K -|d8h8 b7b1 e1d2 e7g5 f2f4 g5f4|1779|c
1eJvs|5k2/R4pp1/p3p2p/1p1nN3/3r4/6PP/PP3P2/5K2 b - -|f7f6 a7a8 f8e7 e5c6 e7d7 c6d4|1779|g
1aEhL|6k1/4r3/1p3p1B/pN3P2/P1P1b3/1p1q4/5QPP/4R2K w - -|f2g3 d3g3 h2g3 e4g2 h1g2 e7e1|1779|j
0ZycP|2r3k1/4bppp/4pn2/1Q2q3/n2N4/4B1NP/PP3PP1/2KR4 w - -|c1b1 a4c3 b2c3 c8b8|1779|hm
0DIDA|1k1r4/1p1r4/pPpp1p2/4q1p1/2Q1P2p/R1P2P1P/1P4P1/R6K b - -|d6d5 a3a6 b7a6 c4a6|1780|m
0t5sR|8/8/8/1P6/3n4/P6k/K3N1p1/8 w - -|e2g1 h3h2 b5b6 h2g1 b6b7 d4c6|1781|lvB
1SeY7|r5k1/pb6/1np5/3p2Np/1P2P1n1/1NPB2q1/R1Q2RP1/6K1 w - -|g5h3 g3h2 g1f1 g4e3 f1e1 e3c2|1781|g
0TReG|8/8/4p1pp/p2k4/P1pPp3/4P1PP/3K1P2/8 b - -|e6e5 d2c3 e5d4 e3d4|1782|wz
1AnAt|8/8/8/4p1p1/P1k5/5K2/2P5/8 w - -|f3e4 g5g4 a4a5 c4b5|1782|uz
0cl2u|3r2k1/p1QP4/2p4p/5pq1/1P2p3/2P5/P2R4/2K5 b - -|e4e3 d2g2 g5g2 c7d8 g8g7 d8e7|1782|hoy
19ZBN|1r4k1/2pq2b1/6p1/rNQPp3/P3P1b1/8/1P4P1/1K2R1NR w - -|c5c7 a5b5 c7d7 b5b2 b1a1 g4d7|1782|m
1RfUp|r1b2r1k/1p3pqp/p4Np1/3p2P1/7Q/8/PPP5/1K3R2 b - -|c8f5 f1h1 h7h5 g5h6|1782|u
156OW|8/6pp/3pk3/1B3R2/8/3K1P2/1r6/8 w - -|d3e4 b2b4 e4e3 e6f5|1782|o
0Os8v|8/7k/8/1p2K3/2p5/1pP5/1P6/8 b - -|b5b4 e5d4 b4c3 d4c3|1782|z
1iCEp|7k/pR4R1/2p4p/2P1K2q/1P2p3/P3P3/6P1/8 w - -|e5d6 h5d5 d6c7 h8g7|1783|sC
1DYft|4k1r1/2q2p2/4p3/1p1pN2Q/1P2n1P1/7P/P1r5/4RRK1 w - -|f1f7 c7b6 f7f2 e8d8|1783|hv
1atfP|2b1r1k1/1p3p1p/2ppnqp1/6r1/4PP1Q/pP4NB/P1PR3P/2K4R w - -|f4g5 f6a1|1784|a
0ZHHt|5r1k/p4pp1/bpq1p2p/4P3/3rNQ2/7R/PP4PP/4R1K1 b - -|a6b7 h3h6 h8g8 e4f6 g7f6 f4g3 d4g4 g3g4|1784|cmy
1By9M|rn1qkb1r/3p2pp/b3pn2/1Np5/8/5N2/PP2PPPP/R1BQKB1R w KQkq -|e2e3 a6b5 f1b5 d8a5 f3d2 a5b5|1785|g
0ltg8|2rqr1k1/pp4p1/1nb1ppP1/3nB2Q/3P4/8/PP1N1PP1/R4RK1 b - -|f6e5 h5h7 g8f8 h7h8 f8e7 h8g7 e7d6 d2e4|1785|coy
1lFUW|1r1q1rk1/p1p1ppbp/6p1/3Nn1B1/8/7P/PPP2PP1/R2QK2R b KQ -|c7c6 d5e7 g8h8 e7g6 e5g6 g5d8|1785|jy
03HYt|3k4/3r4/6R1/4R2p/1p2P2P/pP1bPK2/r4NP1/8 w - -|e5h5 d3e2 f3g3 e2h5|1785|i
0e50j|r4r2/2R2pkp/p5p1/2pb2B1/6N1/bP1P3P/5PP1/6K1 b - -|a8c8 g5f6 g7g8 g4h6|1785|b
125ED|2k3r1/1bp2p2/4q3/7p/7r/1P1P4/P4NP1/2RQNRK1 w - -|e1f3 g8g2 g1g2 e6g6|1785|hmp
0V0Lb|R7/5kp1/3r3p/3p4/4p1P1/2pN3P/P4PK1/8 w - -|d3c1 d5d4 c1e2 c3c2 a8c8 d4d3|1786|nu
0Wk7h|5bk1/p4p2/2qr1Pp1/4p1P1/3pP3/3P2KR/4R3/8 b - -|f8e7 e2h2 e7f6 g5f6 d6f6 h3h8 g8g7 h2h7|1787|cu
0flnN|2b4r/3r2k1/5p1q/p3p1p1/1np1P3/1P3Q1P/P5RK/1BB3R1 w - -|c1g5 h6h3 f3h3 h8h3 h2h3 d7d3 h3h2 d3h3|1787|cjmp
0gbtg|r1q1k2r/p2nbppp/4pn2/3pN1B1/Q1pP4/2P1P3/P2NBPPP/1R4K1 b kq -|e8g8 e5d7 c8d7 a4d7 f6d7 g5e7|1788|k
1Q7SO|1r1qkb1r/Bb1p1p1p/p3p1p1/1p2Pn2/8/2N2B2/PPPQ1PPP/2KR3R w k -|a7b8 f8h6 d2h6 f5h6|1788|h
0XMtk|r5k1/1b3qpp/1Q1Bp3/p7/P2Pp3/2P1P3/5rPP/R2R2K1 w - -|b6c7 f2g2 g1g2 f7f3 g2g1 f3e3|1788|mpy
1GdFH|8/pp4Q1/6b1/4P2p/2p2pNk/5PqP/6P1/7K b - -|h5g4 g7h6 g6h5 h6f6|1790|bg
0croF|r1b1r1k1/pp2qpbp/2p3p1/2N5/1P1p4/P1nP1NP1/2R1PPBP/Q4RK1 b - -|c3e2 c2e2 e7e2 f1e1 e2e1 f3e1|1790|m
1Ui3D|8/2p5/5kP1/1pPp1p2/1P6/4K1P1/8/8 w - -|e3d4 c7c6 g6g7 f6g7 d4e5 g7g6 e5d6 d5d4 d6c6 d4d3|1790|uz
1VQWw|r4rk1/5ppp/p3p3/5P2/Pn4NQ/5R1P/1P2p1P1/3qR2K b - -|b4c2 g4f6 g7f6 f3g3 g8h8 h4f6|1791|cmry
0cn6v|8/p4R2/1p6/1P1nk1p1/P1R5/2p5/2K1r3/8 w - -|c2d3 e2d2|1791|a
0Xnvk|1k3r2/pp4p1/1q2p3/3pP1Q1/1P1n4/P5P1/6BP/2R3K1 w - -|g5g7 d4f5 g1h1 f5g7|1791|j
0kgbf|4R3/ppp3rk/5Q1p/5p2/8/5qP1/PPP2P1K/4R3 w - -|e8e7 f3f2 h2h1 f2f3 h1g1 f3g3 g1f1 g3g2|1791|c
15hdN|8/1q2rkpp/p4p2/1pRpp1NP/2nP1Q2/8/P4PP1/6K1 b - -|f7g8 f4f5 f6g5 c5c8 b7c8 f5c8|1792|m
1XG0j|8/6p1/1k6/2p1pP2/1p5P/2nB1P2/3K4/8 b - -|b6c7 f5f6 g7f6 h4h5|1792|v
0URW2|8/p5p1/1p4kp/3pp3/r2N4/3K2P1/P4R1P/8 w - -|d4e6 a4a3 d3e2 a3a2 e2f1 a2f2|1793|sy
0KoND|r1b2rk1/p4ppp/2p5/6q1/4p1n1/2B3K1/PPB1NPP1/R2Q1R2 w - -|d1d2 g4e3 g3h2 g5g2|1793|bj
0YfUd|6R1/8/8/5k2/8/PK6/6p1/6r1 w - -|b3c2 g1a1 g8g2 a1a2 c2d3 a2g2|1794|iyA
1Wd31|r4rk1/1p4p1/p1p1pq1p/P3N3/1P2Pn2/7P/2P2PP1/R2QR1K1 w - -|e5d7 f4h3 g2h3 f6f2 g1h1 f8f3 d1f3 f2f3|1794|jy
1T7uw|r2q4/3p1rkp/p2P2p1/1b1Qp3/1p6/5PP1/1PP5/2KR1B1R b - -|b5c6 h1h7 g7h7 d5f7|1795|op
1Jqfs|2r5/5p1k/p2p2pp/2nP1q1n/P2Q4/8/1B2BPPP/1R4K1 w - -|b1c1 c5b3 d4d1 b3c1|1795|g
0FfVr|6qk/rb2n1pp/pb2rp2/1p2p3/4P1Q1/P1R4P/BB3PP1/2R3K1 b - -|b7c8 c3c8 e7c8 a2e6|1795|h
0qGLF|1kbr3r/ppp1n3/5q1b/5p1p/2BP3N/1QP2RBP/PP3KP1/7R w - -|g3e5 f6h4 g2g3 h4g5|1795|f
1PZ1g|1k1r4/pp3pp1/2R2b2/3p2q1/PQ6/BP4p1/4KP2/3R3r b - -|h1d1 b4d6 d8d6 a3d6 b8a8 c6c8|1796|cdm
0iFvS|1k1r3r/p5pp/8/1Pb2p2/3n1P2/3p1BN1/P2B2PP/1R3RK1 w - -|f1c1 d4f3 g1h1 f3d2|1796|jy
03kAQ|8/3n4/5k1p/1pPBp3/1P4KP/8/8/8 w - -|g4h5 f6g7 h5g4 d7f6 g4f5 f6d5|1796|g
1b1BF|r3k1r1/p1pq1p1p/1bpp1p2/4p2b/4P1P1/5N1P/PPPP2R1/R1BQ3K w q -|g4h5 d7h3 g2h2 h3f3 d1f3 g8g1|1796|cmy
0WtSI|3k4/3P3p/2K1p1p1/1pp1Pp2/5P2/3R2P1/1r6/8 b - -|c5c4 d3a3 b2d2 a3a8 d8e7 a8e8|1796|uyA
1O3qd|3rr1k1/pp3ppp/3q1n2/4n1Bb/3p4/5N1P/PPP1BPP1/R2Q1RK1 w - -|f3e5 h5e2 d1e2 e8e5|1796|r
0ocsY|3k4/1q5p/8/4Q3/3p4/P7/1P6/K7 b - -|d4d3 e5h8 d8c7 h8h7|1797|sC
0a6Ji|8/8/4k2p/1p1bPp1P/p3pPp1/P1P3K1/1P1R2r1/8 w - -|g3g2 e4e3 d2d5 e6d5 g2f1 g4g3 f1e2 g3g2|1797|jn
0LOr0|5r1k/6p1/6Qp/1p3B2/8/3P4/1Pq1r1bP/R4R1K w - -|h1g1 c2c5 d3d4 c5d4 f1f2 d4f2|1797|c
0yPAP|r1b2r2/ppp2pp1/1b2p1k1/4q1N1/5RQ1/8/P1PB2PP/R6K b - -|f7f5 g5f3 f5g4 f3e5 g6h7 f4f8|1797|j
16nbI|8/5pk1/2R3p1/3Pb3/2P1Q3/3K4/5P2/2q5 w - -|e4e2 c1c3 d3e4 f7f5|1798|b
1mlYR|2r3k1/5ppp/p1q5/2B5/2K1P3/3Q4/PPP4P/R7 w - -|d3d5 c6b5 c4d4 b5b2 d4d3 b2a1|1798|g
10aRA|7R/2p2k2/8/7R/3b3p/7P/6P1/1r5K w - -|h1h2 d4g1 h2h1 g1f2 h1h2 f2g3|1799|cj
0AzsQ|8/2q3pk/7p/3p1p2/Q2B3K/2p2P1P/6P1/2N5 w - -|c1e2 g7g5 h4h5 c7f7|1800|b
09LYf|8/4r1k1/Q2b1p2/1p3P1p/2q1N1pP/8/PPP2PP1/4RK2 w - -|e1e2 e7e4 a6b7 e4e7 b7e7 d6e7|1800|h
15Xt0|r6k/pbp3p1/1p1pp3/4P3/2PPB1n1/P1P3qP/2QB1rP1/4RRK1 w - -|h3g4 f2g2 e4g2 g3g2|1800|by
0weVo|4rrk1/1pp3p1/p1n2q1p/2Np1b2/3P1P2/P2Q2P1/1PB4P/3RR1K1 w - -|d3f5 e8e1 d1e1 f6d4|1800|y
0JbD0|5R2/pp1b2pk/1q2p3/3pN3/1n1P4/4Q3/Pr4PP/1K5R w - -|b1b2 b4d3 b2c2 b6b2 c2d3 d7b5 e5c4 b5c4|1801|cjm
1320h|5r1k/pp5p/5r2/3P2pq/Q3P3/2B3pP/PP6/5RK1 b - -|h5h3 c3f6 h8g8 a4c2|1801|v
152qA|2kr4/ppp3p1/1bn4p/8/8/1QP4q/PP3PN1/R1B2RK1 w - -|b3c4 c6e5 c4f4 e5f3 f4f3 h3f3|1801|y
1kOXf|r4r1k/2q3p1/1p2P1np/pPbb1pNQ/8/P5N1/1B3PPP/4R1K1 b - -|g6f4 h5h6 h8g8 h6h7|1801|bhy
0p75i|r2q1r1k/pb2bp1B/1p2pn1Q/4n1N1/2Pp1N2/8/PP3PPP/R4RK1 b - -|e5g4 g5f7 f8f7 f4g6|1801|bmy
18Gjp|r1r3k1/p3p2p/4Pp2/2q5/2P5/8/P1Q3PP/3R1R1K b - -|c5c4 d1d8 g8g7 c2c4 c8c4 d8a8|1802|r
0j8bi|3r2k1/7p/5r2/4Qpq1/3ppR2/7P/PP4P1/3R2K1 b - -|d4d3 f4g4 g5g4 h3g4|1802|h
1Aqlp|8/3b2p1/7p/4P3/1p1k1KPP/3B4/2P5/8 w - -|g4g5 b4b3 c2b3 d4d3 e5e6 d7e6|1802|oB
0o5jH|8/2B2pp1/k1p1p2p/P1Pp3P/3P2P1/4PP2/r7/5K2 b - -|g7g6 g4g5 h6g5 h5h6 a2a1 f1g2|1802|v
0NSmH|rnbqk2r/pp3ppp/3ppb2/7Q/2P1N3/5N2/PP3PPP/R3KB1R b KQkq -|f6b2 h5b5 b8c6 b5b2|1802|g
0B2aX|6rk/RR6/3p4/4p2p/4P3/6r1/P3K3/8 b - -|g8g7 b7g7 g3g7 a7g7 h8g7 a2a4|1803|vA
0kVlq|r3k1nr/pp1b1ppp/1q2p3/4P3/4N3/3Q1N2/PP3bPP/R1B2K1R b kq -|d7b5 e4d6 b6d6 d3b5 d6d7 b5d7 e8d7 f1f2|1803|o
0TyI3|r4r1k/6bp/p2Pp1pn/npN5/5P1q/1PPQB1pP/P1B3R1/3R3K w - -|c5e6 h4h3 h1g1 h3e6|1803|g
0yIfp|4kbnr/pb2pppp/8/1p6/1npP2q1/4PN2/PP3PPP/RQB1KB1R w KQk -|a2a3 b7e4 b1e4 g4e4|1803|l
0Tudi|2r2rk1/pp3ppp/4b3/3N4/2B5/1K2PP2/6PP/B6R b - -|b7b5 d5e7 g8h8 c4e6|1803|gj
0HASi|6k1/5ppp/2P1p3/8/1p6/1q4PK/1P3P2/2R5 b - -|b3b2 c1d1 g7g5 c6c7 g8g7 c7c8q|1804|nuC
1IkNq|1r3r2/p2nk1p1/1qp3Qp/3pp3/5P2/2N3P1/PP1RP1B1/2K5 b - -|f8f7 g2d5 c6d5 c3d5 e7f8 d5b6|1804|gy
0KcwH|3r1k2/p4P2/1pn1Q2p/2p2BpP/4K2b/2P1N3/1P2q3/8 b - -|c6e7 e6h6 f8f7 f5e6 f7e8 h6h8 e7g8 h8g8 e8e7 g8f7|1804|y
1IZAM|r7/1R6/3p2p1/6P1/2b5/1Nk5/r1PR4/1K6 b - -|c4b3 d2d3 c3c4 b7c7 c4b5 d3b3|1804|o
1D6IB|r2q2k1/3bpr1p/5bpQ/1ppPp3/4P3/2N5/PP2BPP1/R3K2R w KQ -|c3b5 d7b5 e2b5 d8a5 h6d2 a5b5|1804|g
0cMOu|8/8/8/p3Kp2/PP5p/7k/8/8 b - -|h3g2 b4a5 h4h3 a5a6 h3h2 a6a7|1804|nz
1aBxZ|8/p5k1/3R4/1p4pp/1P6/P1N1p1PP/2r5/6K1 w - -|c3b5 c2c1 g1g2 e3e2|1805|n
1i4eO|7k/4R3/7p/1P2R3/3pB3/2r3P1/7r/3K1b2 b - -|c3a3 e7h7 h8g8 e5e8|1805|b
1GfNC|4r3/5p2/3pNPk1/3P1Rp1/1pP1q3/1P2p1P1/r2bQ2P/5RK1 b - -|e4f5 f1f5 g6f5 e6g7 f5f6 g7e8|1805|gp
0R8Qb|1kr1r3/4P1pp/pp3p2/P3n3/2p5/PKP3P1/4R2P/4R1B1 w - -|b3b4 e5d3 b4a4 b6b5|1805|bg
1fEjd|2kr1b1r/Qppqpppp/4bn2/4n3/2N5/6P1/PP1PPPBP/R1B1K2R b KQ -|e5c6 a7a8 c6b8 a8b7|1806|b
1e8Ir|3r4/pp3k1p/3q2pP/5p2/2P4r/1P1pQP2/P2B2K1/R3R3 w - -|f3f4 d6c6 e3f3 h4h2 g2h2 c6f3|1806|oy
1XKQ5|1q2r3/3n2pk/3PRn1p/1pp3p1/4N1P1/5NPP/1PQ3K1/8 b - -|e8e6 e4f6 h7h8 c2h7|1806|bj
1bA6J|5k2/1p4pp/p1nppn1r/4p3/4P3/1N3P2/PPPRQKPq/6R1 w - -|e2f1 f6e4 f3e4 h6f6 f2e1 f6f1|1806|imq
1Jgcd|7Q/1p3q2/p1p1p1k1/2Pp1rpp/1P1Bb3/P3P1P1/4B3/6K1 b - -|f7h7 e2h5 g6h6 d4g7 h6h5 h8h7|1806|o
0pA57|4N3/8/p1n2pkP/1p1p4/1P1P1Bb1/2K5/1P6/8 b - -|c6e7 h6h7 g6h7 e8f6 h7g6 f6g4 g6f5 f4d6|1806|gnop
14vIc|3q1r1k/1pR1b1pp/p3B3/1b1pB3/6Q1/P6P/1P4P1/6K1 b - -|e7f6 g4g7 f6g7 e5g7|1807|bmt
1IKtX|1b6/6pk/1P2R2p/3N1p2/3P4/1r6/8/6K1 b - -|g7g6 e6e7 h7g8 e7e8 g8f7 e8b8|1807|g
1Ip83|3r2k1/1p3p1p/pP6/R2Qp1qp/1P2P1b1/2P3N1/5PP1/6K1 w - -|d5e5 d8d1 g3f1 d1f1 g1f1 g5c1|1807|cmp
1FODe|2r2k2/1b3r1p/p3p3/2b1B1Q1/4q3/4P3/P4PPP/2RR2K1 b - -|c5e7 c1c8 b7c8 d1d8 e7d8 g5d8|1808|cmty
0CRIi|1r4k1/5pp1/Q1b1p2p/2q5/2P2n2/8/2B2P1P/R5K1 b - -|b8a8 a6a8 c6a8 a1a8 c5f8 c2h7 g8h7 a8f8|1808|h
1T7IG|r5k1/1p3rbR/4Q3/3pP3/pqbP4/8/PB3PP1/1K5R b - -|a4a3 h7g7 g8g7 e6h6 g7g8 h6h8|1808|chmpy
1ZUy3|r1b1k2r/p1pp1ppp/2p5/8/2P1N3/4Q2P/PPK1P3/R6q b kq -|h1a1 e4d6 e8d8 d6f7|1809|bjo
0kOvb|3b4/6p1/1p6/p1p1p1np/4k3/1BP1N2P/PP3KP1/8 b - -|h5h4 b3c2 e4f4 e3d5|1809|b
1IWQy|7k/7p/p5p1/3N4/2nR4/2P1p2P/P5r1/2K5 w - -|d4c4 g2g1 c1c2 e3e2|1809|n
1GpdX|5rk1/1p3ppp/4q3/r5n1/2p5/P3P3/1B3PPP/2RQ1RK1 w - -|d1d4 g5f3 g2f3 a5g5 g1h1 e6h3 d4g4 g5g4|1809|mqy
1hgBl|2r2bk1/pb4pp/2np4/2pN4/2P1q3/P3B3/2N2QPP/5RK1 b - -|c6e5 f2f8 c8f8 d5e7 g8h8 f1f8|1810|cdmo
15vWX|r4rk1/bp4p1/3P4/p2nNPq1/1p6/4pP1p/bB2B2P/R2QK2R w K -|a1a2 g5h4 e1f1 h4f2|1810|b
18gRN|6k1/5pp1/p5q1/1p2p2p/1P4n1/P3PQN1/2r3B1/3R2K1 b - -|h5h4 f3a8 g8h7 g2e4|1811|hq
0CMKk|8/4R2P/1p6/8/4p1P1/pk4K1/5P2/7r w - -|g4g5 a3a2 e7a7 h1h7 a7h7 a2a1q|1811|noA
0NiX8|8/4p3/r5k1/P7/3P1P1K/8/6p1/R7 b - -|a6a5 a1a5 g2g1q a5g5 g6f6 g5g1|1811|gyA
0aF6H|5rk1/ppp2q1p/6p1/4b3/2bnP3/2N1B2P/PPPQ2P1/R5KR w - -|e3d4 f7f1 a1f1 f8f1|1811|bmy
18f4Y|4r1k1/pp6/3p2pn/3n1qN1/3QN3/8/P4PPP/4R1K1 w - -|d4d5 f5d5 e4f6 g8g7|1812|f
0TPHM|r5k1/5p2/p1q1bbpp/QpNpp3/PP6/3P2P1/4PPBP/2R3K1 w - -|c5b3 c6c1 b3c1 f6d8 a5d8 a8d8|1812|lm
14PLF|2rq1r1k/1p1b1p1p/p3pNP1/4P1N1/3p1P2/3nb3/PP2B3/1K1R3R b - -|h8g7 h1h7 g7g6 e2d3|1812|b
156rw|8/7p/5kp1/1p2B3/p2P1P2/Rb5P/1r6/6K1 b - -|f6e6 d4d5 e6d5 e5b2 b5b4 a3a1|1813|j
0rMIn|r5k1/p5p1/1pp4q/3pN3/4bRQ1/8/PP5P/6K1 b - -|a8f8 f4f8 g8f8 g4c8 f8e7 c8d7 e7f6 e5g4 f6g5 g4h6|1813|gp
1fW8s|6Rk/2pq1p2/1ppp1p1p/5N2/7P/1bPQ4/1P3PP1/6K1 b - -|h8g8 d3g3 g8f8 g3g7 f8e8 g7h8|1813|c
0oDCW|4r2r/5Q2/pk1q4/1p1p2p1/P1pN4/2P5/5PPP/R5K1 b - -|b5a4 a1b1 b6a5 b1b5 a6b5 f7a7 d6a6 d4c6|1813|chm
1TiA2|8/8/1k4p1/p7/3N2p1/3K4/8/8 w - -|d3c3 g4g3 d4e2 g3g2 c3d2 a5a4|1814|nvB
1igp0|r6k/p3n1R1/2n1p3/1p1pPr1q/2pP1P2/6Q1/PPP1N2P/6RK b - -|h5e2 g7h7 h8h7 g3g7|1814|bmpy
0VGMS|8/1b1q3k/p5r1/1pp1Q3/2P5/1P3P2/P6K/4RR2 w - -|f1h1 d7d2 e1e2 d2h6 e5h5 h6h5|1814|cy
0ZA2g|1r2r1k1/q4ppp/p2p1b2/3P4/2Pp4/P2Q4/1P2NPPP/1R1R2K1 w - -|e2d4 f6d4 d3d4 e8e1 d1e1 a7d4|1814|o
0iXvw|8/8/1p5p/p3k2P/P3p3/1P2K3/5P2/8 w - -|f2f3 e4f3 e3f3 e5f5|1814|vz
0Txna|8/6K1/5P2/2k3P1/1p6/8/b6P/8 b - -|a2d5 g5g6 c5c4 f6f7|1815|nB
11OpV|8/1p4pp/p1b2k2/8/1P3Q1P/P5PK/1q6/8 b - -|f6g6 h4h5 g6h5 g3g4 h5g6 f4f5 g6h6 f5h5|1815|cpy
1PZIR|r3r1k1/pb1nq1b1/1p2pnQ1/2pp2B1/3P4/2P1PN2/PP1N1PP1/R3K2R b KQ -|e7f7 h1h8 g8h8 g6f7|1816|hoy
041Zm|3Bk1K1/4P3/8/8/ppp3P1/P7/1P6/8 w - -|d8a5 c4c3 b2c3 b4b3 a5b4 b3b2|1816|nB
13Oqe|4r1k1/p4pp1/2p2q1p/8/NP4Q1/P1P1p2N/2nr1PPP/3RR1K1 w - -|d1d2 e3f2 d2f2 e8e1 f2f1 e1f1|1817|cgjn
0Mr45|5k1r/2p2ppp/p1Bp4/1pb1p3/4P3/P2P1q1b/1PPQ1P1P/R1B2RK1 w - -|d2g5 c5f2 f1f2 f3d1 f2f1 d1f1|1817|cmy
0U50v|8/p7/P7/6p1/5p2/5P2/5kPK/8 w - -|h2h3 f2g1 g2g3 g1f2 g3f4 g5f4 h3g4 f2e3 g4f5 e3f3|1818|wz
0oK88|6K1/2p5/1pk5/8/5P2/8/8/8 b - -|c6d7 f4f5 d7e7 g8g7 c7c6 f5f6|1818|uz
1Ta00|r3q2k/pbp3pp/1p1r4/4Np2/2Q1n3/4P2P/PPP2PP1/3R1RK1 b - -|e8e6 e5f7 h8g8 f7d6 e6c4 d6c4|1818|g
1GykF|8/8/2p4r/3pK1k1/3Pp3/8/8/6R1 b - -|g5h5 e5f5 h5h4 g1h1 h4g3 h1h6|1818|iA
0gvgf|8/5p1k/p5p1/8/6p1/P2q2QK/1P5P/8 w - -|h3g4 d3f5 g4h4 f5h5|1819|bC
0ly9C|rn1qkb1r/pp1b1pp1/7p/1BpP4/4N3/5N2/PP2QPPP/R3K2R b KQkq -|d7b5 e4f6|1819|aj
0AOHu|8/6b1/1nq3kp/5p2/1pNp2pP/1PnP2P1/3QNP1K/2B5 b - -|b6d5 c4e5 g7e5 d2h6 g6f7 h6c6|1819|imo
0GCw4|8/8/3k2p1/P1pPp2p/4P2P/K5P1/8/5b2 b - -|c5c4 a5a6 d6c7 d5d6 c7d6 a6a7|1819|nB
1WlOk|8/8/8/8/4kP2/8/1p2N3/rR2K3 w - -|e2c3 e4d3 e1f2 d3c3 b1b2 c3b2|1819|hv
006fF|r1b4r/pp1k2pp/2nb2q1/1B1p2B1/3p3Q/8/PPP2PPP/3RR1K1 b - -|h7h6 h4g4 d7c7 g5d8 h8d8 g4g6|1819|jy
0Z0fY|5r1k/1pPqp2p/2np1p2/1p2n3/5N2/3P2Q1/1P1B2PP/R6K b - -|f8g8 g3g8 h8g8 a1a8|1819|mpy
1Q5Oc|8/7p/1p4p1/p2nR1k1/1r4N1/7P/5PP1/6K1 b - -|g5f4 g2g3 f4f3 g4h2|1820|b
11Kw5|2kr3r/2p2n2/bpq2p2/p2RpP2/P1P1P1pp/3B4/2Q1N1PP/2R4K b - -|d8d5 c4d5 c6c2 d3a6 c8d8 c1c2|1820|j
1fdGr|8/8/2pk2p1/1p3p1p/1P1K1P1P/P5P1/8/8 b - -|d6c7 d4e5 c7d7 e5f6|1820|z
1AHA4|2r5/p1PR4/5p1P/8/8/4pk2/PP6/2K5 w - -|c1d1 f3f2 d7e7 c8c7 e7c7 e3e2 d1c2 e2e1q|1820|mnoyA
1HhyM|3r2k1/1p3p1p/p4qp1/2P5/1P6/P3Q3/4R1PP/6K1 w - -|e3e7 d8d1 e2e1 f6e7|1821|h
0DPWz|8/8/8/P1p5/8/3k4/1K6/8 b - -|c5c4 b2c1 d3e4 a5a6 e4d5 a6a7|1821|nz
0sI1p|q4rk1/2p2ppp/8/1B2p3/3pP1b1/1P1P1N2/2P2P2/3QK2R w K -|h1h4 g4f3 d1f3 a8a5 e1e2 a5b5|1821|g
05Wyo|8/8/7k/p7/2p1KP2/8/1P6/8 w - -|e4e5 c4c3 b2c3 a5a4 c3c4 a4a3|1821|uz
04bpR|8/5pk1/p7/1p1pPp2/5K1r/2P2RP1/PP6/3Qb1q1 w - -|g3h4 g1g4 f4e3 g4e4|1821|b
0VA1s|4Nk2/pp1P2pp/1b2b3/8/8/1P3PP1/r6P/3R1K1R w - -|d7d8q e6h3 f1e1 b6f2|1821|b
16odL|3R4/p4kpp/1pr5/nN2q3/2P1p3/6PP/P2Q1P1K/8 b - -|a5c4 d2d7 e5e7 d7c6|1821|g
00ldC|3r1r2/pp3pk1/2p1pRp1/6Qp/2P5/P7/1q4PP/5R1K b - -|d8d2 f6g6 f7g6 g5e7 g7h6 e7f8 b2g7 f8f4 h6h7 f4d2|1821|gmoq
07mi1|3kb3/pp3qp1/3Q3p/2pNp3/P1PnP3/1P5P/7K/8 b - -|e8d7 d6c7 d8e8 c7b8 d7c8 b8c8|1822|cy
1LDth|r5k1/1p2nppp/1b4r1/1P4Nq/2b1R3/6B1/3Q1PPP/3R2K1 b - -|e7f5 d2d8 a8d8 d1d8 b6d8 e4e8|1823|cmy
1Hq45|8/p3qk2/P3p2p/2b5/3p4/5QB1/5PPK/8 b - -|e7f6 f3h5 f7g8 h5c5|1823|g
0Ny25|2rR3k/1b2Q2p/p5p1/1p2Pp2/5P1P/P7/BP3qP1/7K b - -|c8d8 e7f6|1823|a
1lU0y|6k1/6p1/5p2/7p/P2Pp3/2P3Pq/4QP2/1r3NK1 b - -|h3g4 e2a2 g8h7 a2b1|1823|g
0w4Ew|2kr4/1pB4r/5p2/5p1p/1R3Pp1/3q4/P4QPP/2R3K1 b - -|h7c7 c1c7 c8c7 f2b6 c7d7 b4d4 d3d4 b6d4|1824|gp
0nOOg|r2qk2r/ppp1bppp/2n2n2/3p3b/8/2NP1N1P/PPP1BPP1/R1BQ1RK1 w kq -|c1e3 h5f3 e2f3 d5d4 e3c1 d4c3|1824|g
0edoE|r2qr1k1/pppn1ppp/3bbn2/3p2B1/3P4/3B1N2/PPPNQPPP/R3R1K1 b - -|e6f5 e2e8 d8e8 e1e8 a8e8 d3f5|1824|y
03TP3|8/p7/5k2/1P6/P6p/5Qp1/5qP1/7K b - -|f2f3 g2f3 f6e5 a4a5 h4h3 b5b6|1824|u
0XRgT|r2q1rk1/p1p2pp1/1p1p3p/3Pn3/2PQ4/2P4P/P3RPP1/2B1R1K1 b - -|f8e8 f2f4 e5d7 e2e8 d8e8 e1e8|1824|g
1O3kP|5rnB/pppkq3/3pbp1p/1P6/3b3Q/4P3/P1PP1PPP/RN2K2R w KQ -|e3d4 e6g4 e1f1 e7e2 f1g1 e2d1|1825|cdj
1R5Zk|r1bq1rk1/p1p1bppp/1p1p1n2/8/2BQPP2/2N5/PPP3PP/R1B2RK1 w - -|c1d2 d6d5 c3d5 e7c5 d4c5 b6c5|1825|hq
1gBlx|5rk1/pbp3p1/3b2qp/1N2p3/8/2BP4/PPP1Q1PP/R4r1K w - -|a1f1 g6g2 e2g2 f8f1|1825|bhmy
0hiTC|5rnk/1p6/p2qP2p/5NpP/PPpp1rP1/2Q5/7K/3RR3 w - -|d1d4 f4f2 h2g1 d6h2|1826|bj
0RlBY|2r2bk1/pb3ppp/1n1p4/1q6/4PPQ1/2Bn3P/B2NN1P1/1R4K1 b - -|b5d7 g4d7 b6d7 b1b7|1826|k
0ENIo|3k4/3P4/P2KP3/1PPB4/2P5/8/3r1p2/8 b - -|d2d5 c4d5 f2f1q e6e7|1826|bn
0IbpB|8/5pp1/4rq1p/3Q2k1/4P1P1/5P2/4K3/3R4 b - -|g5g6 d5f5 f6f5 g4f5 g6f6 f5e6|1826|g
1Jjkm|1r3rk1/ppq1bpp1/2n1pn1p/P2p4/3P3B/2PB1Q2/3N1PPP/RR4K1 b - -|c6a5 h4g3 e7d6 g3d6 c7d6 a1a5|1827|io
1jozX|8/PQ6/2p2pk1/3p2pp/3P4/4PN1P/5nPK/q7 w - -|a7a8q a1h1 h2g3 f2e4|1827|b
0zhRc|8/5pk1/1Q3pp1/R2q4/8/5nPP/5P1K/8 w - -|h2g2 f3h4 g2f1 d5d1|1828|bj
1Dpyi|3r4/8/p1R5/6r1/8/1P2k3/P1R3PK/8 w - -|c6a6 g5h5 h2g3 d8g8 a6g6 g8g6|1828|cA
00Rue|r2qkb1r/pp1nppp1/2p2n1p/3p1b2/3P4/BP2PN2/P1P2PPP/RN1QKB1R w KQkq -|c2c4 f5b1 a1b1 d8a5 b3b4 a5a3|1828|g
0wG0V|4r1k1/pp3pp1/2p1p2p/2Pr2n1/3P1qNP/P5R1/4QPP1/3R2K1 b - -|g5e4 e2e4 f4e4 g4f6 g8f8 f6e4|1828|hmp
0t7Zk|r3k1r1/1ppn1p2/p2p4/3PpR1p/1P2P1nq/P1NB4/2PQ2PP/5RK1 w q -|g2g3 g4h2 d2h2 g8g3 g1h1 g3h3|1828|hjy
1OgfY|3R4/6bk/6pp/2Q5/3pp3/6q1/PP6/3BK3 w - -|e1d2 g3e3 d2c2 d4d3 c2b3 e3c5|1829|jy
0OP1e|4r2k/ppp4p/3pP2Q/8/2P3PP/4K3/PP6/5r2 w - -|g4g5 e8e6 h6e6 f1e1 e3d3 e1e6|1829|imyC
08LZy|2k3r1/pp1r1p1p/1qp1p1b1/2P1Q1B1/3P4/bP5P/P3KPP1/R2R4 b - -|b6b4 g5f4 c8d8 e5b8 d8e7 b8g8|1829|iu
0uamh|5nn1/pp3pk1/2p3Pp/3p2q1/1P1P1Q2/P1PB1PN1/5KP1/8 b - -|g5f4 g3h5 g7h8 g6g7|1829|bgn
0lIJ1|2r2r1k/1b4b1/p4q1p/1p1P2p1/1PP1Q3/P6P/B4PP1/4RRK1 b - -|b5c4 a2b1 f6f5 e4f5 f8f5 b1f5|1830|u
0DZDW|2kr1b1r/pp4pp/2B1bn2/8/Q2P1B2/2P3P1/P6P/qN3RK1 b - -|a1a2 c6b7 c8b7 a4b5 b7c8 b5c6|1830|cmp
0jcmc|r3r2k/4b1p1/p1p1Q1Pp/3p4/2p2q2/6N1/PP2B3/1K1R3R b - -|f4g3 h1h6 g7h6 e6f7 g3g6 f7g6|1830|m
0DWZm|1r4k1/pb5p/1p2Q1p1/3r1p2/6NP/6R1/P4PPK/q7 b - -|g8g7 e6e7 g7g8 g4f6 a1f6 e7f6|1830|g
1PnH1|r3k2r/ppn1q2p/2pb1ppQ/3p1p2/3P4/2N1P1P1/PPP2PP1/R3KB1R w KQkq -|h6g6 h7g6 h1h8 e8d7|1830|v
0b0W0|3r4/3P4/2k1K3/1p2p3/p7/8/1P5p/3R4 b - -|d8d7 d1c1 c6b6 e6d7 h2h1q c1h1|1831|oA
1gt8D|6k1/Q4pp1/5q1p/2p1p3/5P2/8/PrP3PP/3R2K1 b - -|b2c2 a7a8 g8h7 a8e4 f6g6 f4f5 c2g2 e4g2|1831|g
1KLAh|5rk1/p1pp4/1p2p1p1/4P3/3PQB2/7R/P1P1KR2/q5r1 w - -|f4d2 f8f2 e2f2 a1f1 f2e3 f1h3|1831|gpy
1HHHU|8/3r3p/r3k1p1/8/2P5/p1K2R1P/R7/8 b - -|g6g5 a2e2 e6d6 f3f6 d6c7 f6a6|1831|iyA
1ZjYe|R7/5ppk/6b1/8/Q2Pp1qp/4P1N1/P4PKP/2r2N2 w - -|a4e8 h4h3 g2g1 c1f1 g1f1 g4d1|1831|chmp
1UH85|1b5k/1p4pp/p2p1r2/3B4/P2PP2q/2P2bN1/1P3P2/4RQK1 w - -|e1e3 f6h6 f1h3 h4h3|1831|u
1mJcp|4r1k1/p6p/bp1p2pB/3r1q2/P1p1p3/2Q1R1RP/1P3PP1/6K1 b - -|f5e5 e3e4 e5c3 e4e8 g8f7 e8f8|1832|imy
1MQr1|6k1/ppp2p2/3p3p/3Prbp1/3R3q/2P4P/PQ3PPK/5B2 b - -|e5e4 g2g3 h4h5 g3g4 h5h4 g4f5 e4d4 c3d4|1832|g
1A4AJ|3b4/4k3/1p4B1/p1pK3p/P1P2pp1/1P5P/6P1/8 w - -|g6h5 f4f3 g2f3 g4g3|1832|B
0inX5|6k1/5P2/p5pp/1pp1P1N1/5r2/1P3N2/2K5/8 b - -|g8h8 e5e6 h6g5 e6e7 f4f7 e7e8q|1832|mn
0U6bS|r3k2r/ppp2pp1/2p1b3/2b1q3/4P1p1/2NP2P1/PPP2P1P/R1BQ1R1K w kq -|f2f4 h8h2 h1h2 e5h5 h2g2 h5h3|1832|cmpy
11HEs|r1b1RR2/p1p2r2/2pp2kp/8/5B2/8/PPP2KPP/8 w - -|e8c8 f7f8 c8f8 a8f8|1833|ht
1KFDr|2k4r/pp3Rp1/1np1p1p1/8/1q1PP3/8/PPP1Q3/1K1R4 w - -|f7g7 b6a4 b2b3 a4c3 b1b2 c3e2|1833|g
1IDdc|r3k2r/2p3b1/p3q2p/1p1p1b1P/2nP1Bp1/3B4/PPP2QP1/1K1R3R b - -|e8d8 d3f5 e6f5 f4c7 d8c7 f2f5|1833|j
0k2rI|r4k1r/5pbp/pq2b1p1/1B1R4/5Bn1/8/PPP1QPPP/2K1R3 b - -|e6d5 e2e8 a8e8 e1e8|1833|bm
0kVH3|r5k1/p2Rnr2/3p2q1/1P1Pp2n/P3P2p/B4pp1/5PPP/3QRBK1 w - -|d7d6 g3f2 g1f2 f3g2|1833|jny
0hYiw|8/4kpK1/6p1/6P1/5P2/8/8/8 b - -|e7e6 g7f8 f7f6 f8g7 f6g5 f4g5 e6f5 g7h6|1834|wz
1FgCE|8/8/3pPkP1/7p/1p1p3P/6P1/1P6/6K1 b - -|f6g6 g3g4 h5g4 h4h5 g6f6 h5h6 f6e6 h6h7|1834|mnz
1FRhF|6k1/3q1p1p/5RPQ/3br3/p3p3/P2rP2P/6B1/5RK1 b - -|h7g6 f6g6 f7g6 f1f8|1834|bmq
10veM|8/p3Bp1p/6pk/1p1KP3/6PP/8/3b4/8 b - -|g6g5 e7f8 h6g6 h4h5|1834|bB
0a3kJ|1r3r1k/p4p1p/1qp2PpQ/2bpp3/8/2P5/PP4PP/R1B2R1K b - -|f8g8 f1f3 c5f8 h6h7 h8h7 f3h3 f8h6 h3h6|1834|cmpuy
0EHIa|2R2R2/2p3rk/pr5p/2p1N1p1/3pP1P1/nP1P2K1/2P5/8 b - -|g7e7 f8h8 h7g7 c8g8 g7f6 h8h6 f6e5 g8g5|1835|cos
1VmIa|8/5R2/p1kpN2p/1p4r1/1P6/P1n2K2/8/8 b - -|c3d5 e6d8 c6b6 f7b7|1835|b
0caHq|2B5/1p6/p4p2/3P2p1/4Pk2/3p1P2/PP2KR1r/8 w - -|e2f1 d3d2 f2d2 h2d2|1836|nt
1A9gr|8/8/7P/8/6P1/2k5/5PK1/3r4 b - -|d1d6 g4g5 d6d5 f2f4|1836|uvA
1CtBe|r1b2rk1/pp1n1ppp/3p1q2/3P4/3pP3/PN4P1/1P3P1P/R2QKB1R w KQ -|d1d4 f6f3 h1g1 f3b3|1836|g
1SXJe|1r3rk1/5ppp/p1p2b2/4p3/3qP1NP/1P1B2Q1/P1P3P1/2K4R b - -|f6e7 g4h6 g8h8 h6f5 f8g8 f5d4|1836|gh
1KdPT|8/R5k1/6B1/2pP1K2/5P1p/p1r5/8/4b3 b - -|g7f8 f5f6 c3b3 a7a8 b3b8 a8b8|1837|cy
0tcjE|8/6p1/1Bpk1p1p/p4P2/pbK3P1/5P1P/1P6/8 b - -|d6e5 b6c7 b4d6 f3f4 e5f4 c7d6|1837|opB
0RixW|r5k1/1p2B1pp/8/1B1Pnp2/R3nq2/7P/2Q2PP1/6K1 b - -|a8a4 c2c8 g8f7 c8e8|1837|b
0vO4c|8/8/5p2/Pk1p2p1/1P1R3p/3K1P1P/5P2/2r5 w - -|f3f4 c1d1 d3c3 d1d4 c3d4 g5g4 h3g4 h4h3|1837|A
0OyOZ|r5k1/1pp3p1/1pnpb2p/4prq1/3P4/2P1Q2P/PPB2PP1/R3RNK1 b - -|g5e3 f1e3 f5f8 d4d5 e6f7 d5c6|1837|g
0GOAv|r1br2k1/ppp1b2p/4pqpB/8/5RQ1/3B4/P4PPP/3R2K1 b - -|e6e5 d3c4 g8h8 d1d8 e7d8 f4f6|1837|jy
1QYcV|rn3rk1/pp3pp1/2pb1n2/3p2p1/3B4/PN1P1PPb/1qP4P/R2QR1K1 b - -|d6c5 d4c5 b8d7 c5d4|1838|f
0WtmP|2rr2k1/5p1p/1pq1n1p1/p2pR3/P7/1P4P1/1R1Q1PBP/6K1 w - -|e5d5 c6c1 g2f1 d8d5|1838|o
1ioBa|r2r2k1/p4ppp/8/3Q1bq1/8/4PP2/PP4PP/R1B2RK1 w - -|d5c4 f5d3 c4f4 g5f4 e3f4 d3f1|1838|g
1cfav|8/1k2br2/1pp4Q/p1p5/P1PqR2P/3P1K2/2P5/7R w - -|f3e2 d4f2 e2d1 f2f3 d1d2 f3h1|1839|g
0M4wO|r4k2/pp3p1p/1q3b2/3N4/2Bn4/3PK3/PPP3rP/R2QR3 w - -|d5b6 a8e8 c4e6 e8e6 e3f4 f6g5|1839|cg
1NP0i|r2q1r2/1bp2Ppk/pb4Np/1pnn4/8/2N4P/PPQ2PP1/R1B1R1K1 b - -|f8f7 g6f8 h7g8 c2h7 g8f8 h7h8|1840|cjm
0jfs2|5r2/2k3p1/1p1p2np/p1pPp1P1/P1P1P3/2P5/4K1R1/1R6 w - -|g5h6 g6f4 e2d2 f4g2 b1f1 g2f4|1840|g
0tQCA|6k1/Q5pp/3NP3/P2p2P1/3P1q2/5p1P/5P1K/6r1 w - -|h2g1 f4g5 g1f1 g5c1|1840|b
1O0X1|2b1k2r/1p3p2/2pp4/2q1p1p1/1PP1P1n1/3Q2B1/2P1N1PP/r4R1K w k -|b4c5 a1f1 e2g1 h8h2 g3h2 g4f2|1841|cefy
09OT8|3r1rk1/ppp2ppp/2q1pn2/5P2/3P4/2PB4/PP2Q1PP/R4RK1 b - -|f8e8 d3b5 e6f5 e2e8 c6e8 b5e8|1841|ty
0Wf2u|r4rk1/p1p3pp/2pq1P2/3n4/2Q4B/P4P2/2P3PP/R4RK1 w - -|f6g7 f8f4 c4d3 f4h4|1841|s
14m3U|6k1/ppb2pp1/4p2p/N2nP3/1P6/P4q2/2Q2P1P/4R1K1 w - -|a5b7 d5f4 c2e4 f4h3 g1f1 f3f2|1841|cu
1lhnQ|3r1rk1/ppp2ppp/4b3/b1nN4/2B1P3/N4PP1/PPK3P1/3R3R b - -|c7c6 d5e7 g8h8 h1h7 h8h7 d1h1 e6h3 h1h3|1841|cmpy
0xsTR|Q4b1r/p2qkpp1/4pn1p/2p3B1/3n4/2N5/PPP2PPP/R4RK1 w - -|g5h4 g7g5 h4g3 f8g7 g3b8 d4c6|1841|qu
0wi0X|8/1p2k3/p2R4/Pr3PK1/8/8/8/8 w - -|d6b6 b5b6 a5b6 a6a5 g5g6 e7f8 g6f6 a5a4 f6e5 a4a3|1841|uA
0iurp|r5k1/5ppp/8/p1QpPn2/3P1P2/3q1N2/6PP/5RK1 w - -|c5d5 d3f1 g1f1 f5e3 f1e1 e3d5|1841|gmp
0ENyD|r1q5/6pk/p5np/3Qnr2/B4p2/BPP5/P4PPP/3R1RK1 w - -|d5d2 e5f3 g2f3 f5g5 g1h1 c8h3|1842|mqy
0Wiim|r4r2/2R2p1k/p2p3p/1p1Pq1p1/4P3/P4QNb/1PB2P2/6K1 b - -|h7g6 f3h5 g6h7 h5h3|1842|g
1BM2U|5rk1/p4qbp/1prp2p1/3Nn3/4P3/PQ2B3/1P2B1PP/5RK1 b - -|f7b7 d5e7 g8h8 f1f8 g7f8 b3g8|1842|cjoy
1IMZD|8/5p2/3k3p/5P2/p1P3K1/P7/8/8 w - -|g4h5 d6e5 h5g4 h6h5|1843|z
14BH5|3r3k/R2n4/8/8/P4N2/2P2p2/5PpP/6K1 w - -|f4e6 d8b8 a7a8 b8a8|1843|u
00MQl|r1b2k1r/pp3ppp/2p5/2bp4/3N1Pnq/1B2B3/PPP3PP/RN1QR2K w - -|d4f3 c5e3 f3h4 g4f2 h1g1 f2d1|1843|gjm
0uSTj|r5k1/5pqp/3p2p1/2pPn1B1/4P3/1PQ2P1P/2P1B1PK/8 w - -|g5f4 e5g4 f3g4 g7c3|1843|j
16oFD|1k1N1r2/ppp4p/6p1/3p4/Q7/2P1P2B/PP2K1P1/R1B3q1 w - -|d8e6 g1f1 e2d2 f8f2|1844|b
1DhGR|r4rk1/p3b1p1/2p1q2p/n4p2/4n3/2NB1Q1P/PPPP3P/R1B2R1K w - -|c3e4 f5e4 f3g4 e6g4 h3g4 e4d3|1844|g
0g86R|r4rk1/pp3pbp/3p2p1/3Pp1qn/3n4/PP2N3/1BP2PBN/R2QR1K1 w - -|h2f3 d4f3 d1f3 e5e4 f3g4 g5g4 e3g4 g7b2|1844|hy
0rssO|8/p1b3p1/7p/1p1k1PP1/1P1p4/P2K4/3B4/8 b - -|c7b6 f5f6 d5e6 f6g7 e6f7 g5h6|1845|knB
0rL3W|8/pp3pp1/6p1/3kp1PP/6P1/1P2K3/P7/8 b - -|d5e6 h5h6 g7h6 g5h6 e6f6 g4g5 f6g5 h6h7|1845|nz
0b2kE|3kr3/ppR1q1p1/5pQ1/3p3p/3PnB1P/6P1/PP6/6K1 b - -|e7b4 c7c8 d8c8 g6e8|1845|bop
1Bnf2|8/2p3R1/7P/1k4p1/1pp5/4K3/1PP3r1/8 b - -|g2c2 g7g5 b5c6 g5h5|1847|vA
02fKi|r2q1nr1/pp2pk1R/2p1pb2/3p1nB1/3P1NQ1/2N5/PPP2P2/2KR4 b - -|f8h7 g4h5 f7g7 f4e6|1847|go
1JyaI|r2n3k/pbp4r/1p1pp3/5p2/3P1P2/2PBPNq1/PP2Q1P1/R3R1K1 w - -|e2f2 h7h1 g1h1 g3f2 e1e2 f2g3|1848|oy
0KXc1|r4qk1/pppn2p1/4b2p/3pN3/3P4/2PB2PP/PPQ3K1/5R2 b - -|f8d6 d3h7 g8h8 e5g6 h8h7 g6f8 h7g8 c2h7|1848|cjmy
1ifCP|1k1r4/ppp5/8/5p2/8/P1NP1Ppr/1PP1RqQ1/7K w - -|g2h3 g3g2 h3g2 d8h8 g2h2 h8h2|1848|cny
16sTV|3R4/p5pk/2q5/1p3R2/4rB2/6P1/PP3PKP/8 w - -|d8d5 e4d4 g2g1 d4d5 f5d5 c6d5|1848|h
0EI8t|5rk1/2p3pp/Q4p2/1r1q4/1b6/1P5P/PB1P1PP1/R2R2K1 w - -|b2c3 f8a8 a6b5 d5b5|1848|l
0i6gr|5k1r/4Rp1p/p1Np1qp1/2nP4/1p3P2/7Q/PpP3PP/1K6 b - -|c5a4 h3h6 f6g7 e7e8 f8e8 h6g7|1848|o
1imo0|r5k1/pppb3p/3p2pb/8/3PqP2/2P3P1/PP1QN1KP/R3R3 w - -|g2g1 d7c6 d4d5 c6d5 d2d5 e4d5|1848|u
0rvH9|3r2k1/bb4pp/p3p1r1/4N3/q2P1P1Q/8/3R2PP/3R3K b - -|d8d4 h4d8 d4d8 d2d8 a4e8 d8e8|1849|cmt
0Hk7S|1r1r3k/q3Nppp/3Qb3/8/8/P2B2P1/1PP5/1K5R b - -|h7h6 h1h6 g7h6 d6e5 f7f6 e5f6|1849|cm
1OnEi|6q1/R1p5/2kr4/R1p2P2/2P1P1Pp/3P3P/6K1/8 b - -|g8g7 a5a6 c6d7 a7c7 d7c7 a6a7 c7b6 a7g7|1849|impC
00TJN|r3r1k1/pp3pB1/2q3pp/3R1b2/8/P4Q2/BP3PPP/1R4K1 b - -|f5b1 f3f7 g8f7 d5d7|1850|bjmpy
00rqm|2r2r1k/3b3n/p6q/1p1nN3/7P/3P2Q1/PPP2P2/1K4RR b - -|d7f5 g3g8 f8g8 e5f7|1850|bmy
0gabV|r5qk/pp1b3p/3p3B/4p3/1R1bp3/8/P1P2P2/3QRK2 w - -|b4d4 d7h3 f1e2 h3g4 e2e3 g4d1|1850|i
0PNRl|6k1/5ppp/p7/2r4n/1pNqP3/1P1p1P2/P2Q2PP/2R4K w - -|d2b4 h5g3 h2g3 c5h5|1850|bmq
08QRR|5rk1/pp2n1pp/3r4/3P1p2/4pP2/P3K2P/1P6/2RR1B2 b - -|e7d5 d1d5 d6d5 f1c4 f8d8 c1d1|1850|hm
1Uldv|6k1/5pq1/7P/3B1pN1/p2n2Q1/P3R3/7K/1br5 b - -|f5g4 e3e8 g7f8 d5f7 g8h8 e8f8|1850|ch
1KOo1|3r2k1/R4p1p/1Q3bp1/1B1b3r/PP4q1/4P1P1/3N1PP1/1R4K1 w - -|b6f6 h5h1 g1h1 g4h3 h1g1 h3g2|1851|chmpy
0yo5O|6k1/R4pp1/2p1q1rp/3p4/3P3r/P3P2P/4QPPK/6R1 w - -|a3a4 g6g2 g1g2 e6h3 h2g1 h3h1|1851|cm
1WEJh|2k5/1p1R2Q1/p3p3/3pP3/3q3P/P5R1/1P4PK/2r5 w - -|d7b7 d4g1 h2h3 g1h1 h3g4 c1c4 g4g5 h1h4 g5g6 h4g3|1851|g
0RRXu|2r3k1/5p1p/3Qbqp1/1B6/PP4P1/5P2/P6P/1K1R4 w - -|f3f4 e6a2 b1a2 c8c2 a2b3 f6b2|1852|cmp
0jq2E|8/p1p5/1p1k3p/6p1/1PPK4/6P1/P6P/8 b - -|c7c5 b4c5 b6c5 d4e4 g5g4 e4f5|1852|z
0Rs1z|5rk1/5ppp/4p3/3p1n2/6r1/5NPq/PPP1QP1P/4RRK1 w - -|g1h1 g4g3 f2g3 f5g3 h1g1 g3e2|1852|hmy
0C45d|r4rk1/ppp5/3b1qRp/2nPp3/4Q3/3B1P1P/PPP5/1K6 b - -|g8h8 g6g8 f8g8 e4h7|1852|bmqy
1GSi1|8/8/8/2k5/1R2P1P1/1p1r4/4K3/8 w - -|e2d3 c5b4 g4g5 b4a3 g5g6 b3b2 d3e3 b2b1q|1852|fn
1XjT9|6k1/p1q2pp1/1r2b2p/2b5/4PP2/P1pQ2P1/1P4BP/1RB4K b - -|c5a3 b2a3 e6c4 d3c2 b6b1 c2b1|1852|f
0u3go|8/3r1k1p/2p3p1/p1n2p2/2P4P/1P2KP2/P1N1R1P1/8 w - -|c2d4 f5f4 e3f4 d7d4|1852|op
18pUZ|r1bqk2r/5ppp/p2bpn2/3pN3/Q4B2/2N5/PP3PPP/R4RK1 b kq -|c8d7 e5d7 d8d7 f4d6 d7a4 c3a4|1852|hj
0Bc8V|6k1/pp4pn/2pp3p/8/1P6/1r5q/4Q3/2RK1R2 b - -|b3b4 e2e8 h7f8 f1f8 g8h7 f8h8|1853|c
1Hg4R|6k1/2p1bRp1/1rB3Kp/r3P3/pp6/6P1/PP5P/3R4 b - -|e7f8 f7f8 g8f8 d1d8 f8e7 d8e8|1853|cmp
1VU0O|5rk1/1p2rppp/p2p4/2p5/P3P1R1/1BPP2qP/1P4P1/5Q1K b - -|g3e3 f1f6 g7g6 f6e7|1853|h
1bBwy|8/pkp2p2/5p2/8/3PN3/4P2b/PPPBr2b/R6K w - -|a1d1 h3g2 h1h2 g2e4 h2g3 e4c2 d1f1 e2d2|1853|gjy
0Vch0|r3k2r/ppb2pp1/3qp1b1/3p2B1/2Pn2P1/3P1N2/PP2QPB1/R3R1K1 w kq -|f3d4 h8h1 g2h1 d6h2 g1f1 h2h1|1854|cmoy
06dpU|3nrk1Q/p7/1p2p3/3p2q1/3Pp2N/P1P3P1/1P3P1P/7K b - -|g5g8 h8f6 d8f7 h4g6 g8g6 f6g6|1854|y
0k93m|6k1/1R5p/p3Pp1r/8/5P1p/8/1P6/6K1 b - -|f6f5 b7b8 g8g7 e6e7|1855|nA
18y9h|1n2k2r/7p/4qp2/3p4/Q1p2pP1/2P1bN2/1P2K1BP/3R4 b k -|e8f7 f3g5 f6g5 g2d5|1855|hjm
0LDZf|r4rk1/1pqbb1pp/p1n1p3/4Pn2/P2p1B2/2Q2N2/1PN1BPPP/1R3RK1 w - -|c2d4 f5d4 f3d4 f8f4|1855|j
1jEnT|4r3/1p4k1/2n5/p4pR1/5Q1K/PP1p1P2/7P/4rq2 b - -|g7f7 f4f5 f7e7 g5g7 e7d6 g7d7|1856|cy
0ICTk|6k1/1b3rp1/pbp1Q3/8/3q1P2/1P4P1/P4R1P/2R3KB w - -|h1c6 d4f2 g1h1 f2f3 c6f3 b7f3|1857|ct
0A9FS|5rk1/1Q2Rppp/p7/8/3P4/5R1P/q1r2PP1/6K1 b - -|a2a1 g1h2 a1a2 e7f7 a2f7 f3f7 f8f7 b7b8 f7f8 b8b3|1857|v
0SVy1|6rk/6qn/r1pP4/4P2Q/P7/2p2P2/2B2RPK/5bN1 w - -|c2h7 g7g3 h2h1 f1g2 f2g2 g3g2|1859|cg
1GUxH|8/8/3k2p1/p1p2p1p/2p1bP1P/P1P1K1P1/8/3B4 b - -|d6c6 d1a4 c6d6 a4e8 d6e7 e8g6|1859|B
0LEGe|8/6R1/2p1k3/p1P1P3/3P4/4Pp1P/r7/6K1 w - -|g7g3 a2g2 g3g2 f3g2 h3h4 a5a4 g1g2 a4a3|1859|nuA
0gwLj|8/5pk1/1p1P1qp1/2p1Q2p/8/1P5P/r1P2PP1/4RK2 b - -|a2c2 e5f6 g7f6 e1d1 c2a2 d6d7|1859|nu
1l5fW|2r1rk2/1p1b1pq1/pb2p2R/8/2B5/P4P1P/1P1Q1P1K/3R4 b - -|f8e7 d2d6 e7d8 d6d7|1860|bg
15Zyy|3rr1k1/1p3ppp/p1pq4/4N3/1P1Pn3/P4QRP/5PP1/3R2K1 b - -|e4g3 f3f7 g8h8 f7e8 d8e8 e5f7 h8g8 f7d6|1860|gm
01nId|4r3/ppq1b1kp/2b2npQ/6B1/3r4/P2B4/1P3PPP/2R1R1K1 b - -|g7g8 g5f6 e7f6 e1e8 c6e8 c1c7|1860|y
09G7d|8/6p1/3k1p1p/5p1P/8/4P1P1/5PK1/8 b - -|d6e5 g2f3 e5d5 f3f4 d5e6 f2f3 e6f7 f4f5|1861|uwz
1il9N|r5k1/pp1bq1p1/2p5/3p1r1Q/3Pp3/2P2P2/PPB3PP/4RRK1 w - -|h5g6 f5g5 e1e4 d5e4 c2b3 g8h8|1861|v
1HhuU|8/5k2/3B2p1/r1p3K1/5P2/3p4/8/2R5 w - -|d6c5 d3d2 c1d1 a5c5 g5g4 c5d5 f4f5 g6f5|1861|nu
1ZoFD|r4rk1/1b5p/ppp1p1p1/5p2/7Q/4q1N1/PPP3PP/3R1R1K b - -|c6c5 d1d7 f8f7 d7f7 g8f7 h4h7|1861|kpy
0cPf5|5rqk/1r4pp/3p4/2bNp2P/2P1Q3/3B4/R4PPK/8 b - -|f8f2 a2a8 g7g6 a8g8|1861|h
109gK|6k1/5pp1/4b2p/Q1R5/P1Pp1q2/8/2P2PPP/1r3BK1 w - -|c5b5 b1f1 g1f1 e6c4 f1g1 f4c1 a5e1 c1e1|1862|cgp
1FXCF|3rr2k/P5pp/8/4q3/8/1Q6/3p1PPP/R4RK1 w - -|h2h3 e5a1 f1a1 e8e1 a1e1 d2e1q|1862|mnq
1WCMY|1rb1r1k1/5ppp/p1p5/2p3q1/P7/1PNP1Q2/2P2PPP/R4RK1 w - -|f3c6 c8b7 c3e4 e8e4 c6e4 b7e4|1863|t
0xqrT|rn1q2k1/pb1p1rp1/1p2p1Qp/2PnP3/8/B2B4/P1P2PPP/R3K2R b KQ -|b6c5 g6h7 g8f8 a3c5 d7d6 c5d6|1863|ry
04tyQ|3qk1nr/p2rbpp1/1p2p2p/2p1P2Q/2Pn4/1PN1B1PN/P4P1P/3R1RK1 w k -|c3b5 g7g6 h5g4 h6h5 g4e4 d4e2 g1g2 d7d1 f1d1 d8d1|1863|j
107lJ|3r1r1k/ppq4p/6p1/3N4/4Q3/P3B1n1/1P4Pb/R2R3K w - -|h1h2 g3f1 h2g1 c7h2|1863|bj
08vYm|2r2r1k/7p/p2p4/2p1p3/1PP1Pp2/P2P1K1P/6R1/6R1 b - -|f8g8 g2g8 c8g8 g1g8 h8g8 b4b5 a6b5 c4b5 g8f7 b5b6 f7e8 b6b7|1864|nA
1Zdrt|r1bq1rk1/5pp1/p3p1np/1pbp4/6B1/2P1PNB1/PPQ2PPP/R4RK1 w - -|f3e5 g6e5 g3e5 d8g5 e5d4 c5d4 c3d4 g5g4|1864|g
1O9zx|3r2k1/5p1p/6p1/4p1Q1/2Bq2P1/pP3p1P/P1R5/1K6 w - -|g5f6 d4a1 b1a1 d8d1 c2c1 d1c1|1864|cmp
0qFOt|6k1/4nR2/p5Pp/1p1pq3/6Q1/P2P3K/1P4P1/8 w - -|g4g3 e5h5 g3h4 h5h4 h3h4 e7g6 h4g3 g8f7|1864|py
0uNEI|8/8/2p5/4K3/2kPR3/p5R1/2r3p1/8 w - -|e4h4 a3a2 g3g2 c2g2|1864|nA
09sDq|8/8/3R1p1p/P2p1kp1/8/4PK2/2r2P1P/8 b - -|c2c5 d6d5 c5d5 e3e4 f5e6 e4d5|1865|gmpA
1Hyz4|8/5K2/4PR2/6k1/5p2/8/8/3r4 b - -|d1e1 e6e7 g5g4 f6e6|1865|nqA
0z873|2rq1k2/pp1br1bQ/2n1RpB1/3p2N1/5P2/B1P5/P5PP/6K1 b - -|f6g5 e6f6 g7f6 h7f7|1865|bhm
1I3x9|1r3rk1/p5p1/2n5/1ppqp2R/7Q/2PP2P1/PP5P/R5K1 b - -|d5f3 h5h8 g8f7 h8f8 b8f8 a1f1|1866|hy
0YhIz|5k2/R5p1/5n2/4B3/2p1p3/3pP1Pp/5P1P/6K1 w - -|a7c7 d3d2 c7c8 f8e7|1866|nv
19Svj|5k2/1pp1q1p1/pbnrBnp1/3N2B1/8/P4QP1/1PP4P/4R2K b - -|d6d5 g5f6 g7f6 f3d5|1866|kr
0lOJh|2r3k1/1br2pp1/pq2p2p/1p6/4n3/P1NQP3/1P3PPP/1BRR2K1 b - -|e4c3 d3d8 c8d8 d1d8|1866|bmy
1Omo3|r4rk1/ppp2p1p/3q2p1/3p4/3Bn1RQ/2P4P/PPP3P1/5RK1 b - -|c7c5 h4h7 g8h7 g4h4 h7g8 h4h8|1866|cmpy
0dFl6|8/8/8/p1P1P1p1/k1K5/3R4/8/2r5 w - -|d3c3 c1c3 c4c3 a4b5 e5e6 b5c6|1868|A
13zss|1R4k1/p5pp/4p2r/3pQr2/8/5pNq/P4R2/6K1 b - -|g8f7 b8b7 f7g8 e5g7|1868|b
1WGEO|r3kb1r/ppqn1pp1/2p2np1/2Pp4/3P2P1/3B1PN1/PP1B3P/R2QK2R b KQkq -|c7g3 h2g3 h8h1 d3f1|1868|v
0HWxV|5rk1/5p1p/1q2p1pB/3pP3/1Pr1n1Q1/4P3/1P4PP/3R1RK1 w - -|h6f8 b6e3 g1h1 e4f2 f1f2 c4g4|1868|gj
1RJbG|1kbr3R/pp2b3/3P1Np1/5pP1/2Q5/2P5/1PK2P2/q7 b - -|e7f6 c4c7 b8a8 c7c8 d8c8 h8c8|1869|cdot
0lIlG|8/8/6P1/8/5P2/1kb1P3/p7/3R2K1 b - -|a2a1q d1a1 c3a1 e3e4 a1g7 e4e5|1869|uv
1ag85|r3kb1r/pppqp1pp/4Nn2/3P1p2/1n2p3/2N5/PPP2PPP/R1BQK2R b KQkq -|b4d5 c3d5 f6d5 d1d5 d7d5 e6c7 e8f7 c7d5|1870|gkmop
0omR0|5r1k/ppp2p1P/3r2p1/2q5/3R3Q/8/PPP3P1/2KR4 b - -|d6d4 h4f6 h8h7 d1h1 c5h5 h1h5 g6h5 f6d4|1870|y
0XLvY|r2qkb1r/pp1n1ppp/2p1P3/3n4/2BQ4/5R2/PPP3PP/RNB3K1 b kq -|f8c5 e6d7 d8d7 d4c5|1870|n
1arAZ|5k2/p4p2/3Nq3/2K2n2/2P5/P7/1P4Q1/8 w - -|d6f5 e6b6 c5d5 b6b7 d5d6 b7g2|1870|i
1O0If|3qr1k1/4rpb1/p5pp/1pN5/3P4/3QP1P1/PP3RPP/R5K1 w - -|f2f3 e7e3 f3e3 e8e3 d3e3 g7d4 e3d4 d8d4|1870|hmy
0Apwh|r3k3/ppqn1pp1/2p1pnp1/6N1/2PP4/3B4/PP1Q1PPr/2KR3R b q -|h2h5 g5e6 f7e6 d3g6|1870|o
11Cyk|3B4/pp3kp1/8/4p3/4p1Q1/2Pp3P/PP3qP1/7K w - -|g4e4 f2f1 h1h2 f1f4 e4f4 e5f4 d8g5 d3d2|1870|n
1VWkw|r2Q1rk1/ppp1ppbp/2n2np1/4P3/2P5/2N2b2/PP2BPPP/R1B2RK1 b - -|a8d8 e5f6 f3e2 f6g7 g8g7 c3e2|1871|n
0RjQ7|5rk1/ppp2q2/4p2b/4n1p1/3pPn2/3P2BP/PPP3PN/R3Q1KN w - -|h2g4 f4h3 g2h3 e5f3 g1g2 f3e1|1871|gm
0kDWS|1r6/1PN5/3p4/4kpp1/1R6/P3n3/K1P5/8 b - -|e3d5 b4b5 b8b7 b5b7|1872|h
1cyA5|4k2r/p4pRp/2rb4/Pp2p3/8/B2n1P2/P2P1P1P/RN1K4 w k -|a3d6 c6c1 d1e2 d3f4 e2e3 c1e1|1872|c
0gZoz|r3r1k1/p1q2p1p/1ppbp1pB/8/2P5/2P2Q1P/P1P2PP1/1R1R2K1 b - -|c6c5 d1d6 c7d6 f3f6 d6f8 h6f8|1872|m
0mJJ3|2r3k1/1b2bpp1/p3p2P/1p1pN3/3P1P2/1P2qQ2/P1B2R1P/6K1 b - -|e3f3 h6h7 g8h8 e5f7|1873|bnoy
0i3We|8/8/3pp3/2p5/2P5/PP1k2Pp/6P1/7K w - -|g2h3 e6e5 h1g2 e5e4 g2f2 d3d2|1873|uvz
005f3|r5k1/2p1pp2/pp4p1/1q1r4/5P2/2QP2R1/PP6/1K4R1 b - -|d5h5 g3g6 f7g6 g1g6 g8f7 c3g7 f7e8 g7g8 e8d7 g8e6 d7d8 g6g8|1873|m
0OD6e|8/8/4k3/8/5K1p/8/6P1/8 b - -|e6f6 f4g4 h4h3 g4h3 f6g5 h3g3|1874|vwz
0cHTA|6k1/2P1b1pp/4b3/1B1pp3/Q1p5/2N2r2/1PP2qPP/3R3K w - -|d1g1 f2g1 h1g1 e7c5 g1h1 f3f1|1874|cdmp
05R5E|8/8/p7/8/2k5/8/1P3K2/8 w - -|f2e2 c4b3 e2d3 a6a5 d3d2 b3b2|1874|uz
0RRr7|4rrk1/bb1q1p2/p4pNp/7Q/2Bn4/3P4/PPP2PPP/R4RK1 w - -|h5h6 d4e2 g1h1 b7g2 h1g2 d7g4 g2h1 g4f3|1874|cmpy
0hCXr|5rk1/Q5bp/2Ppq1p1/3N1p2/5P2/4P2P/Pr4P1/2R2RK1 w - -|c6c7 e6d5 f1f2 b2f2 g1f2 d5d2 f2f3 d2c1|1875|fgp
0zmII|8/5p2/4p2p/p3PPp1/1k2P1P1/1P6/1K5P/8 w - -|b2a2 a5a4 b3a4 b4a4 a2b2 a4b4 f5f6 b4c4 b2c2 c4d4|1875|z
1hNFo|8/8/3P4/8/5k2/2K2p2/1P1N4/3r4 b - -|d1d2 c3d2 f4g3 d6d7 f3f2 d7d8q|1876|fn
01t6f|r4rk1/2qb2pp/p2bp3/1p1nnN2/1P2Q3/P1P3N1/2B2PPP/R1B2RK1 b - -|d5c3 f5h6 g7h6 e4h7|1876|bjmy
1UwQc|6k1/2pb1pp1/7p/P2P4/1p6/5P2/2P2B1q/R2Q1K2 w - -|a5a6 d7b5 f1e1 h2e5 e1d2 e5c3 d2c1 c3a1|1878|sy
0BZaG|6k1/6p1/1p6/p7/Pb6/1bp5/4RP1P/3R2K1 w - -|e2e8 g8f7 d1e1 c3c2|1878|nv
1Zl66|rn1qkb1r/pp2pp1p/2p1b1p1/3NN3/2BP4/5Q2/PPP2PPP/R1B1K2R b KQkq -|e6d5 f3f7 d5f7 c4f7|1879|bmtx
0qpnE|4b3/6k1/1p2p3/1p1pPP1p/1P4K1/P4PN1/8/8 w - -|g3h5 e8h5 g4h5 d5d4 h5g5 d4d3 g5f4 d3d2|1879|nu
01GJo|b2r3k/6pp/6q1/2QN1p2/2B1rPn1/4PKP1/PP1B4/4R2R w - -|d2c3 e4c4 c5c4 a8d5 c4d5 d8d5|1879|g
0tdmN|3rr1k1/1p3p1p/1p4p1/2bB4/2P3q1/1P3NPb/P1Q2P1P/3RR1K1 w - -|e1e4 e8e4 d5e4 d8d1 c2d1 g4e4|1880|y
1U2uz|4rrk1/3pbpp1/p1q2n1p/p1p1P1B1/8/1PN1Q2P/2P2P2/2KRR3 w - -|e5f6 e7f6 e3e8 f6g5 c1b1 f8e8|1880|r
15GT1|4bk2/6pp/4PP2/p2p1NP1/2p2K1P/P7/1r5r/2RR4 b - -|b2f2 f4e5 f2f5 e5f5|1880|v
1XwPd|8/8/4BR1p/4r1rk/8/6PK/P7/8 b - -|g5g6 e6f7 h5g5 f6g6|1881|h
1Lgw5|2k4r/ppp2p2/3P1q2/2P5/1P1bB1p1/P5P1/2Q4K/2R1R3 w - -|h2g2 h8h2 g2h2 f6h6 h2g2 h6h3|1881|cmp
1GiW4|3r4/p6p/3P1p2/4Pkp1/2N3P1/1P6/4KP1P/8 b - -|f5e4 e5e6 e4d5 e6e7|1881|n
1BVU1|5rk1/p3ppbp/p5p1/2PQBb2/1q2n3/1P3P2/P1P3PP/R3K1NR w KQ -|c2c3 e4c3 d5d4 b4d4 e5d4 g7d4|1882|t
1cTmO|8/KP6/6k1/5p2/pr4P1/4R3/8/8 b - -|f5g4 e3e6 g6h5 e6b6 b4b6 a7b6|1882|A
0RS6q|rn1q1rk1/1pp1n1p1/pb5p/3ppb2/4N3/2PBPNB1/PPQ2PPP/3R1RK1 b - -|d5e4 d3c4 g8h7 d1d8|1882|j
1bT01|8/8/4n3/3KP1kP/6P1/8/8/8 b - -|e6f4 d5d6 g5g4 h5h6|1882|vB
1cmZ7|r4rk1/pq3ppp/1p2p3/2b4Q/1nP1N3/2B2PP1/6KP/3R1R2 b - -|b4c2 e4f6 g7f6 h5g4 g8h8 c3f6|1882|cmry
0jPsU|rn1Q1knr/2N1bpp1/2p4p/p3P3/8/4BNPb/qPP1BP1P/2KR3R b - -|e7d8 e3c5 g8e7 d1d8|1883|br
0Mx4J|r2q1b1r/pp2pkp1/2n2n1p/2p5/3P2b1/1QPB1N2/PP3PPP/R1B1K2R b KQ -|e7e6 b3b7 f8e7 b7c6|1883|g
1T4YT|4r1k1/pp5p/3P2p1/P7/2pQR3/B1Pn3P/6q1/1K6 b - -|g2e4 d4e4 e8e4 d6d7 e4e1 b1c2|1883|n
0wbp5|8/5n2/k3K3/5N1p/5pP1/8/5P2/8 b - -|h5g4 e6f7 g4g3 f5g3|1883|fB
0NvmW|3R4/1PK4p/8/8/7P/8/3k1p2/1r6 b - -|d2c3 d8f8 c3d4 f8f2|1883|A
07c0w|r1b2rk1/ppp1qpp1/3bnn1p/3pp3/4P2N/2PP3P/PPQ1BPPK/RNB3R1 b - -|f6e4 h4f5 e7f6 d3e4|1884|r
0vQPx|1Q3B2/5p2/6kp/6p1/8/Pq4PK/6N1/2q5 w - -|b8b3 c1h1 h3g4 h1h5|1884|b
0jcnR|3Q4/6kp/6p1/1Bp1Pp2/P2b1Pb1/P2P2B1/5PKP/4q3 w - -|e5e6 g4h3 g2h3 e1f1 h3h4 d4f6 d8f6 g7f6|1885|gmp
0diI4|3r1k2/p1p4p/1p2pPpN/8/7q/7R/PPP2PP1/5RK1 b - -|h4d4 h3d3 d4f6 d3f3 f6f3 g2f3|1885|h
0AE9f|2kr3r/pp3ppp/5q2/4n1P1/2P1P2b/PQ2p3/1P2K1PP/R4B1R w - -|g5f6 d8d2 e2e3 h4g5|1886|b
0CKzc|2k3r1/1pp5/p3N2r/3P4/2P1p2p/P4pPq/1P3P1P/R3Q1RK w - -|e6f4 h3h2 h1h2 h4g3|1886|bjmpy
1cYp0|3R4/4k1pp/8/3B4/8/4b1PP/Pr1n3K/6B1 w - -|g1e3 d2f3 h2h1 b2h2|1886|bj
1Tz7d|r4k1r/pbp2Npp/1pnP4/b7/2BP2nq/2N5/PP3PPP/R1BQR1K1 w - -|d1f3 h4h2 g1f1 h2h1 f1e2 c6d4|1887|y
0xDq7|3r2k1/p2bppb1/3p2p1/q1r3Pn/1p1NP3/1P2BP2/P1PQN3/1K1R3R w - -|d4f5 a5a2 b1a2 c5a5 a2b1 a5a1|1887|cmp
1B8of|r3r1k1/p2R3p/1p2nRp1/2p1Nn2/2P2P2/8/PBP4P/6K1 b - -|a8d8 f6e6 e8e6 d7d8|1888|koy
0CQhq|r4rk1/pp4p1/4p1p1/q1b1n3/8/2N5/PP1QBPPP/3R1RK1 w - -|d2g5 e5f3 e2f3 c5f2 f1f2 a5g5|1888|jmy
10fQW|8/p7/1p1p1kp1/2pPp3/2P1P1P1/1P6/P5K1/8 w - -|g2g3 f6g5 a2a3 a7a6 a3a4 a6a5 g3h3 g5f4|1889|uwz
1F1l7|rn1qr1k1/pp1b1ppp/5b2/3p4/Q7/5N2/PPPPBPPP/R1B1R1K1 w - -|e2b5 e8e1 f3e1 d8e8 e1f3 d7b5|1889|q
12uRI|3R4/1P3pkp/4p3/4r1P1/8/5K1P/3p2P1/8 b - -|e5d5 d8d5 e6d5 f3e2 d2d1q e2d1|1890|A
0cbAI|1r4k1/6b1/pq3B2/5p2/4p2Q/1b3P1P/2P5/1KN4R w - -|f6g7 b3a2 b1a1 b6b1|1890|bj
1My0j|r1b1k1nr/p1pp1ppp/1pn2P2/8/8/3BbN2/PPP2PPP/RNB1K2R b KQkq -|e3c1 f6g7 c1b2 c2c3|1890|nv
0mf5n|8/8/7p/5KP1/5p2/8/4kPP1/8 b - -|h6g5 f2f3 e2f2 f5g5|1890|ruz
07bYd|6k1/2b5/6K1/6P1/4R2P/5P1q/8/8 b - -|h3f3 e4e8 f3f8 e8f8 g8f8 g6h7|1890|vy
120sB|2Q5/4R2p/p1p2r2/1p1p2k1/1P4p1/2P4q/P6N/7K w - -|e7g7 g5h6 c8g4 f6f1 g4g1 f1g1|1891|hvy
0FsiP|8/p1R3p1/1pB2k2/4p3/PPP5/2K2Ppb/8/8 w - -|c6e4 g3g2 c7c6 h3e6|1892|nv
07vUA|1r4kb/3P3p/ppb1qnpB/2pN4/P1P2Q2/7P/1P3R2/6K1 b - -|f6d7 f4b8 d7b8 f2f8|1893|bmq
1HSCY|r5k1/1p1qb1p1/2n3Pp/p1p2r1P/2PpNB2/P2P2Q1/1P6/4RRK1 w - -|e4d6 e7d6 f4d6 f5g5 g3g5 h6g5|1893|h
1I4uo|4r2k/ppq2r1p/1npb1pQ1/3p3R/3P4/1PN1pP1P/P1P2P2/6RK b - -|e3f2 h5h7 f7h7 g6e8 d6f8 e8f8|1894|cy
0HC1B|r2q1rk1/pp2pp1p/6pQ/3p3B/4P3/2N5/PP1K4/n6R b - -|d5e4 d2c1 d8d4 h5g6 d4g7 g6h7|1894|v
0lRit|1k3r2/ppq4r/2p1Q3/6B1/3P3P/6b1/PPP2P2/R4RK1 w - -|f2g3 c7g3 g1h1 h7h4 g5h4 g3h4 h1g2 h4g5 g2h2 f8h8|1894|y
0V9en|5k2/p4p1p/7B/2p1n3/6R1/r6P/5PP1/6K1 b - -|f8e8 g4e4 f7f6 f2f4 e8d7 f4e5|1894|h
1cAoY|6kr/p2q2n1/2p1R1Q1/3p2N1/8/5P2/PPP5/2K3Rr w - -|g1e1 d7e6 g5e6 h1e1 c1d2 e1e6|1894|hk
1HMXP|r3k3/pp1b1pp1/2p1p3/3pP3/3P2p1/3BKPr1/PPP3Pq/R3Q2R b q -|h2g2 h1h8 e8e7 e1b4 c6c5 b4c5|1895|c
1hvul|4r2k/ppp4p/4B1p1/2b5/3N4/2P5/PPQB3q/4RK2 w - -|c2e4 e8f8 e6f5 f8f5 e4f5 g6f5 e1e8 h8g7|1896|y
0ggMG|r2k4/1R6/pb4Q1/1p6/3q3P/8/PP1N1PP1/3Rr1K1 w - -|d1e1 d4f2 g1h2 f2h4|1896|bg
1lKdS|4B3/8/4p3/2k3K1/1p1n4/6P1/7P/8 w - -|h2h4 b4b3 e8g6 d4f5 g3g4 b3b2 g4f5 b2b1q|1896|n
1lbZt|r4r2/pp5k/2p5/6pp/2Q1p3/PP1nq2P/KB4P1/3R3R b - -|d3b2 d1d7 h7g6 c4e6 f8f6 e6e7|1897|y
1NvY0|r4rk1/1bqn1ppp/pp2p3/4P3/PPP3P1/2RB1N2/4RQ1P/6K1 b - -|a8c8 d3h7 g8h7 f2h4 h7g8 f3g5|1897|mpy
0Y5FE|1r2r3/5pp1/3b4/2pkP2p/3pR3/PP4P1/K2B3P/4R3 b - -|d6e5 e4e5 e8e5 e1e5 d5e5 d2f4 e5e4 f4b8|1897|imp
0AyuM|r1bqk2r/ppp2ppp/2n5/2bpp3/6n1/3P1NP1/PPPNPPBP/R1BQ1RK1 w kq -|f3e1 c5f2 f1f2 g4e3 d2b3 e3d1|1897|lmy
0mp0b|4R1rk/pp4pp/2p5/8/6q1/7r/PPQ2P1P/4RK2 b - -|h3h2 e8g8 h8g8 c2b3 g8f8 b3a3|1898|p
0Aeof|r6k/1b4b1/p1q1p1pN/1p6/8/7Q/PP3PPP/4R1K1 b - -|g7b2 h6f5 h8g8 f5e7 g8f8 e7c6|1898|gjy
0PrrW|r1b1kb1r/ppp1qppp/2n2n2/8/2B5/1QNpBN2/PP3PPP/R3K2R b KQkq -|c8e6 b3b7 a8b8 b7c6|1898|g
1ToPO|rn2nrk1/p3bppp/4p3/6P1/qp1NPP2/2p1B3/P1P3QP/1K1R1B1R b - -|b8c6 f1b5 a4a3 e3c1 c6d4 c1a3 d4b5 a3c1|1899|v
1WYEQ|6k1/p4N1p/2P1n1p1/8/1K6/7P/6P1/8 w - -|f7d8 e6d8 c6c7 d8c6 b4c3 c6e7|1900|fvB
0fwK1|8/8/p7/1P4Bp/1Pb4P/2Kp1k2/8/8 b - -|f3e2 c3c4 d3d2 g5d2|1900|fB
1aQm0|3r1rk1/pp2Rppp/1np5/5Q2/7P/P7/B2q1PP1/R5K1 b - -|d8d7 f5f7 f8f7 e7e8|1900|bhmy
11Ei8|r1b1k1nr/p2n1ppp/1q2p3/1p2N2Q/1bpP4/2N1P3/1P1B1PPP/R3KB1R b KQkq -|g7g6 h5f3 d7e5 f3a8|1900|h
1Pzsk|4r2k/p4Rp1/6qp/8/3r4/P4Q2/1P2p1PP/4R1K1 w - -|e1e2 d4d1 g1f2 e8e2 f3e2 g6f7|1901|r
1TNqp|3r1rk1/1p3pp1/p6p/2qBRb2/1n5P/5N2/PP1Q1PP1/3R2K1 b - -|b4d5 e5f5 c5b4 f5d5|1901|f
1WJkN|r3n2k/p2R1Qbp/2b3p1/qN6/3B4/2N5/PP4PP/6K1 b - -|c6d7 f7f8|1901|ah
0yAjs|8/2kr4/1p4R1/4N2p/8/P2p3P/3n1PPK/8 w - -|e5d7 d2f1 h2h1 d3d2 d7e5 d2d1q|1901|n
1lI0u|rnb1kb1r/1p1n1ppp/p3p3/3pP3/1q6/P1N1BN2/1PPQ1PPP/R3KB1R b KQkq -|b4b2 a1a2 b2a2 c3a2|1902|l
1H1U2|1r6/2q2bQR/3bk1p1/1r1p1pP1/p1pPnP2/P1P5/BP2R3/2B3K1 b - -|b8f8 g7f6 e6d7 h7f7 f8f7 f6f7|1902|hjo
0k7TZ|8/pp3R2/6kp/1P5N/n5P1/3r4/2r4P/5RK1 b - -|d3d2 f7g7|1902|a
0O3Jh|r3kbnr/pp2pppp/2p5/3p1b2/2PP1B1N/NQ1n4/PP2PPPP/R2KqB1R w kq -|d1c2 d3b4|1902|aj
1AYfm|8/pk1b3Q/2p1p3/2P1n3/1q2pB2/4P3/5rPP/R5K1 b - -|b4b2 f4e5 f2g2 g1h1 b2a1 e5a1|1902|h
11jpx|r1bq1k2/p2nrp2/2p2N2/1p1pP1Q1/7P/1P6/1PP2PP1/2KR3R b - -|e7e5 f6d7 c8d7 g5e5|1903|r
1kqCI|rn3rk1/p1Bqppbp/bp4p1/8/3PQ3/2N2N2/PPP2PPP/R3K2R w KQ -|e4a8 b8c6 f3e5 g7e5 a8c6 d7c6|1903|l
0DDZp|3Q3k/1p2r1p1/p1p1p1Rp/5p1P/1q5r/4P1R1/5KP1/8 b - -|h8h7 g6h6 g7h6 d8g8|1903|bm
0GtEu|r4rk1/1pq2p1p/p1nbp1p1/3p4/3P4/1PN1PQ1P/P2N1PP1/R1B2RK1 w - -|e3e4 c6d4 f3d3 c7c3 d3c3 d4e2 g1h1 e2c3|1903|gjmp
1UQPP|4r1k1/ppp1rppp/2P5/2b5/5p2/2N2P1q/PPP1B2P/R1BQR1K1 w - -|g1h1 e7e2 e1e2 h3f3 e2g2 f3d1 c3d1 e8e1 g2g1 e1g1|1904|ck
1Nh1y|5rk1/Q1B2pp1/8/2Pq4/1r6/3p3P/P1P2PP1/5RK1 w - -|c2d3 f8a8 a7a8 d5a8|1904|l
0EtnL|2r5/1b5p/1p1r1kp1/p2p4/P2Kp3/1BP1RP1P/1P4P1/3R4 w - -|d1f1 c8c4 b3c4 d5c4 d4c4 b7a6 c4b3 a6f1|1904|ijmp
0EEFr|6k1/1b1nB1p1/pq1p3p/1p6/4P1n1/P1N5/1PPQ1rPP/R3R1K1 w - -|d2d6 f2f1 g1f1 b6f2|1904|bjmpy
00Yuf|5rk1/n1q2ppp/1p1bpn2/1B1p1b2/NP1P4/P3PN2/3B1PPP/3Q1RK1 w - -|b5e2 f5c2 d1a1 c2a4|1905|s
0SfqL|r1b1k1nr/1pp2pp1/p1n4p/3q4/Qb1P4/2N2N2/PP3PPP/R1B1KB1R w KQkq -|a4b4 d5e6 e1d1 c6b4|1905|r
0Ozbu|2rr3k/1bq2p1p/p3pNp1/4B3/8/1B2R3/PP4PP/R5K1 b - -|c7c6 f6d5 h8g8 d5e7 g8f8 e7c6|1905|gj
0EkRF|8/P7/8/4bBp1/6Pp/1R5K/3r4/5k2 w - -|b3f3 f1g1 f3f1 g1f1 a7a8q d2h2|1905|cv
0gkbK|R7/5p1k/4p1pp/1p2P3/1PqPQ3/3n1NP1/2r2PP1/6K1 w - -|a8f8 c2c1 g1h2 c1h1 h2h1 d3f2 h1h2 f2e4|1905|gmp
1bYvV|2r5/1b3p1p/3kpp2/8/p1B4P/P3RP2/1P2K1P1/8 w - -|e3c3 c8c4 c3c4 b7a6 e2d3 d6d5|1905|hm
1OTE5|7r/1p1q2k1/p2p2p1/3Pb1Qp/2Pp4/1P1P2P1/P5K1/2B2R2 w - -|c1f4 e5f6 g5f6 g7f6|1906|l
1l2lj|8/8/8/1p6/p7/P7/1KP5/3k4 w - -|b2c3 d1c1 c3b4 c1c2 b4b5 c2b3 b5c5 b3a3 c5c4 a3b2|1906|z
0XvGG|6k1/6p1/2B1pp2/7b/3PPK1p/1r3P1P/R5P1/8 w - -|d4d5 g7g5|1906|a
169ph|2rq1k2/pp4pp/2p1Qb2/3p2B1/8/3P1R2/P4PPP/6K1 b - -|d8e8 f3f6 g7f6 g5h6|1906|bm
18V4E|1k1rr3/ppq5/6p1/1P3p2/5Pn1/P3B1Np/4RP1P/4QRK1 w - -|b5b6 c7c6 b6a7 b8a8 f2f3 g4e3|1906|v
0g4E7|4rrk1/p1q3p1/2p5/2Ppbp1p/N6P/1P2B2Q/P5P1/3R1RK1 w - -|f1f5 f8f5 h3f5 e5h2 g1h1 e8e3|1906|jy
0rGdR|4kb1Q/p1q2p2/1p2p3/3pP3/2rN3P/8/P4PP1/3R2K1 w - -|h4h5 c4c1 d1c1 c7c1 g1h2 c1f4 h2h3 f4d4|1906|g
06ala|8/1p5p/p5p1/4kp2/7r/P1N1K3/1P1R3P/8 w - -|c3d5 h4h3 e3f2 h3h2|1907|s
1Ghju|2k1r3/p1p2p1p/2R5/8/8/8/PPQ1KPP1/7q w - -|e2d2 h1e1 d2d3 e1e4 d3c3 e4c6|1907|sy
1g6ER|8/p7/1pp1k3/P5p1/1PP1Kp1p/5P1P/6P1/8 b - -|c6c5 a5b6 a7b6 b4b5 e6f6 e4d5|1907|uwz
1OIh5|7k/pp2P1p1/5q1p/8/1Q6/P2Pp3/1P5P/5K2 w - -|f1g2 f6f2 g2h3 f2f3 h3h4 g7g5|1907|cC
0PVaB|8/8/p7/PpPp1k2/1KbP4/2P5/8/8 b - -|c4d3 c5c6 f5f4 b4c5|1907|B
13ym1|4r3/2qbr1bk/pp1p2pp/3P1p2/2PBn3/1P1Q1BPP/P3R3/4RNK1 b - -|e4c5 e2e7 e8e7 e1e7 c5d3 e7g7 h7h8 g7d7|1907|j
0aUJT|2r5/p6p/4k3/4pp2/3p1PK1/1P1P2P1/P1P4R/8 w - -|g4f3 e5e4 d3e4 c8c3 f3e2 c3c2 e2d3 c2h2|1908|isA
1dBEk|r1bq1r2/pp4kp/3ppnp1/2n5/2PN4/P1N5/1P1Q1PPP/R3KB1R w KQ -|a1d1 f6e4 d2e3 e4f2|1908|x
0kueb|8/8/8/q1p5/3k4/1P1P4/1K2N3/2R5 b - -|d4e5 c1c5 a5c5 d3d4 c5d4 e2d4 e5d4 b2a3 d4c5 a3a4 c5b6 a4b4|1908|gmvw
0jfu0|8/1n6/P1k5/8/1KP5/8/8/8 b - -|c6b6 a6b7 b6b7 b4b5 b7c7 b5c5|1908|nvw
0rDV1|r3rbk1/1R1n2pp/2pp4/4pPPQ/2P1P3/2q4P/6B1/1R5K b - -|a8a1 h5e8 a1b1 b7b1|1908|f
1eit4|8/8/2p1p3/p3P2k/P1pP4/4K3/8/8 b - -|h5g5 e3d2 g5g6 d2c3|1908|z
0GHa2|8/k4p2/1p6/p3pQP1/P3P2K/2P5/7q/8 w - -|f5h3 h2h3 h4h3 b6b5|1909|C
0ZMFQ|2RR4/r4pkp/1p2p3/2p1P1K1/2P5/1p2P2P/5rP1/8 b - -|f2g2 g5h5 f7f5 d8g8 g7f7 g8g2|1909|ivA
1OUmB|4r2r/1p1q2k1/p1b1Rpp1/8/2PP4/2P5/2B2PP1/R3Q1K1 w - -|e6e8 h8h1 g1h1 d7h3 h1g1 h3g2|1909|chmp
0KKzx|rnbqk2r/pp3ppp/3p1n2/b1pP4/8/P1N1PN2/1P3PPP/R1BQKB1R b KQkq -|f6e4 d1a4 b8d7 a4e4|1909|g
0dg12|2k2R2/1p4p1/p1p1p3/4p1p1/1P2Q3/PKN1b2r/4r1q1/R7 b - -|c8c7 e4e5 c7b6 c3a4 b6a7 e5b8|1909|c
1b2td|r1b1k2r/ppp2ppp/3P4/2bN4/2q3n1/4PN2/PP1QK1PP/R4B1R w kq -|e2d1 c4d5 d2d5 g4e3 d1d2 e3d5|1910|gkmopy
0lKYx|3r3k/p1pB2pp/8/3QPp1b/1r6/5P1q/PP5B/R4RK1 w - -|e5e6 b4b2 f1f2 b2f2 g1f2 h3h2|1910|kpy
0Q1u6|8/6b1/1p6/1k2pPP1/4K3/8/8/8 b - -|b5c5 f5f6 g7f6 g5f6 c5d6 e4f5 e5e4 f5g6 e4e3 f6f7 d6e7 g6g7|1910|nvB
0fxOa|2r2k2/pp1r1pp1/2q3n1/4PPNQ/3p3P/1P6/P7/R5RK w - -|g1g2 c6g2 h1g2 g6f4 g2f3 f4h5|1910|gmpy
1THDq|3r4/p3r1k1/q5p1/3p3p/1n4P1/1P6/PP3P1Q/1K1R2NR w - -|a2a3 a6d3 d1d3 e7e1 d3d1 e1d1|1910|cm
1LQiU|rnb1k2r/pp3Npp/1qp2n2/2b5/4p3/1B1P4/PPP2PPP/RNBQK2R w KQkq -|f7h8 c5f2 e1f1 c8g4 d1d2 e4e3 d2f2 e3f2|1911|nx
1jlcV|r1brn1k1/p3ppbp/2p3p1/q2p4/3P4/P1NBB2P/1PP2PP1/1R1Q1RK1 b - -|c8a6 b2b4 a5a3 b1b3 a3b3 c2b3|1911|lq
0iG6X|3r4/3rpk2/p4p1p/1p4p1/2bNP1P1/P1P1K2P/1P1R4/3R4 b - -|e7e5 d4c6 d7d2 c6d8 d2d8 d1d8|1912|t
0fblR|r3kb1r/ppq2ppp/2np4/1B1Qp1N1/4P3/8/PPP2PPP/2KR3R b kq -|h7h6 g5f7 c7f7 b5c6 b7c6 d5c6 f7d7 c6a8|1912|gox
14jrh|rn2k1nr/pp3pp1/2p1p3/q2pP1Np/3P3P/3B1QR1/2P2PP1/1N3K2 b kq -|a5c7 g5f7 c7f7 d3g6 f7g6 g3g6|1912|hmx
1kJUp|8/1p6/p1pk4/8/PP1K4/8/2P5/8 b - -|b7b5 a4a5 c6c5 b4c5 d6c6 c2c3|1912|uvwz
0Q0C9|8/1Q6/1p1k4/3Pp3/1P4p1/3q4/7P/5K2 w - -|f1g2 d3d5 b7d5 d6d5|1912|C
1Xh1c|rnbq1rk1/pp4pp/3bpp2/1N1n4/3Q4/1P2P3/PBP1B1PP/RN3RK1 w - -|e2f3 d6e5 d4d2 e5b2|1912|i
0h7VV|2r3k1/pp3p2/5bb1/1q6/4p3/6N1/PPP3PP/1KQR3R w - -|g3f1 c8c2 c1c2 e4e3 c2g6 f7g6|1912|hm
1ISDA|5rk1/ppp2pp1/3r4/5n1B/1PPpRP1q/5Q2/P2B1P2/R5K1 w - -|f3g4 d6g6 g4g6 f7g6|1912|h
0zSyA|8/p5pk/2p5/2Pp3p/1P5P/P3rRP1/6K1/8 b - -|e3f3 g2f3 a7a6 a3a4 h7g6 b4b5|1912|u
1AbgT|5b2/4Npkp/p7/1p6/3Pp1QP/4P3/q4PPK/8 b - -|g7f6 e7g8|1913|a
0wyU2|2k5/1pp5/p7/3P4/6q1/2PQ4/PP3RP1/1K5r w - -|b1c2 g4a4 c2d2 h1d1 d2e2 d1d3|1914|i
05V7Z|Bn2r1k1/p4ppp/3p4/2p3bP/3p2P1/1P1Q4/1PP1N2q/R2NK3 w Q -|d1f2 h2g1|1914|ah
0uwtt|3rkb1r/ppq2ppb/2n1p2p/2ppPn1B/5PQN/2PP4/PP1N2PP/R1B2R1K b k -|f5h4 g4e6 f8e7 e6f7 e8d7 h5g4 h7f5 g4f5|1915|hx
1XpoJ|3r1k2/8/2b5/R3p3/1p2P3/3Bb3/PPP2r2/1K2R3 w - -|e1e3 f2f1 d3f1 d8d1|1915|bdm
1ml9H|7q/p1Q5/1p3pk1/8/4P1K1/5PP1/P7/8 w - -|e4e5 f6f5 g4f4 h8h6|1915|bC
1AprB|r1b4r/2qp1pkp/4pQp1/p2pb1B1/6N1/8/PPP2PPP/R4RK1 b - -|e5f6 g5h6 g7g8 g4f6|1915|bo
0enyz|5brk/6p1/4B1R1/p2pqP1P/2n5/2Pb4/Pr3BQ1/6RK b - -|h8h7 g6h6 g7h6 g2g8|1915|bj
0zYi2|r4rk1/pp3pbp/1q2p1n1/3p1pB1/3Pn2N/2P2N1P/PP1Q1PP1/R3R1K1 w - -|d2c2 e4g5 f3g5 g6h4|1916|k
05Ryc|k2rrn2/p1Q5/1p6/3q4/8/2N3B1/PPP2P1P/1K2R3 w - -|e1e8 d5h1 e8e1 h1e1 c3d1 d8d1|1916|cd
1HTsL|2k5/p1p4Q/2p3p1/5q2/1p2p1b1/4B3/PPP2PnP/R4RK1 w - -|g1g2 g4f3 g2g1 f5g4|1916|b
1iysN|2r4k/p6p/4P1p1/3Q1pq1/2Pb4/5P2/PP4KP/R3R3 w - -|g2f1 g5g1 f1e2 g1e3 e2d1 e3d3|1916|y
0Pvnt|6rr/1kqn1Q2/1pn1p1p1/p2pP1b1/2pP4/2P2PB1/PP1NN1PP/2R2R1K w - -|c1c2 c6d8 f7g8 h8g8|1917|l
0p3r4|1kr5/ppr2pp1/3Q4/6Pp/5P2/4b2P/PPq5/K2RR3 w - -|e1e3 c2d1 d6d1 c7c1 d1c1 c8c1|1917|cdgmq
1Dlci|8/k2K4/6p1/p4p1p/Pq5P/4Q1P1/8/8 b - -|b4b6 e3b6 a7b6 d7d6 g6g5 h4g5|1917|C
0Ui2q|8/3k2K1/8/5P2/8/8/4R2r/8 w - -|f5f6 h2e2 f6f7 e2g2 g7f6 g2f2|1917|fA
0xCkz|2R3rk/pp2Q1p1/7p/3p4/3P2P1/3q3P/PPR2p2/3n1K2 w - -|e7e2 d3h3|1917|a
1RPfm|5k2/3b2BQ/p3p3/5p2/8/3q2P1/P1r2PK1/8 b - -|f8e8 h7g8 e8e7 g8f8|1917|b
1GoOz|1rk5/4b3/2P1N1pp/r2pP1p1/6P1/6PP/2Q5/6K1 w - -|c2g6 a5a1 g1f2 b8b2 f2e3 a1a3|1918|y
17vts|3r1kb1/p3q3/1p2P1Q1/2p2P2/3r4/1P1P2P1/P6P/R2R2K1 w - -|g3g4 e7h4 g1h1 d4g4 g6g4 h4g4|1919|l
0MtOl|rn2k1r1/pp1q1p1p/2pp1bn1/6B1/4P2Q/2N2N2/PPP2PPP/R3K2R w KQq -|h4h7 g8h8 h7h8 f6h8|1919|l
1GgJu|r1bqk2r/pp2pp1p/6p1/3n2Q1/1P1b4/8/P2B1PPP/3RKBNR b Kkq -|d4f6 f1b5 e8f8 g5d5 d8d5 d2h6 f6g7 h6g7 f8g7 d1d5|1919|mq
1d0Rz|6k1/Q1P2pp1/8/8/1P5p/P5K1/6P1/4r2r w - -|g3f3 h1f1 a7f2 f1f2 f3f2 e1c1|1919|yC
0xn7f|8/4b2p/1k2Np2/1p1P1P2/pP6/P1K1p3/7P/8 b - -|e7b4 a3b4 e3e2 c3d2|1919|f
0R3mV|r4rk1/p2q1p1p/8/3p1p2/4R2N/8/PbP2PPP/1R1Q2K1 w - -|h4f5 d7f5 e4g4 b2g7 d1d4 f7f6|1919|fv
02MXX|5r1k/1N4pp/p7/4P3/3p4/3Q1nPb/PP3P1P/4R1K1 w - -|g1h1 h3g2 h1g2 f3e1 g2f1 e1d3|1920|gp
0PLJC|6k1/3P2pp/2q2p2/1pBb4/1P6/2P3Q1/6rP/R4K2 b - -|c6d7 g3b8 g8f7 a1a7|1920|h
1Z43d|r1b1kb1r/ppp1qppp/2n2n2/8/2B5/1QNp1N2/PP3PPP/R1B2K1R b kq -|c8g4 b3b7 a8b8 b7c6|1920|g
0WYcg|r3k2r/ppp2ppp/1n1bp3/5b2/3P4/2Q1PBBq/PP1N1P1P/R3K2R b KQkq -|d6g3 h2g3 h3h1 f3h1|1921|l
0Mvwc|rn2Q1k1/ppp2ppp/8/2b5/2P3b1/3P1qP1/P2B1P1P/R3R1K1 b - -|c5f8 e8f8 g8f8 d2b4 c7c5 b4c5 f8g8 e1e8|1921|cdmp
0TcR6|1r4k1/1r2bp1p/pBpRb1p1/2P1p3/N3P3/P5P1/1P3P1P/4R1K1 w - -|d6c6 e6d7 c6c7 d7a4 c7b7 b8b7|1921|i
1UROK|8/8/6P1/5N2/8/3k1p2/7r/4K3 b - -|d3e4 f5g3 e4f4 g6g7 f4g3 g7g8q|1921|n
1Ju0n|8/6p1/5b2/8/kp6/p7/Q1K5/8 w - -|c2b1 b4b3 a2b2 a3a2 b2a2 b3a2|1921|ny
1gNGk|4r1k1/pp3ppq/2p5/8/8/B1P5/P1P3Q1/3R2K1 w - -|a3e7 h7h5 d1d7 e8e7 d7e7 h5c5|1921|m
1hzcH|3rr3/1p3kpp/2p5/4p3/p1Pn4/P1B3P1/1P3PKP/3RR3 w - -|f2f4 d4c2 d1d8 c2e1 c3e1 e8d8|1922|r
1knQt|6k1/p3pp2/5bpp/q7/P2P1Q2/1rr2N1P/5PP1/1R3RK1 w - -|f4h6 c3f3 g2f3 f6g5 b1b3 g5h6|1922|lm
1eINL|5rk1/1p3ppp/4p3/rQn5/2P5/q4N2/1R1PBPPP/4K2R w K -|b5b4 a3b4 b2b4 a5a1 e2d1 c5d3 e1e2 d3b4|1922|gq
0kRIT|3r2k1/1p3p2/5p1B/5Q2/3r4/8/Pq3PPP/R1R3K1 w - -|f5f6 b2c1 a1c1 d4d1 c1d1 d8d1|1922|cdm
0nT1f|8/1pp5/p4r1k/3r1P2/6p1/P3Q3/1P4KP/8 b - -|h6h5 e3e8 h5h4 e8h8 h4g5 h8g8 g5f4 g8d5|1922|gC
0kG2R|8/1p6/pp1k4/3Pp1pp/PP2Pp2/3K1P1P/6P1/8 b - -|h5h4 d3c4 d6c7 a4a5 b6a5 b4a5|1924|wz
1gx8I|r1b2rk1/ppp2ppp/6n1/3Pp1N1/P3P1n1/2PBB3/2QK1P1q/3R3R b - -|h2g2 d1g1 g4e3 d2e3 g2h1 g1h1|1924|l
0dt3H|8/5p1k/1R2p3/3pP1Q1/1P1r4/6PP/1qp2P2/2R3K1 w - -|b6b7 b2c1 g5c1 d4d1 g1g2 d1c1|1924|gmp
0g3TH|7r/4kp2/2p5/1p3R2/1P1qP1Q1/8/2P3K1/8 b - -|h8h6 g4g5 h6f6 f5e5 d4e5 g5e5|1924|g
1GV29|2r1r3/bp1b2pk/p2P1q1p/2P1N3/1P3p2/P1Q4P/5PP1/2R1R1K1 w - -|e5d7 f6c3 c1c3 e8e1|1925|k
11byP|5k2/3Rbpp1/7p/Pp2P3/5P2/r5P1/5B1P/6K1 w - -|d7e7 a3a1 f2e1 f8e7|1925|hr
03fz5|8/p1bqr1kp/3N1pp1/2PB4/3Q1P1P/6Pb/P1R4K/8 w - -|d6e4 e7e4 d4e4 h3f5 e4c4 f5c2 c4c2 d7d5|1925|im
1Drid|1r2r1k1/p1Nbp2p/1p4p1/3Bb3/2P5/4B1PP/P6K/2R5 b - -|g8f8 e3h6 e5g7 c1f1 d7f5 c7e6 f8g8 e6g7|1925|j
0J6AC|4n3/5B2/3p2p1/4k3/b3P3/3R1PPp/6rP/7K b - -|e8f6 f3f4 e5e4 f7g6|1925|b
00FF5|r3k3/ppp1qp2/1b1p3p/4p2r/2B1P1b1/P1PP1P2/1P4PQ/RN3R1K b q -|e7h4 c4f7 e8e7 f7h5|1926|x
0cla9|r4rk1/1b3p1p/p3p1p1/3pP1Q1/7P/2N2P2/PP3qPK/R3R3 b - -|d5d4 e1e2 f2h4 g5h4|1926|l
0c0xV|2kr3r/Qp1bqp1p/p2p1n2/3B4/4P1pN/P1N3P1/1P4P1/n4K1R b - -|f6d5 a7a8 c8c7 c3d5 c7c6 d5e7|1927|gr
02NZR|r3k2r/pp1bqppp/5n2/1BbpnQB1/8/2N5/PPP2PPP/R3K1NR w KQkq -|g5f6 e5f3 e1d1 e7e1|1927|bj
0pCKP|1kr4r/pp3p2/5p1p/4bP2/3pRB2/8/PP4PP/3R2K1 b - -|c8c2 e4e5 f6e5 f4e5 b8c8 e5h8|1927|g
1aqn1|8/4K3/1p1P4/p1n5/P1P3p1/5kP1/1N6/8 w - -|b2d3 c5d3 d6d7 d3e5|1928|fB
163A3|r4rk1/pp1nb1pp/3q2b1/P1pNp3/2P3Q1/6B1/1P3PPP/R3R1K1 b - -|h7h5 g4g6 d6g6 d5e7 g8f7 e7g6|1928|gmop
19qiy|5rk1/2p2np1/1p1p3p/p2Pp3/7q/2P1BR2/P2Q1P1P/R6K w - -|a1g1 h4e4 g1g3 f7g5 e3g5 f8f3|1928|hj
0LzGb|2k5/ppp2pr1/4r1p1/3p4/3P1QP1/6BP/2PRK3/q3R3 w - -|e2d3 a1a6 c2c4 a6c4|1928|b
0C50u|3rr1k1/pp2qp1p/1npR1bp1/8/4P3/1PN2NP1/P1P1QP1P/2KR4 w - -|d6d8 e7a3 c1d2 e8d8 d2e1 f6c3|1929|rs
1kCxL|3r1rk1/pp1Q4/4p3/2qp1bNp/7P/2P3P1/PP3P2/R3R1K1 w - -|g5e6 c5f2 g1f2 f5e6 f2g1 e6d7|1929|jmr
0PPwj|2r3k1/p3qp1p/6p1/2p1Pp1P/2Q5/2P5/PP1r1PR1/6RK b - -|e7e5 h5g6 h7g6 g2g6 g8f8 g6g8 f8e7 g8c8 e5e4 c4e4|1929|hi
04cDV|r4k1r/pp2Bppp/4nq2/1B6/8/2b3QP/P4PP1/3R1RK1 b - -|f8e7 g3d6|1929|a
0ftWB|5k1r/3rqp1P/b2N2p1/2p1n1N1/pp2PQ2/P7/1PP5/2KR1R2 b - -|d7d6 d1d6 e7d6 g5f7 e5d3 c2d3 d6f4 f1f4|1929|g
1Am7p|1r3rk1/R4ppp/4p3/3pQ3/7q/2P2R1P/5PP1/6K1 w - -|a7f7 b8b1 g1h2 f8f7 e5e6 h4e7 e6e7 f7e7|1930|r
0j1cW|2rr2k1/1p3p2/p4Qp1/3P2Pp/P3B2P/1P2R3/5PK1/2q5 b - -|c1c7 e4g6 f7g6 e3e7 c7e7 f6e7|1930|mq
0TIc4|8/8/6p1/7p/8/4K1P1/7P/5k2 w - -|e3f3 g6g5 h2h3 f1g1|1930|uvz
1SLDd|5r2/1b2q2k/r2p2pp/2p5/1pP1PP2/1P3N2/3Q2PP/1B1R3K b - -|b7e4 d1e1 a6a1 b1e4 a1e1 d2e1|1931|r
0R69U|r4br1/1R2pppp/p1kp4/8/3B1P2/2P5/P5PP/1R4K1 b - -|g7g6 c3c4 a6a5 b1b6|1931|bu
0r306|2k1r3/ppp5/1r5p/3p2p1/3P4/1NP1PNP1/qPKQ1PP1/3R3R w - -|b3c5 b6b2 c2d3 a2c4|1931|b
1FN7l|8/8/6p1/8/5n1P/2Pk4/2N1pK2/8 w - -|c2e1 d3d2 e1f3 d2d1|1932|vB
0oBJd|8/2p1n2k/3p2pb/Q2Pp1qp/N3P1b1/BP6/4N3/3KR3 w - -|a3c1 g5c1|1932|ah
0rCVH|3r1b2/p3ppr1/1k3n2/N1R5/1PN5/4P3/P4P1P/7K b - -|b6a6 b4b5|1932|a
1kUEV|6rk/1Q4p1/8/5R1p/4p2q/2P1B2n/PP3PP1/5R1K w - -|b7d7 h3f4 h1g1 f4e2|1932|bj
148YG|rn1qkb1r/pQ3ppp/8/1bp1p3/5P2/8/PPP3PP/R1B1K1NR w KQkq -|b7a8 b5c6 a8a7 c6g2|1933|s
1mM3j|1rr5/1nkqb2p/Q2p2p1/Npp1p3/4P3/2P1B1Pb/PP3PNP/R4RK1 w - -|a5b7 b8a8 a6a8 c8a8|1933|l
0MGkl|2b2rk1/r1p1q2p/p2pP1pP/6P1/8/2QP4/P1P3P1/1R3RK1 b - -|c8e6 f1f8 e7f8 b1b8 c7c5 b8f8|1933|hpy
1DrTR|r6r/ppp3pp/1bn2n2/1b1kN3/1PPP4/8/P2N1PPP/R1B1K2R b KQ -|d5d4 c1b2|1933|a
1mIQ4|r1b2rk1/2qp1ppp/p3p3/b2pP3/5P2/2PBB1Q1/PP4PP/R3K2R b KQ -|a5c3 b2c3 c7c3 e1e2|1933|v
1Xr3y|5r2/1bkr1NQ1/4p1Bp/p1q1P3/1p3n2/1Pp5/P4PPP/3RR1K1 b - -|f4g6 d1d7 c7d7 f7d6 g6e7 g7f8|1934|josy
09TTJ|8/8/8/Kpk5/p7/8/PP6/8 w - -|b2b3 a4a3 b3b4 c5c4 a5a6 c4b4|1935|vwz
1KnQe|2Q5/6pk/3q3p/4pP1K/8/5P1P/8/8 w - -|c8e6 d6e6 f5e6 g7g6 h5h4 h7g7 e6e7 g7f7|1935|C
1hI94|2q3k1/8/6p1/3Q3p/1P5B/2r3P1/6KP/8 b - -|g8h7 d5f7 h7h6 h4g5 h6g5 f7f4|1935|cmp
15xCO|8/8/8/4k3/3r1Rp1/6P1/6K1/8 w - -|f4d4 e5d4 g2f2 d4d3|1935|v
1ltKx|1r6/p3kp2/4pNpp/1q3P2/rPpp2R1/P6P/K1P3Q1/1R6 w - -|f6e4 a4a3 a2a3 b5a6 a3b2 b8b4 b2c1 a6a3|1936|jmops
1RAhc|5r2/2R2pkp/1p3qp1/6Nr/1p3pR1/1Q3P2/1P3P1P/7K w - -|g4f4 h5h2 h1h2 f6f4|1936|pr
1Ybkh|r4rk1/1pp2pp1/p2p1nn1/3Pp2p/P1B1P3/2PQR1Pq/1P3P1N/4R1K1 b - -|h5h4 g3g4 h3h2 g1h2 f6g4 h2g1|1936|luv
0oTBo|4R3/5ppk/pq4bp/4B3/3p4/1P5P/n1PQ3K/8 b - -|b6c6 e8h8 h7h8 d2h6 h8g8 h6g7|1936|chmop
1Ms17|3r4/6R1/p3pp1p/1p1bPk1P/5P2/P3K3/1P2B3/8 b - -|f6e5 g7f7|1936|a
0dCnk|2k5/q4p2/p1pPpn2/5r2/2P4p/3Q4/PR3PPP/6K1 b - -|f6g4 d6d7 c8d8 d3d6 g4f2 b2b8|1937|nq
0pbrW|2Q5/4p3/3pk3/p3rqp1/1p6/1P6/PKP5/3R4 b - -|e6f6 d1f1 f5f1 c8f8 f6g6 f8f1|1937|him
1FTMO|2r3r1/8/pR3p2/1p1p1P2/4Pk2/1Pp5/P1P5/2K2R2 b - -|f4e4 b6e6 e4d4 f1f4 d4c5 b3b4|1937|cA
09kAc|8/4Q2p/5ppk/p7/P3BP2/4n1PK/4q2P/8 w - -|e7f6 e2g4|1937|a
0TwfH|8/1Q5p/2p1Q1pk/4Ppq1/3Pp3/4P1br/6P1/2B2RK1 w - -|f1f5 h3h1 g1h1 g5h4 h1g1 h4h2 g1f1 h2h1 f1e2 h1e1|1937|cmp
1TohN|3r1rk1/1RR2pp1/7p/3Q4/p7/6P1/P3qP1P/6K1 w - -|c7f7 e2d1 d5d1 d8d1 g1g2 f8f7|1938|t
0cEit|r3rk2/pp4b1/2pp2Q1/8/q5P1/P1P1B3/1PP2P2/2K4R b - -|a4e4 h1h8 g7h8 e3h6 f8e7 g6e4|1938|msy
03JjV|r2qk2r/pppbppbp/2n3p1/4P2n/2B2B2/2P3P1/PP3P1P/RN1QK1NR b KQkq -|c6e5 f4e5 g7e5 d1d5 d7g4 d5f7|1938|x
0KW4n|2rq1r1k/pp4pp/8/3p4/1P2p1n1/PQ2P3/3N1PPP/R2R2K1 w - -|d2e4 d8h4 h2h3 d5e4|1938|r
0vsue|r3kbnr/pppq1ppp/8/4n3/3NP1b1/3BBN2/PP3PPP/R2QK2R b KQkq -|e8c8 f3e5 f8b4 e1f1 g4d1 e5d7|1938|f
01oma|r4q1k/1p4pp/1n2Q1pN/p3P3/Pbp1P3/3p4/1P2B1PP/5RK1 b - -|d3e2 f1f8 a8f8 e6g8 f8g8 h6f7|1939|cemy
0dDfN|r1br2k1/6pp/2p2p2/pp3P2/PPn1PB2/1B1p4/6PP/R2R2K1 b - -|a5b4 a4b5 a8a1 b3c4 g8h8 d1a1|1939|hk
12S51|8/2n5/1N1k2pp/3P4/3KP1pP/8/8/8 b - -|g4g3 e4e5 d6e7 d5d6 e7d8 d6c7 d8c7 b6d5|1939|gnpyB
1AeNG|8/8/pp6/8/PP2k3/8/4K3/8 w - -|e2d2 e4d4 d2c2 d4c4 b4b5 a6a5|1939|vz
1ac3V|8/2kr4/5R2/2p1P2p/2p2K1P/2Pp1PP1/8/8 w - -|f6d6 d3d2 d6d2 d7d2|1940|ntA
15Pdb|3r3k/6pp/p1Q1R3/1p4q1/3N4/P1P1KPPP/1P1r4/8 w - -|e3e4 d8d4 c3d4 d2e2 e4d3 g5d2|1940|cm
0KR02|8/kb4q1/pQ6/P1p1p3/1pP1P1B1/7P/1r6/4R2K b - -|a7b8 e1d1 g7c7 d1d8 c7d8 b6d8|1941|htuy
1RvwK|8/8/7p/2p3p1/1pP2kP1/3K3P/1P3P2/8 w - -|b2b3 f4f3 d3d2 f3f2 d2d3 f2f3|1941|wz
1XJb3|1k2r3/pp5R/3p2r1/3P3n/3q4/2N5/PPP3PP/R2n1Q1K b - -|d1e3 f1f7 h5g3 h2g3 g6h6 h7h6|1941|g
1bOkB|4r1k1/p1p2pp1/1p1pr1q1/1Q3b1p/2P1n2P/1P3B2/PBP2PP1/3RR1K1 b - -|e4g5 b5e8 e6e8 e1e8 g8h7 h4g5|1942|ty
0Z7Nm|4R3/7p/7k/8/5P2/6r1/7r/R4K2 w - -|e8e2 g3f3 f1e1 h2h1 e1d2 h1a1|1942|iyA
1I7ZZ|4r1k1/2p2p1p/5P2/8/pp3R1P/4r3/PPP5/1K3R2 w - -|b2b3 e3e1 f1e1 e8e1 b1b2 a4a3|1942|cA
01qh2|r1b1r1k1/pp1p1Npp/2p2q2/2bn3Q/2B5/3P4/PPP2PPP/R1B2RK1 w - -|c4d5 f6f2 g1h1 f2f1|1942|boy
16Hy5|r5r1/1p2kp2/1q2P2n/p6p/P4p2/8/1PPQR1P1/3R3K b - -|f7e6 d2d7 e7f6 d1d6 b6d6 d7d6|1944|q
1OLhy|7r/1k3p1r/2p3p1/qp2Q3/4P2P/bP1P2PB/1B2NP2/2KR3R w - -|e2d4 a5c3 d4c2 a3b2 c1b1 c3e5|1944|hy
1NGRA|3r2k1/pp3pp1/2p1p2p/4Pn2/4qP2/3NP2P/3QB3/4K1R1 w - -|d3c5 e4b1 e1f2 b1g1 f2g1 d8d2|1944|y
05LeR|5r1k/bp6/p1p3p1/4p2p/7P/2PRNrP1/PP2RP2/6K1 w - -|d3d7 f3f2 e2f2 a7e3|1945|hko
17UgR|8/2r2qk1/RQ3n1p/4p1p1/3pP3/B4P1P/6P1/7K w - -|a3d6 c7c1 h1h2 f6g4 h3g4 f7f4 g2g3 f4d2 h2h3 c1h1|1945|cmq
0VB7d|r2q1n2/pp3k1B/1bp2pQB/3p3P/3P2b1/2P2N2/P4PP1/4R1K1 b - -|f8g6 h5g6|1945|a
1W9rB|2k5/5pp1/PPK4p/8/2n2P2/6P1/8/8 b - -|c8b8 a6a7 b8a8 b6b7 a8a7 c6c7|1946|nvyB
1eeZy|2b1k3/1p1q4/1Qp1p1p1/1PPpPp1p/5P1P/4PKP1/8/3B4 b - -|c6b5 d1e2 d7e7 e2b5 c8d7 b6b7 d7b5 b7b5|1947|osy
1XeSM|8/5pkp/2B3p1/p2pP3/1p1P4/1P2P2P/b5P1/6K1 w - -|c6d5 a5a4 d5e4 a2b3|1947|B
1c9gO|2RB1k1r/5pbp/qp1p1Qp1/4pN2/8/8/P3rPPP/5RK1 b - -|g7f6 d8e7|1948|aj
06fd1|1k1r3r/p4p1p/4p3/4bb2/2n4P/2N3R1/PPPB1PB1/2KR4 w - -|f2f4 d8d2 d1d2 e5f4|1949|hk
0OwCU|6k1/p3rp1p/1pp3pB/2nn4/3Nr3/Q1P4P/PP3PP1/6K1 w - -|d4c6 e4a4 c6e7 d5e7 a3a4 c5a4|1949|lm
0UEEc|7k/3q1K2/7p/7Q/8/5P2/8/8 w - -|f7g6 d7e6|1949|aC
0ObiB|2r3k1/4rq1p/2p1p1p1/2P3P1/1p2QP2/1P1B2K1/8/5R2 b - -|e6e5 d3c4 e5f4 e4f4|1949|h
0uphL|r2qkb1r/pp1n1ppp/2p1pn2/5bN1/2BP4/2P2Q2/PP3PPP/R1B1K1NR b KQkq -|f8d6 g5f7 e8f7 f3f5|1950|hx
0jpyZ|rn2kb1r/ppp2ppp/8/7b/1qB1n3/4PNBP/PPPN1PP1/R2QK2R w KQkq -|e1g1 e4d2 d1d2 b4c4|1950|gk
1Vo5X|8/8/R5p1/4p1Pp/3pPp1P/2b2P2/2k2K2/8 w - -|a6g6 d4d3 g6d6 c3d4 d6d4 e5d4 g5g6 d3d2 g6g7 d2d1q g7g8q d1d2|1950|nq
1VZZG|6k1/3PQ2p/6p1/1p6/2q5/5K1P/6P1/8 b - -|c4d5 f3g3 d5d3 g3h2|1950|vC
0O8m0|r4rk1/1b3ppp/p3p3/1p5Q/6N1/P1qR4/2P2PPP/5RK1 b - -|c3c6 g4f6 g7f6 d3g3 g8h8 h5h6|1950|m
1WRDd|8/5pp1/1k2p3/1P1pP2p/1K6/5P2/6PP/8 b - -|f7f6 e5f6 g7f6 g2g4 h5h4 f3f4|1950|vz
0Ql7G|r3k2r/1p2ppbp/1qnp2p1/p7/2PNn3/1P4PP/PB2PPB1/1R1Q1RK1 b kq -|e4f2 g2c6 b7c6 f1f2|1951|r
0z9Eb|r4rk1/2p2pbp/3pb1p1/3n4/1q1BP3/5P2/PP1QB1PP/1K1R3R w - -|e4d5 e6f5 e2d3 b4d4|1952|s
0Gk7z|6r1/2pk4/4pn2/3Pp1p1/6Pp/2qnQN1P/5PKN/5R2 b - -|f6d5 e3d3 c3d3 f3e5 d7d6 e5d3|1952|gkmop
0oCRX|1q6/5pk1/5pp1/3p2p1/p2P2P1/P1PK1P2/1P2Q3/8 b - -|f6f5 e2e5 b8e5 d4e5 f5g4 f3g4 f7f5 e5f6|1952|C
1cFyH|8/8/1N6/8/p2Pk3/2P3p1/1P6/3n2K1 w - -|b6a4 e4f3 c3c4 d1f2 a4c3 f2h3|1952|uB
0bjFn|4r2r/p2b3p/1p3k1R/5P2/1p2BK2/2p5/P7/7R b - -|f6f7 h6h7 h8h7 h1h7 f7f8 h7d7|1952|iy
020Gj|r4r1k/ppp1N1pp/1b1p1p2/8/8/2PB1q1b/P1QB1P1P/R3R1K1 w - -|d3e4 b6f2|1952|ay
0uOpT|r3k2r/pp3pp1/1qpbpn1p/3nN3/2BP4/8/PPPBQPP1/R3R1K1 b kq -|b6d4 e5f7 e8f7 e2e6 f7g6 c4d3 d4d3 c2d3|1953|gjpx
1ADLe|8/1B6/3p1p1k/P1n1p2p/2K5/8/P7/8 b - -|c5b7 a5a6 b7c5 a6a7 c5d7 c4b5|1953|nvB
13sUj|8/p7/1p3k2/P2p3b/3P1K1P/2P1P3/6P1/8 w - -|g2g4 b6a5 g4h5 a5a4|1953|mvB
0Iq7Y|8/4Q1B1/p5p1/1p4kp/P2p4/7P/1r3qPK/8 b - -|g5f4 e7e5|1953|a
0UGkT|5N2/1p2R1Pk/2b4P/8/5K2/8/8/q5r1 b - -|h7h6 g7g8n g1g8 e7h7|1953|bn
0WjHO|4q2k/3p1p2/4p2p/2P1Pp1K/pp3P2/6R1/P5RP/8 w - -|h5h6 e8f8 h6h5 h8h7 g3g7 f8g7 g2g7 h7g7|1954|C
1CXJI|4Rb2/5kp1/7P/8/p2r3P/7K/4P3/8 w - -|e8f8 f7f8 h6h7 d4h4 h3h4 g7g5 h4g3 f8g7|1954|fpA
0RqNF|5r1k/pp4pp/2pR4/4p3/4P2q/2PQ4/PP5P/5rRK b - -|h7h6 g1f1 f8f1 d3f1 h4e4 h1g1|1954|v
0nOjw|2b4r/k1p1b3/p2qN3/3p2r1/RP1P3p/2P1P2Q/5BPP/R5K1 b - -|c8e6 a4a6 a7b7 h3e6 d6e6 a6e6|1955|grt
1WtUm|r2qk2r/ppp2pp1/2nbbn1p/1B1p2Q1/8/1P2P3/P1PP1PPP/RNB1K1NR w KQkq -|g5g7 h8h7 b5c6 b7c6 g7g3 d6g3|1955|l
1dYKd|3b4/1p1r2p1/2k1p1Pp/1RP2p1P/1R1P1P2/3K3r/3N4/8 w - -|d3c4 d7d4 c4d4 d8f6 d4c4 h3c3|1955|cmp
0MpiQ|5r2/4q1k1/6P1/2p1p2p/1p2Q3/1P2PN1P/P1p5/6RK w - -|e4e5 e7e5 f3e5 f8d8 e5c4 d8d1|1955|u
1NLYO|8/4kp2/p7/1p3K2/1Pn5/4N3/5PP1/8 b - -|e7d6 e3c4 b5c4 f5e4|1956|vB
03Iup|3R2k1/1rp2pp1/p1p1q1bp/8/4p3/P1B1Q3/1PP2PPP/6K1 b - -|g8h7 d8h8 h7h8 e3h6 h8g8 h6g7|1956|chmop
1Ya0m|rnbq1r2/ppp1b1kp/3p3n/3N2pQ/2B1Pp2/1P6/P1PP2PP/R1B2RK1 b - -|c8g4 c1b2 f8f6 h5g5|1957|hs
1kb6W|2r2rk1/5ppp/pp2p3/1bbp4/5N2/5QB1/PPq3PP/K2R1BNR w - -|f1b5 c5d4 f4d3 d4b2 d3b2 c2c1 d1c1 c8c1|1957|cdm
0Q7Sn|2r1k2r/5p2/3Qpp1p/8/2q5/8/5PPP/R2R2K1 b k -|c4c5 d6c5 c8c5 a1a8 e8e7 a8h8|1958|i
038eV|r1b1kb1r/p4ppp/1pn5/2pnN3/8/6P1/PP3PBP/RNB2RK1 b kq -|c6e5 g2d5 a8b8 f1e1 f7f6 f2f4|1958|fh
1gTnP|8/p3r3/6P1/3k2K1/2p5/8/8/5R2 b - -|e7e5 f1f5 c4c3 g6g7 c3c2 g7g8q|1958|nvA
1Hwly|r4k2/ppn2p2/5n1q/3pQ1R1/8/P1N4P/1P3PP1/6K1 b - -|c7e6 e5d6 f8e8 c3d5 f6d5 g5g8|1958|m
1T2Pe|r2qk2r/2pbbppp/p1np1n2/1p4B1/B2NP3/2N5/PPP2PPP/R2Q1RK1 w kq -|a4b3 c6d4 d1d4 c7c5 d4d2 c5c4 b3c4 b5c4|1959|l
0O753|5b1r/p1Qr2p1/2Np4/3N1Pkq/6n1/4P2p/PPP3P1/R1B2RK1 w - -|c7d7 h3h2 g1h1 g4f2 f1f2 h5d1 f2f1 d1f1|1959|cgmnq
1Bl1P|8/5p2/3pk1p1/2p1P1Pp/p1P4P/P1Q5/2P2K2/3q4 b - -|d1d4 c3d4 c5d4 e5d6 e6d6 f2e2|1959|vC
1k0Ab|r2qk1nr/1pp2pb1/p1np3p/4N1pb/2B1P3/2NP2BP/PPP3P1/R2Q1RK1 b kq -|h5d1 c4f7 e8e7 c3d5 e7f8 e5g6|1960|cx
1E17q|r1b1kb1r/1p1p1ppp/4pq2/2Pn4/1n6/1QN2N2/P2BPPPP/1R2KB1R b Kkq -|a8a3 c3d5 e6d5 b3b4|1960|k
1hVCL|4Rrk1/6pp/2Q2p2/8/1p1r1nN1/7P/q5P1/4R2K b - -|d4d8 e8d8 f8d8 e1e8|1960|q
0xJtx|8/pp1R3p/6p1/4Pk2/5P1r/PP6/8/2K5 b - -|f5f4 d7d4 f4e5 d4h4|1960|iA
0jnYR|4k1r1/p2p1p2/4p3/1p1n4/2pP3Q/P1q1P3/2P2PPP/3R1RK1 w - -|e3e4 c3f3 g2g3 d5f4 h4f4 f3f4|1960|hu
1LT8G|r5k1/3b3p/5p2/1p1p1n2/pPpP2B1/2P3B1/5PPP/4R1K1 b - -|f5g3 g4d7 g3e4 d7e6 g8f8 e6d5|1961|f
0fyAp|3R4/p4ppk/8/2Q4p/P1n5/6Pn/1B3P1P/1q1K4 w - -|d1e2 h3g1|1961|a
1aNbO|1r2r1k1/1N2q2p/p1Q1p1p1/1n3p2/3P4/1P6/P1P2PPP/R3R1K1 w - -|b7c5 b5d4 c6a6 e7c5|1962|k
0SqNc|8/r6p/Pk4p1/R4p2/2p1P3/2Kp1PPP/8/8 w - -|a5e5 a7d7 a6a7 b6a7|1962|uA
1YP8l|6R1/8/p3p2k/1p1b3p/P1p1pK1P/2P5/2P5/8 w - -|a4b5 e6e5 f4e5 d5g8 b5a6 e4e3 a6a7 e3e2 a7a8q e2e1q|1962|jn
0tw0u|5k2/pp2rBpp/3B4/5bN1/2Pb4/6P1/P4n1P/1R4K1 w - -|b1b7 f2e4 g1h1 e4d6|1962|j
1FTcX|2r2rk1/p4p1p/3Q3P/4p1p1/q3P1P1/1pP2P2/1P6/1K1R2R1 w - -|d6f6 a4a2 b1c1 c8c3 c1d2 a2b2 d2e1 c3e3 e1f1 b2e2|1962|co
0TRds|r1bqk3/1pp2p2/p2pnbrp/4p1pQ/P1B1P1N1/2PP3P/1P3PP1/R1B2RK1 b q -|e6g7 c4f7 e8f7 g4h6 f7e7 h5g6|1963|opx
0I2wk|1n3rk1/1b3p2/p3pPpb/2P1q1N1/1p1rN1B1/4Q3/PP4PP/4RR1K w - -|g5f3 h6e3 f3e5 d4e4 g4f3 e4e5|1963|k
1236I|r7/pp2Q3/3p4/2p5/3Pkr2/2P5/P1P5/7K b - -|e4f3 e7b7 f3f2 b7g2 f2e3 g2a8|1963|gC
00YjD|8/8/2p5/5k2/3R2p1/1P1P2K1/2r5/8 w - -|d4c4 c2c4 d3c4 c6c5 b3b4 c5b4|1963|uA
1SKXt|1k6/ppr3p1/4N2r/7n/3PQp2/1P2P1qP/P5P1/3RR1K1 b - -|h6e6 e4e6 f4f3 e6e8 c7c8 e8e5 g3e5 d4e5|1964|fg
1idPB|6k1/3r1p1p/3P2p1/4P3/N2Q1P2/6r1/1P2R3/3R1K1q w - -|f1f2 g3f3|1965|a
04hNd|8/7p/2p5/3q1pQ1/4p3/5kPP/3P1P2/6K1 b - -|d5d3 g5h5|1965|aC
1fqNE|8/p4p2/2p5/1p1p1kpp/3P4/4KPPP/PPP5/8 b - -|g5g4 f3g4 h5g4 h3h4|1965|vz
1bXdh|2k5/pp4rp/2p2p2/8/2P1Pn2/3B1P2/PP1RN1bP/7K w - -|h1g1 f4h3|1966|a
1OEXt|4r1k1/2R1bpp1/p3p2p/1p1qB3/1P1Pn3/P4P2/2Q3PP/1N4K1 b - -|e4d6 b1c3 d5a8 c7e7 e8e7 e5d6|1967|k
1Lwfh|r4r1k/1bqnb2p/p2p2p1/P1p1N3/8/1BB4P/1P2QPP1/3RR1K1 b - -|d6e5 d1d7 c7d7 e2e5 e7f6 e5f6 f8f6 c3f6|1967|kmoy
07R2h|3q2k1/1Q2rpb1/3Pn2p/2P3p1/8/P5P1/1P4BP/3R2K1 w - -|d6e7 d8d1 g2f1 g7d4 g1g2 e6f4 g3f4 d1g4 g2h1 g4g1|1967|cf
0ogxM|1B2r1k1/5ppp/1pp5/8/2P4P/3P2Pb/2Pn4/1R3RK1 w - -|f1e1 d2f3 g1f2 f3e1 b1e1 e8b8|1967|g
1c4Fc|3rk2r/pq3ppp/4pn2/1N1P4/Ppp5/6P1/1P2PP1P/R2Q1RK1 b k -|d8d5 b5d6 d5d6 d1d6|1968|gt
1TzSw|r3k1nr/p4ppp/b1p1p3/1q1pP3/1b1P4/1P2B3/P1QN1PPP/R3K1NR w KQkq -|a2a3 b5f1|1968|ah
1HBQu|6r1/1b5Q/3pk1p1/2q1pNP1/1p1pPn2/1P1P3P/2P3BK/8 b - -|g6f5 e4f5|1968|a
04DmI|4k3/pbp1r3/1p3qnQ/4p1N1/2Pn1P2/8/PP4PP/R4RK1 w - -|f4e5 d4e2 g1h1 b7g2 h1g2 g6f4|1968|mpy
1JKX8|r2r2k1/pp1bqpp1/2n1p3/4N1P1/3PB3/P2Q4/2P2P2/R3K2R b KQ -|c6e5 h1h8 g8h8 d3h3 h8g8 h3h7 g8f8 h7h8|1968|cmpy
0iU6s|3rr2k/pp3pR1/8/5P2/8/P7/1P1p1P1P/6RK w - -|g7g5 d2d1q g1d1 d8d1|1968|n
0ZzA2|5Qnk/6pp/1p6/3q4/3N4/5R2/p6P/7K w - -|d4b3 d5b3 f3b3 a2a1q h1g2 a1a2 g2f3 a2b3|1968|gn
01UsT|r3r1k1/pp2qp1p/3b2p1/3p4/3P2n1/1PN5/PBP1BPPP/R2QK2R w KQ -|h2h3 g4f2 e1f2 e7e3 f2f1 d6g3|1969|mpvx
08ZuN|r1bqkb1r/pp1n1ppp/2p1pn2/6N1/2BP4/8/PPP1QPPP/R1B1K1NR b KQkq -|f8e7 g5f7 d8a5 c1d2|1969|x
0S1Zl|r1bk4/ppp3p1/2n3B1/2b1p3/3P2nq/2P2Q2/PP3P2/RNB1K1N1 b Q -|e5d4 f3d5 c8d7 c1g5 h4g5 d5g5|1969|g
0yh6u|5rk1/5pp1/1R1qb2p/p2p4/8/3BQ2P/5PP1/6K1 b - -|d5d4 e3e4 f7f5 e4e6 d6e6 b6e6|1970|t
0usy4|r4r1k/pb2Q1pp/1p3p2/8/q2B4/P7/1P3PPP/2RR2K1 b - -|b7a6 d4f6 g7f6 d1d7 a4d7 e7d7|1970|mq
1EwzF|r3kr2/pb3p2/1p2pR2/4P1Q1/3Pq3/2P5/P5PP/5RK1 b q -|b7d5 f6f7 f8f7 g5g8 e8d7 f1f7 d7c6 g8a8|1971|mopsx
1T0ZU|2r2r1k/5pbP/3p2Q1/3P4/1p1q3N/8/PpP5/1K4RR w - -|g6f7 d4g1 h1g1 f8f7|1971|r
1IxDe|6k1/5p1p/p1Q3p1/2N1b3/3q4/7P/Pr3PP1/5RK1 b - -|b2c2 c6c8 g8g7 c5e6 f7e6 c8c2|1971|j
1X4ZD|5k1r/r3q2B/p3Pp2/8/8/6Q1/PPP3P1/1K5R b - -|h8h7 h1h7 e7h7 g3b8 f8g7 b8a7|1972|sy
0p7jp|8/8/7P/3nr1Q1/2k5/5PK1/6P1/8 w - -|h6h7 e5g5 g3h4 g5g2 h4h3 d5f4|1972|fi
14Ugl|k7/6qp/2P3p1/1p2P3/2n5/2Pr4/R5PP/1R4K1 b - -|a8b8 b1b5 b8c7 b5b7 c7c6 b7g7|1972|iy
1YpuC|8/1p2Q1pk/4p2p/2p1p2r/2PpPq2/1P1P1P1r/4R1P1/6RK w - -|g2h3 h5h3 e2h2 f4h2|1972|by
09cL6|8/2r1kpp1/7p/2q5/p4Q2/8/6PP/3R3K b - -|a4a3 f4e4 e7f6 d1f1 f6g5 h2h4 g5h5 f1f5 c5f5 e4f5|1972|g
1b2q7|r1bqkb1r/5p2/2np4/1N1Qp2p/4P3/1N6/PPP3PP/R4RK1 b kq -|d8d7 f1f7 d7f7 d5c6 f7d7 c6a8|1973|gox
0f5Ag|r1b1k1nr/3p1ppp/p1nQ4/1p2p3/1q2P3/2N5/PPPB1PPP/R3KB1R w KQkq -|c3b5 b4e4 d2e3 a6b5|1973|r
1hnlv|r5k1/pppq2pn/1b2b1Qp/4Pr2/3P4/2N1BN1P/PP4P1/3R1RK1 w - -|g2g4 h7f8 g6e6 d7e6|1973|l
0LFwt|4R3/3Q3p/3p1rpk/3B4/4N2q/3P4/PPP2n2/2K5 w - -|e4f6 h4g5 c1b1 g5g1 e8e1 g1e1|1973|cdg
1QKOI|8/5p2/2N5/1p2PPp1/p4kP1/n1PK4/8/8 b - -|f4g4 e5e6 f7e6 f5f6 a3c4 f6f7|1973|nB
0XTBj|r5k1/pp4pp/4N1r1/1P1PP3/3Pp3/4PbPq/2Q4P/R4RK1 w - -|e6f4 g6g3 h2g3 h3h1 g1f2 h1h2 f2e1 h2c2|1973|imy
0eTG4|8/8/4kP1P/p7/5K2/5R2/8/7r b - -|h1h6 f4g5 h6h7 g5g6 h7h2 f6f7|1973|nA
11ZkY|4b3/1R3pk1/4p1pp/2P1b3/1p1rP3/3BR2P/6P1/7K w - -|g2g3 e8c6 b7b6 d4d3 e3d3 c6e4 h1g1 e4d3|1975|gkopy
0wTXw|2k1r3/ppp2p1p/2b2pr1/2qN4/8/3Q2P1/PPP2P1P/2KRR3 b - -|e8e1 d5b6 c7b6 d3d8|1975|bmq
0e2UG|6k1/2p2pp1/pp4bp/3Q4/3P4/P4P2/1P1Bq1PP/6K1 w - -|d2c3 e2e3 g1h1 e3c1 c3e1 c1e1|1975|cd
0pVs1|3r1k1r/1pR2p1p/pN2p3/1n1pPp2/3P3P/1P3P2/P4P2/5KR1 w - -|b6d7 f8e7 c7b7 d8d7 b7d7 e7d7|1975|v
1JMqJ|4R3/pr2npkp/4p1p1/1p4P1/3P2N1/8/r4PP1/4R1K1 b - -|e7g8 e1c1 a2a1 c1a1|1975|u
0PkTk|5rk1/1pp1b1p1/p1q3r1/4Q3/1P1p2Pp/P2P3P/2P2P2/R1B1R2K w - -|e5e4 g6e6 e4c6 e6e1 h1g2 b7c6|1976|himry
0vIuw|5k2/1p1Q2pp/p5p1/4P3/3P2P1/2P4P/PPK2p2/4q3 w - -|e5e6 e1e2 c2b3 e2b5 d7b5 a6b5|1976|C
1j8Yi|3r2k1/p1QP1rp1/4p2p/2P5/6q1/4p3/P5PP/3R1RK1 b - -|d8f8 d7d8q f7f1 d1f1 f8d8 c7d8|1976|n
1YPNf|8/6p1/1B4kp/8/ppp5/5P2/PP5K/8 w - -|b6a5 c4c3 b2c3 b4b3|1977|B
1X9fp|6k1/6pp/4p3/8/3p4/2pK4/P5PP/8 b - -|e6e5 a2a4 e5e4 d3c2 g8f7 a4a5 e4e3 c2d3|1977|uvz
1CNoA|5k2/2qb1rpn/1p2P2p/pP1p1p1P/Pn1P1Q1N/6R1/5PK1/6N1 b - -|c7f4 h4g6 f8e8 e6f7 e8f7 g6f4|1978|gnx
0VNg4|8/2P5/6p1/3Kpk1p/7P/6P1/p7/8 b - -|a2a1q c7c8q f5f6 c8f8|1978|bnC
08qww|3k1b1r/2rb1Qp1/1pn1p2p/p2pP3/3p1P2/8/PPPB2PP/4RRK1 w - -|f4f5 d7e8 f7e6 e8f7 e6f7 c7f7|1980|l
01xmi|r1bqk2r/pp2nppp/4p3/2bnP3/8/3B1N2/PP2QPPP/RNB2RK1 b kq -|e7g6 d3g6 f7g6 e2b5 c8d7 b5c5|1980|gq
1iIHX|8/5p2/6kp/4b1p1/2N1P3/r2n1P1P/5B2/3R2K1 b - -|d3f2 c4e5 g6f6 e5d7 f6e7 g1f2|1980|f
1JHbL|r5k1/2p1q1p1/1p1p3p/3Pp2b/p1P1BrPP/P2Q1P2/1P5K/2R3R1 w - -|g4h5 f4h4 h2g2 e7g5 g2f1 g5c1|1981|sy
0Ovuz|r6r/1pp1nkpp/p1n1b3/4P3/8/1Q6/PPPN2PP/2K3NR w - -|b3b7 a8a7 b7a7 c6a7|1981|l
0XPf3|r4rk1/p1pq1p2/2pb3p/4p1pn/4P1b1/3P1NB1/PPPN2PP/R3QRK1 w - -|g3e5 d6e5 f3e5 d7d4 e1f2 d4e5|1981|gq
1hboI|r1bqr1k1/pp3ppp/2pb1n2/3p2B1/8/1B1P1Q2/PPP1NPPP/R3R1K1 b - -|d6h2 g1h2 f6g4 f3g4 c8g4 g5d8|1981|f
0NHct|1k2r3/ppp1r1p1/2b4p/2P5/6QP/P2PB1R1/2PK1P1q/6R1 w - -|g4d4 e7e3 g3e3 h2f2 d2c3 f2e3 d4e3 e8e3|1982|ghkop
0iNXs|6k1/6pp/2Q1pr2/p1P5/4p3/1P6/P3BqPP/3R3K b - -|f2e2 d1d8 f6f8 c6e6 g8h8 d8f8|1982|cdo
0NMpe|3rr3/ppp3pp/2n2Pk1/8/2Q3b1/4B3/PPP1NPqP/R3KR2 b Q -|e8e3 f2e3 c6e5 e2f4 g6h6 f4g2|1982|fgy
1iBoy|8/5kp1/1B5p/2P4K/2R4P/8/6r1/6b1 w - -|b6d8 g1e3 c4g4 g7g6 g4g6 g2g6|1983|t
0ZMHe|r5k1/pp2ppb1/3p1np1/8/q1BBP1b1/2Q2P2/1PPK4/3R3R w - -|c3b3 a4b3 c4b3 g4f3|1983|k
0OiJ9|r2q1rk1/1p1bppbp/p2p1np1/2p2PN1/P1B1P2Q/2N5/1PnP2PP/R1B2RK1 b - -|h7h6 g5f7 f8f7 f5g6 e7e6 g6f7|1983|hknpy
0WQT9|r1b2rk1/pp3ppp/1q1bp3/3pN3/3Pn3/3B2B1/PPP2PPP/1R1QK2R b K -|e4g3 d3h7 g8h8 h2g3|1983|r
10CyU|8/7p/p5p1/1p1p4/2p3P1/4k3/PPP1B3/5K2 w - -|c2c3 e3d2 e2f3 d2c2 f3d5 c2b2|1983|B
1JbjY|4rk1r/p1p2pp1/3b4/6Q1/2b5/2KB2P1/P1P2q1P/1R2R3 b - -|f2f6 g5f6 g7f6 e1e8 f8e8 b1b8 e8e7 b8h8|1983|ip
0dZNj|r3k2r/pppn1n1p/3p1q2/6p1/3PP1Qb/5NP1/PPP5/RNB2K1R b kq -|f7h6 g4h5 f6f7 h5f7|1984|x
1IQv3|5k2/1pp2p2/p4K1p/3P2p1/2P2Q2/8/PP4PP/3q4 w - -|f4c7 d1f1 f6e5 f1f4|1984|bC
09CMV|k1r5/5Pq1/K1pQ1R2/p6p/P1P5/1P6/8/8 w - -|f7f8q g7a7|1984|a
0KLkD|r1bqkb1r/pp1n2pp/2n1p3/3pP1pQ/3P4/8/PPB2PPP/RNB1K2R b KQkq -|g7g6 c2g6 h7g6 h5g6 e8e7 c1g5|1985|sy
0212b|r3kb1r/ppp2p1p/5Q2/4p3/2B1P3/3P3P/P1P3PK/1q6 b kq -|b1c2 c4f7 e8d7 f6e6 d7d8 e6e8|1985|cx
0FT2n|8/5k1p/3P4/4PKp1/8/6P1/2n5/8 b - -|h7h6 e5e6 f7e8 f5f6 c2d4 d6d7 e8d8 e6e7 d8d7 f6f7|1985|nvyB
1SDji|1Q4k1/4b2p/2p3p1/q2pBb2/3P1P2/r1P1P2P/6K1/R7 b - -|e7f8 e5d6 a5a8 b8a8 a3a8 a1a8|1986|ht
0Bvvf|6k1/Q4p2/2p3pp/4p3/2q5/7P/P4PP1/6K1 b - -|c4d4 a7d4 e5d4 a2a4|1986|vC
10A3x|2r4k/6p1/p3p2p/2PpP1q1/P7/1Q6/6PP/5RK1 b - -|c8c5 f1f8 h8h7 b3b1 g5g6 f8h8 h7h8 b1g6|1986|o
0q3Py|2r3k1/1p1q1p1p/p1n3p1/3B4/3P4/1P3QP1/P4P1K/4R3 b - -|c8e8 f3f7 d7f7 e1e8 g8g7 d5f7|1986|hm
1lxRf|rnbq4/pp6/2kb2Q1/2pn1P2/8/1N1B4/PP3PPr/RNB2RK1 w - -|c1h6 h2h1 g1h1 d8h4 h1g1 h4h2|1986|cmpy
1ZoxP|r1b1k2r/ppqn1pp1/2pbpn2/4N3/2BP1B2/8/PPP1QPNP/R3K2R b KQkq -|f6h5 e5f7 h5f4 g2f4|1987|x
0XjZv|8/7p/B1p1p1p1/3p4/8/4k2P/P5PK/8 w - -|g2g4 c6c5 a2a4 c5c4 a6c4 d5c4|1987|uB
0cVwQ|8/3K1n1P/4p3/4p3/4P3/6k1/8/8 b - -|g3f4 d7e7 f7g5 h7h8q|1987|nB
1KbIW|4r1k1/2b2pp1/2p3qp/1pPp4/1P1Q2b1/4PN2/4BPPP/R5K1 w - -|g2g3 g4f3 e2f3 c7e5 d4d1 e5a1|1987|i
1MVIj|2r1k2r/pp3pbp/1qn1p1p1/1B1pPnB1/3P4/Q1N2P1P/PP3P2/2KR2R1 b k -|f5d4 a3e7|1987|ah
10KAi|5k2/6R1/p3p2p/1p2BpnQ/1b1P4/1Pq4P/P4PP1/6K1 w - -|h5h6 c3c1 g1h2 g5f3 g2f3 c1h6|1987|j
1XkO2|q1b2k2/8/3p1p2/1PnP4/1Q2P3/2P4P/2K1B3/6R1 w - -|b4d4 a8a2 c2d1 a2b1 d1d2 c5b3 d2e3 b1g1|1988|gs
0X0oq|r2qk1nr/p3bpp1/2pp3p/4N3/2B1P1b1/8/PPPN2PP/R1BQ1RK1 b kq -|g4d1 c4f7 e8f8 e5g6|1988|bx
0rP35|8/Rp1r2kp/5pp1/1P6/2B1p3/2pp4/2P2PPP/5K2 w - -|c2d3 c3c2 a7a1 e4d3 c4d3 d7d3|1988|nr
1ASe9|2r2r2/6k1/p3Qpp1/1p5p/3P4/q1P4R/5PPP/4R1K1 b - -|c8c3 e6e7 f8f7 e7a3 c3a3 h3a3|1989|t
0UJ2S|k3r3/pR3Q2/2n1q2p/6p1/5p2/P1B4P/1PP2P2/1K6 w - -|f7c7 e8e7 c7c6 e6c6|1990|l
09Yiq|8/8/6Q1/4p1q1/5k2/5P2/6P1/6K1 w - -|g2g3 g5g3 g6g3 f4g3 f3f4 e5f4 g1f1 g3f3|1990|vC
1IODc|2rq1r1k/4b3/p2npnQ1/1p1pR3/3P1B2/PPP4P/5PP1/R5K1 b - -|f8g8 e5h5 f6h5 g6h6|1990|bmy
0YbOL|r2q1rk1/pp1bbppp/2n1p3/3pN2n/3P4/P1NBP1B1/1P3PPP/R2QK2R b KQ -|h5g3 d3h7 g8h7 h2g3 h7g8 d1h5|1991|jry
19ayW|8/p1k2p1p/2p1p1p1/2PbP1P1/4BP2/P3K3/6P1/8 w - -|e3d4 d5e4 d4e4 c7b7 e4d4 b7a6 d4c4 a6a5 c4b3 a5b5|1991|B
0IEUy|1k5r/1p4pp/3rp3/2p1n1Pq/3p1B2/1B1P1nKP/PPP2P2/R2Q1R2 w - -|f4e5 h5g5 g3f3 h8f8|1991|gm
0MSpO|2k4r/pp3N2/1q2p2p/3pP2p/3P1Qn1/8/PP3P2/5RK1 b - -|h8g8 f7d6 c8b8 f4f7|1992|q
0XScM|rn2k2r/pp2b1pp/2p2p2/8/3p1B2/7P/PPP2PP1/RN2R1K1 b kq -|b8d7 f4d6 d7e5 d6e7 e8e7 f2f4 e7d6 f4e5|1993|h
0NK7X|1r4k1/pp4b1/2b4p/2p4Q/P2pBq2/3P4/1PP2K2/R3R3 w - -|h5f3 f4h2 f3g2 b8f8 f2e2 h2g2 e4g2 c6g2|1994|oty
0NlDC|6k1/5p1p/5p2/8/6PP/1p1KP3/R1N5/1r6 w - -|a2a1 b1a1 c2a1 b3b2|1994|n
0eYdH|r5k1/1p2Rp2/2qp1Qp1/5p1r/p1P5/Pn1B4/KP6/3R4 b - -|a8f8 e7f7 f8f7 f6g6 f7g7 g6h5|1995|gkm
0O55I|6R1/p2Q3p/1b2pp2/5k2/5PP1/1P2P3/P1KP3r/5q2 b - -|f5e4 d7c6|1995|a
1TJ3j|rnb1k2r/p4pq1/2pR2np/1pB1p1p1/4P3/1B3Q2/PPP2PPP/5RK1 b kq -|b8a6 b3f7 g7f7 d6d8 e8d8 f3f7|1996|mox
1SsNG|r4rnk/2qbn1bp/3p4/1ppP1pP1/4pP1P/R1N1N3/1PP1B3/2BQ1R1K w - -|e2b5 a8a3 b2a3 g7c3|1996|k
0GbDM|r6r/1pp1qkpp/5n2/3P1b2/pbPN4/NK1n1P2/PP4PP/R1BQ1B1R w - -|b3c2 d3e1|1996|aj
0uS3z|r6r/1bkp1Np1/p1nb1q2/1p1B4/8/6P1/PP1Q3P/2R1R1K1 b - -|h8e8 d2a5 c7b8 e1e8|1997|hs
10wKu|3rr1k1/pb3pp1/7p/1B3P2/4P3/1P2p2P/P1QN2P1/6K1 w - -|b5e8 e3d2 c2d1 b7e4|1997|kn
07clM|4r2k/pp4r1/8/8/4P1qb/4QR1p/PP2R3/5B1K b - -|e8e4 f3f8 h8h7 e3e4 g4e4 e2e4|1998|ry
1bzip|1k1r2nr/6pp/pp1Npp2/q2pP3/3P1P2/5N2/1Q4PP/1R4K1 b - -|g8h6 b1a1 a5a1 b2a1|1999|l
09Eh7|1r2r1kb/2q1Bp1p/3R2B1/p7/5P2/1Pp4P/P1Q3R1/1K6 b - -|h7g6 d6g6 f7g6 c2g6 h8g7 g6g7|1999|cm
0iJ9p|2rr2k1/p3qppp/1p2pn2/8/Q2N4/2P5/PP3PPP/3RR1K1 b - -|d8d6 d4f5 e7d7 a4d7 d6d7 d1d7|2000|t
18ot8|2kr3r/1b1pb1Q1/2p2p2/7q/3pPB2/pB1P2P1/2P1K2P/R6R w - -|e2f2 h8h7 b3f7 h5f7 g7f7 h7f7|2000|t
1Rmb2|8/7p/R5b1/2pNp2k/2P1P2P/7K/p1r3P1/8 b - -|g6e4 g2g4|2000|a
1D0Z7|4r1k1/R1p1qp1p/1p4p1/2bP4/8/5N2/1BQ2nPP/3N3K w - -|d1f2 e7e1 f3g1 e1g1 h1g1 e8e1|2000|cmp
0gRqu|r1b1k2r/1p3ppp/1pp2q2/4p3/1PB1Pn2/1QP2N1P/P2R1PP1/5RK1 b kq -|f6g6 c4f7 g6f7 d2d8 e8e7 b3f7|2001|gmx
0PLhx|r5k1/p1q4p/6p1/RQ3pB1/1P1bpP2/7P/6PK/8 b - -|c7d6 b5c4 g8h8 a5d5|2001|q
1l7Gx|2Q5/7k/p2q1p2/1b2p1p1/p3P3/5P2/B4P2/7K b - -|d6e7 c8g8 h7h6 a2f7 e7f7 g8f7|2001|u
07Al6|6r1/8/R2bpk2/2p1p2p/1pP1P2P/1P1N1P2/4K3/8 b - -|g8g2 e2f1 g2d2 a6d6 f6e7 f1e1|2001|v
0dfue|1rr5/1p3kbR/6p1/p4p2/2qPpQ2/P1P1P3/1P3PP1/2KR4 b - -|b7b5 f4e5 c8g8 h7g7 g8g7 e5b8|2001|ho
0YlTy|4k3/3R4/1p2P3/2bB1R2/2P5/5K2/6r1/6r1 w - -|d5c6 g2f2 f3e4 g1e1 e4d3 e1e3|2001|cy
15X7o|q3r1k1/p4p2/2n4p/6p1/3P2b1/2n2NB1/P3BPPP/R2Q1RK1 w - -|d1c2 c3e2 g1h1 g4f3 g2f3 c6d4|2002|hky
0gSSR|6k1/Q4pp1/P6p/4p3/8/6P1/r2r1PKP/8 b - -|d2d4 a7b8 g8h7 b8b1 f7f5 b1a2|2002|gC
1D1f0|r4r1k/1p4pp/p1p1Q3/2PpP3/1P1P2Pq/P3bnNP/1B4K1/R4R2 w - -|f1f3 f8f3 g2f3 a8f8 e6f6 g7f6|2002|p
16Vk2|r2q3k/pp3r2/3b2Q1/2pB1p2/6n1/P2P1n2/1PPN1P1P/R5RK w - -|d5f7 g4f2 h1g2 f3h4 g2f2 h4g6|2002|g
0PSmH|7k/3q2bp/p2p2p1/1pp3rr/8/3PN2P/PPP1QPPK/R4R2 w - -|c2c3 g5g2 e3g2 d7h3 h2g1 h3h1|2002|cm
1S1w4|k2r4/1p6/pqp2Q1p/6p1/4R1P1/2P2P2/PP4P1/2K5 w - -|e4b4 b6g1 c1c2 g1d1|2003|b
1Yj4F|4kr2/4b1qp/p1PQ4/1p5p/7P/5bP1/P4P2/4R1K1 b - -|f8f6 d6d7 e8f8 c6c7|2003|n
0kAQC|1r3k2/2b2ppp/2p1b3/4P3/p1Pp4/1N1P1R2/P5PP/4R1K1 w - -|b3d4 c7b6 e1e4 b8d8 f3f4 g7g5 g1f1 g5f4 d4e6 f7e6|2003|h
0RLEm|8/8/2k1p3/1R3p2/3P4/8/6K1/8 w - -|g2f3 c6b5 f3f4 b5c4 f4e5 f5f4|2004|fv
0V9u5|r5k1/6r1/8/2Bp4/1PbNPq2/5P2/pKR5/Q6R w - -|b2c3 f4e3 c3b2 e3a3|2004|b
1YxnM|2rq2kr/1p1nNp2/3Q4/2p3p1/2P5/4P3/P4PPP/b3KB1R b K -|g8f8 e7c6 f8g7 c6d8|2004|j
0YFqB|6R1/8/P7/3k4/1P1n4/6p1/5b2/5K2 b - -|d4f3 g8g3 f2g3 a6a7|2004|mn
0CJYV|q7/4P2k/2rP2p1/1p2Rp1p/pB3P1P/P5P1/5P1K/8 b - -|c6c1 b4e1 a8e8 d6d7 e8d7 e7e8q d7e8 e5e8|2004|nu
1lArk|7Q/8/ppq1pkp1/2p4p/7P/2P2PPK/P7/8 b - -|f6f5 h8f8 f5e5 f8f4 e5d5 c3c4|2005|cC
1ieb3|8/p2p4/6P1/4B3/1Pb2K2/8/6k1/8 b - -|g2f2 e5d4 f2e1 d4a7|2005|gB
1CkMA|r2qkb1r/pp2p2p/2n4p/3pP3/1p1P2b1/3B1N2/P1P3PP/RN1Q1RK1 b kq -|c6d4 f3d4 g4d1 d3b5|2005|m
0hrGk|5k2/5p2/7p/P2p2p1/1N6/6P1/2r2bPK/R7 b - -|c2c5 b4d3 c5a5 a1a5|2005|g
03R9f|3N4/1P2R3/2pp4/pr6/8/2n5/2P2k2/2K5 w - -|d8c6 c3a2 c1d2 b5d5 c6d4 d5d4|2005|c
1JK67|1k3b1r/pp6/2rp1p2/4p1pp/5q2/1PNQ3P/P4PP1/1R1R2K1 b - -|f8e7 c3d5 e5e4 d3d4 f4e5 d4e5 d6e5 d5e7|2006|gk
1Nycr|8/5p1p/7k/2P1QKp1/8/5P1P/8/1q6 w - -|f5g4 f7f5 g4g3 b1g1|2006|bC
0E5pf|2R1R3/3k2p1/1r3p1p/p2r1P2/1b1P3P/4B3/4K3/8 b - -|b6c6 c8d8 d7c7 d8d5|2006|i
11Snp|2rq1rk1/4pp2/p7/1p4Np/3bQBbP/8/PPP2PP1/2K4R b - -|f7f5 e4e6 g8g7 f4e5 d4e5 e6e5 g7g6 g5e6|2006|y
1RT0X|2kr1b1r/pppb1ppp/3q4/1B2n3/3PQ3/P7/1PP2PPP/R1B1K2R w KQ -|d4e5 d6d1 e1d1 d7g4 d1e1 d8d1|2006|cjmp
1fsLb|r2qk2r/pp3ppp/2n1pn2/2bp1b2/8/PP3N2/1BPNPPPP/2RQKB1R w Kkq -|b3b4 c5f2 e1f2 f6g4 f2e1 g4e3|2007|mpx
1CT1N|r1b5/pp2Qpk1/2p1p1pp/8/2PP2n1/3B4/P4qPP/R3R2K b - -|f2d4 e1f1 g4f2 f1f2 d4f2 a1f1|2007|mq
0s9X0|r1b2rk1/1pq1bppp/p3pn2/3Nn1B1/3P4/8/PP2BPPP/2RQ1RK1 b - -|c7d8 d5e7 d8e7 d4e5|2007|y
0p8Ke|5rk1/p3qppn/1pp1b2p/4P3/2PrNQ2/6R1/P5PP/1B3R1K b - -|h7g5 e4f6 e7f6 e5f6 d4f4 f1f4|2007|y
0tEjB|r3r2k/pp5p/4b1p1/3B2q1/8/3Q3P/PPPRp3/2K1R3 b - -|a8d8 d3d4 h8g8 d5e6 e8e6 d4d8 g5d8 d2d8|2007|j
19nkF|6k1/5pp1/1P1Qp3/2R4p/8/7P/1q3PPK/r7 b - -|b2f2 d6d8 g8h7 c5h5 h7g6 d8g5|2007|c
0ln2v|r2qk2r/2p2ppp/p1n1pn2/1p2N3/QbBPbB2/2N1PP2/PP4PP/R3K2R w KQkq -|e5c6 b4c3 b2c3 e4c6|2008|r
0qyIE|2r2rk1/pp2bppp/1q2pn2/3N4/3P1B2/1Q1nPB1P/PP3PP1/2R2RK1 b - -|b6b3 d5e7 g8h8 c1c8|2008|fg
0RCJD|2r1k2r/pq1bpp1p/1pnp1np1/1B2P3/1BQ4P/2R2N2/P1P2PP1/4K2R b Kk -|c6e5 c4c8 b7c8 c3c8|2008|bh
1H5U2|6K1/5B2/4PkP1/8/8/8/8/7r b - -|h1g1 g8f8 g1g6 e6e7|2008|n
0Kk8i|r5k1/1R3p1p/p2p1Bp1/q1pP4/2Pb4/5Q1P/P4PP1/1R2r1K1 w - -|b1e1 a5e1 g1h2 d4f2 f3f2 e1f2|2008|y
11w9I|r1b1k1r1/ppp2p1p/3p1B2/8/2B5/2P3P1/Pb3K1P/1N2R3 b q -|e8d7 c4b5 c7c6 e1e7 d7d8 e7b7|2008|j
1fvA3|r1b2rk1/1pp1nppp/p1np2q1/2b5/3NPP2/2P1B3/PPN1B1PP/R2Q1RK1 b - -|g6e4 e2d3 e4d5 c3c4|2009|l
0tr5J|4r1k1/1R3ppp/3Pp3/8/2pR4/7P/5PPK/2r5 b - -|c4c3 d6d7 e8d8 b7b8|2009|nA
0H1hW|2r4k/1R1Q3p/p4pp1/4p3/8/1B1K1P2/2P3PP/5q2 w - -|d3e3 f1e1 e3d3 c8c3|2009|b
0vj4t|2r4k/5Qpp/3p1bPP/1r1Pp3/8/1P6/P1R5/1KB1q3 b - -|c8g8 f7g8 h8g8 c2c8 f6d8 c8d8|2009|cmp
1XRyY|8/pp1k4/4p3/2P1K1p1/P6p/3P3P/6P1/8 b - -|d7c6 d3d4 c6d7 e5f6|2009|uz
0N0S8|5rk1/1p4r1/p3p1b1/2PpPq2/P2P1b1p/5R1P/3B2P1/1Q3RK1 w - -|f3f4 f5f4 f1f4 g6b1|2009|j
03SUf|r2q3r/pp2kpp1/2n1pb2/3p4/3n2Q1/2NB4/PPPB1PPP/3RR1K1 b - -|f6e5 e1e5 c6e5 g4d4|2010|ko
18Tx6|Q2n1r1k/2p3b1/3p2bp/pq2ppp1/3P4/2P1P2P/PP1N1PPB/R4RK1 w - -|d2b3 d8c6 c3c4 b5b6 a8f8 g7f8|2010|l
1Jf8O|r3bk1r/1ppqn1pp/p1nbQp2/8/3P3N/1BN4P/PP3PP1/R1B1R1K1 b - -|c6d4 e6f6 g7f6 c1h6|2011|bm
0af6F|8/pp4pp/8/2p1k1P1/PP2Pp1P/2P2K2/8/8 b - -|c5c4 h4h5 g7g6 h5h6 b7b6 b4b5|2012|uvwz
0Q2jz|8/7p/2Q2kpq/5p2/8/8/5PP1/6K1 b - -|f6g5 f2f4 g5f4 c6c1 f4e5 c1h6|2012|ipC
0uhEF|r1r5/4nN1k/4p1pp/4N2P/4Pq2/2Q5/PR6/1K4R1 w - -|c3g3 c8c1 g1c1 f4g3|2012|o
06XtR|1r6/3q1k2/3P3p/3R1P2/8/1pQ2KP1/6P1/8 w - -|c3b2 d7c6 b2e5 b8e8 e5d4 b3b2|2012|hn
1aIbG|8/2p5/3bPk1p/1K3P1B/1p4P1/1Pr5/4R3/8 b - -|c3b3 e6e7 d6e7 e2e6 f6g5 e6e7|2013|noqy
0Mj9L|1kr5/p3r1pp/2Q5/3pP3/1q2b3/5N1P/PPP2PP1/1K1RR3 w - -|c6d6 b4d6 e5d6 e4c2 b1a1 c2d1|2013|g
0vsyv|r4rk1/p4ppp/8/2p1b3/B2n1Pb1/2NP2q1/PPP3P1/R1BQ1RK1 w - -|d1e1 d4f3 f1f3 g3e1|2013|hoy
1lHnf|8/8/2p3p1/5k1p/1P5P/5P2/4K3/8 w - -|e2e3 g6g5 h4g5 f5g5|2013|z
0DrGp|rn6/1pp3pk/pb2Q2p/4P3/1P1rNq2/P4P2/4BP1P/R3K2R w KQ -|a1d1 d4e4 f3e4 b6f2|2014|jx
17Ogg|8/p1pb2p1/P2k2P1/1P6/3K4/3B4/8/8 b - -|c7c6 b5b6 a7b6 a6a7 c6c5 d4e3|2014|nvB
0FXnt|2k5/pp3pp1/1qb1p2p/r3P3/1b3P1P/1PQ4N/P5P1/1K1R1B1R w - -|c3d4 a5d5 d4b6 d5d1 b1c2 d1d2 c2c1 a7b6|2014|im
15Yfg|8/p4p1p/4k1p1/6P1/RP3P1P/2r2K2/P7/8 w - -|f3g4 h7h5 g5h6 f7f5 g4g5 c3g3|2014|cA
0iO8u|3qbnkr/r5pp/1p1p1p2/p1p1pP2/P1P1P2Q/1P1PB1R1/6PP/1R4K1 b - -|g7g5 e3g5 f6g5 g3g5 d8g5 h4g5|2014|y
01xUb|r1b1k2r/1p2qpbp/p1n1pnp1/8/Q7/2N2N2/PP1B1PPP/2KR1B1R b kq -|b7b5 f1b5 e8g8 b5c6|2014|h
0pvE3|3Q1rk1/6p1/4p3/Q3Pp2/6K1/3bRPP1/7q/8 w - f6|e5f6 d3f5 g4f4 h2h6 f4e5 h6e3 e5d6 e3d4|2015|io
0YaQR|4r3/1p2P1k1/p2P1pp1/8/6q1/5b2/PPnQ1K1P/5R2 b - -|g4d4 d2d4 c2d4 d6d7 e8e7 d7d8q|2015|n
0rDFr|6k1/p4p2/2p4p/1p4p1/4q3/P1P2pPP/BP5K/3Q4 w - -|d1d8 g8h7 d8d1 e4e2 d1e2 f3e2|2015|nv
1FjL8|8/8/1p6/p1k4p/2P4P/1PK5/8/8 w - -|c3d3 c5b4 d3c2 a5a4 b3a4 b4c4|2015|oz
0pVwD|rn1q1r2/pb2bkpp/1p2pn2/2p2P2/2B1p3/1PN5/PBPP2PP/R2Q1RK1 b - -|b7d5 f5e6 d5e6 d1h5 f7g8 c4e6|2015|ho
16qqL|2r3k1/3r2p1/pp2N2p/2b5/2Rn4/P5P1/1P3PKP/3R4 w - -|e6d4 c8d8 d4e6 d7d1 e6d8 d1d8|2015|u
0Kpqu|6r1/5pk1/p1r1p1Pp/1p1bP3/2q5/P5Q1/1P3PP1/1B1RR1K1 w - -|d1c1 c4c1 e1c1 c6c1 g1h2 c1b1 g3f4 f7g6|2016|gk
11sgB|r1b2rk1/pR3pp1/2pq1n1p/4p3/Q1B1P2B/2P2P2/P5PP/5RK1 w - -|b7a7 d6c5 h4f2 a8a7 a4a7 c5c4|2016|r
16NrD|r1bq1rk1/pp2bppp/2n1p3/2ppN2n/3P4/2PBP1B1/PP1N1PPP/R2QK2R b KQ -|h5g3 d3h7 g8h7 h2g3 h7g8 d1h5|2016|jry
0gCk8|2r1r1k1/1p1bppbp/p2p1npB/q3nP2/2PNP3/2N5/PP1QB1PP/3R1R1K b - -|f6e4 c3e4 a5d2 h6d2|2016|f
0TttQ|8/K3k3/2P3P1/1P6/P5p1/6bp/6P1/8 w - -|b5b6 h3g2 c6c7 g3c7 b6c7 g2g1q|2017|nB
0xSbd|1k6/2p4R/p7/6P1/1p2P3/r6P/5K2/8 b - -|b4b3 g5g6 a3a2 f2f3|2017|vA
1KNri|3rkb1r/pp4pp/5p2/2qNn3/4QP2/8/PPPB2PP/R3K2R w KQk -|d2b4 c5d5 e4d5 f8b4|2018|jkmo
0Yba3|8/r7/5npk/p1qr2p1/1p1p1P1P/1P1P2R1/2PQ2P1/5RK1 b - -|g5h4 f4f5 h6h7 g3g6|2018|j
13mCT|r4n1k/pp2R3/3p1rp1/2pP1qNp/2Pb1P2/P6R/1P1B2PP/3Q3K w - -|h3h5 g6h5 d1h5 h8g8|2018|v
15lqn|3r2k1/Bb3pbp/2q2r2/1p3B2/8/2P5/PP3QPP/R4RK1 w - -|f2g3 d8d2 f1f2 d2f2 a7f2 f6f5|2019|k
1mRnq|2rr2k1/3q1pp1/1Q2p2p/p7/4BP2/6B1/PP4PP/1K5R w - -|e4f3 d7d3 b1a1 d3d1 h1d1 d8d1 f3d1 c8c1|2019|cdm
1O9JO|6k1/1q6/2p1p1p1/p1Q1P3/8/6P1/P4PK1/8 b - -|b7b5 c5b5 c6b5 g2f3|2019|vC
17asY|1kr4r/pp1n1ppp/3bp3/3q4/Q1BP2b1/P3PN2/1B3PPP/2R2RK1 b - -|d5f5 a4d7 h8d8 d7b5 f5b5 c4b5|2019|f
0VgdN|8/R5pp/P4k2/8/2p1p3/3n2PP/1r6/3R1K2 w - -|a7c7 e4e3 f1g1 e3e2|2019|n
0nAQr|r1b1q1kn/1p1p1p1p/1b1P1Qn1/2p3N1/1BB5/2P1r3/P5PP/R4R1K b - -|c5b4 g5f7 h8f7 c4f7 e8f7 f6f7|2019|g
0mBZq|1k3nnr/ppq1bbpp/2p5/2P1NB2/8/7P/PP1Q1PP1/R3R1K1 b - -|g8h6 e5d7 f8d7 e1e7|2020|js
0lbh6|3q3k/6p1/5PP1/8/2Q1BP2/P7/KP5p/3r4 b - -|g7f6 c4f7 d8g8 g6g7 g8g7 f7h5 h8g8 h5d1|2020|gnqy
0aJiJ|8/5p2/3p2p1/PKnP4/3NPk2/5P2/8/r7 b - -|f4e3 d4c2 e3f3 c2a1 f3e4 a1b3 c5b3 a5a6|2020|g
12mVV|5rk1/1p2q1p1/p1pRp2p/2PbP3/1P4PP/P2Q4/2B5/6K1 b - -|e7h4 d3h7 g8f7 c2g6 f7e7 h7g7 f8f7 g7f7|2021|co
1dLuf|8/5k2/4pp1p/8/4RPPK/5r1P/8/8 w - -|g4g5 f3f4 e4f4 h6g5 h4g4 g5f4|2021|gmpA
0zGVj|6r1/pp3k1R/2p1q3/8/1P1PpP2/P3BpP1/5K2/6R1 b - -|f7g6 h7h6 g6h6 f4f5 h6g7 f5e6|2021|jmy
0MbEu|r1r3k1/p2q2b1/3Pp1pp/pP2Pp2/2B4P/P4b2/1B1Q1PnR/2R2K2 w - -|h2g2 c8c4 c1c4 d7b5|2022|hk
0LHg3|4rk1r/1pp2p2/p2p4/2bB1PQ1/3P4/2P3Pq/PP3P2/4RNK1 w - -|f5f6 e8e1 g5g7 f8e8 g7f7 e8d8 f7e7 e1e7|2022|f
0NVIu|r2r2k1/5pp1/3Q3p/8/1P1pPP2/7P/1q4P1/2R1R1K1 w - -|d6c5 a8a2 c1c2 b2c2 c5c2 a2c2|2022|u
14pTk|rnb2Q1k/p5rq/2pp4/4p1P1/4P3/2Np4/PPP2P2/2KR4 b - -|h7g8 d1h1 c8h3 h1h3 g7h7 h3h7 h8h7 f8h6|2022|chpy
1hhOL|r3q1r1/p4bk1/3b1npp/1p1Pp3/5P1Q/2BB4/PP4PP/R3R1K1 b - -|b5b4 f4e5 d6c5 c3d4 c5d4 h4d4|2022|g
0ru2Y|8/4r3/8/5k1p/1R2n1pP/4R1P1/5r2/6K1 w - -|e3e4 e7e4 b4b5 e4e5 b5e5 f5e5 g1f2 e5d4 f2e2 d4e4|2023|vwA
0KE1r|r3k2r/pp1b1p1p/2n1pp2/q2p4/1b1P4/1QN1P1N1/PP3PPP/R3KB1R w KQkq -|g3h5 c6d4 e3d4 d7a4 b3a4 a5a4|2023|hmq
1H2k3|8/p1p4p/1p6/1P1kp1p1/PP6/3KPP2/7P/8 b - -|c7c6 b5c6 d5c6 d3e4 c6d6 e4f5|2023|z
1EBul|8/2R2p1k/p2p1Ppp/1p6/5N2/P2r2r1/7K/8 b - -|g3f3 c7f7 h7g8 f7g7 g8f8 f4e6 f8e8 g7e7|2023|c
1AKrz|8/ppq1Nkp1/5p1p/7B/3p4/P6P/b1r3P1/4R2K b - -|f7f8 e7g6 f8f7 g6h8 f7g8 e1e8 g8h7 h5g6|2023|cj
0MNrM|5k2/5Bpp/3p1b2/4pP2/8/1QP1q2P/1P6/R3K3 w - -|e1d1 e3d3 d1c1 f6g5|2023|b
0vZuF|8/ppp3R1/5p1p/5k2/5PP1/2r5/P3r2P/5RK1 b - -|f5e4 g7e7 e4d3 f1f3 d3d4 e7d7 d4e4 f3c3|2023|oA
0AL2v|2r3k1/6Pp/8/2P2p2/p2Bp3/Pr1bP3/3K1PP1/2R4R w - -|h1h7 g8h7 c1h1 h7g6 h1h8 b3b8|2024|fv
16JDY|8/8/4pk2/8/5pK1/4b3/8/4R3 w - -|e1e3 f4e3 g4f3 f6f5 f3e3 f5e5|2024|fvw
0hRYS|3k3r/p1p2ppp/2Qb4/8/3P4/2NPqB1b/Pr4P1/R4R1K b - -|h3d7 c6a8 d7c8 f3g4 e3h6 g4h3 h6h3 g2h3|2024|h
0GTDX|8/1p6/2pk2p1/P6p/1P1K3P/6P1/8/8 b - -|d6e6 d4c5 e6d7 c5b6 d7c8 a5a6 b7a6 b6c6|2024|oz
0zsU6|r6k/1ppq1p1p/p2p2P1/3NrP2/2P5/P1Q5/6KP/5R2 b - -|h7g6 c3h3 h8g7 f5f6 g7g8 h3d7|2024|jy
1Q9xy|8/4k3/1p2r1PK/1p6/2p5/P1Pp4/1P6/3R4 b - -|e7f8 h6h7 e6e7 h7h8|2025|vA
1VQJL|r4r1k/pp4b1/3pq1pp/3N1p2/2P4P/1P2n1P1/PB1QP3/R3K2R b KQ -|e3d5 d2h6 h8g8 h6g7|2025|bhy
1msPS|1k5r/1pp1q3/p1b3N1/4b3/1P4p1/P3P3/2Q1BpP1/2R2K2 w - -|g6e7 h8h1 f1f2 g4g3|2025|b
0mv3g|rnbq1rk1/4bp1n/3p3Q/2p1p3/1p2P2P/1B1P1N2/NPP2PP1/2KR3R b - -|c8g4 h6g6 g8h8 g6g4|2025|h
0QwI5|8/8/8/4Qr1k/5rp1/5P1p/7P/5RK1 w - -|f3g4 f4g4 g1h1 f5e5 f1f5 g4g5|2026|C
13xWn|2r3k1/5ppp/p1P5/8/8/P1bR1N2/6PP/6K1 b - -|c3b2 c6c7 b2f6 d3b3 g8f8 b3b8 f8e7 b8c8|2026|hnu
07GRu|8/6bk/6p1/1P2q2p/2Q5/p7/6PP/5R1K w - -|c4b3 e5e2 f1c1 a3a2|2026|n
1SlfU|5r2/6q1/1k2p2p/p1p1n3/PpPp3Q/1N1P1rP1/2P3K1/4RR2 w - -|e1e5 g7e5 f1f3 e5e2 g2h3 e2f3|2026|o
0BGvj|5R2/k7/p1pN4/Bp2p3/3bP3/3P4/P2r4/K1R5 w - -|a1b1 d2b2 b1a1 b2b4 c1c3 d4c3|2026|cj
1Vf8H|8/8/2p5/p5k1/P2PP2p/5K2/8/8 w - -|e4e5 g5f5 f3g2 c6c5 d4c5 f5e5 c5c6 e5d6 g2h3 d6c6|2027|oz
1ATuK|3r4/3q1p1n/p1pp3k/1p2pPb1/1P1nP1Q1/P1NP4/1NP2KP1/R7 b - -|d8g8 a1h1 h6g7 f5f6 h7f6 g4g5 g7f8 g5f6|2027|hoy
0VAxO|1r3rk1/5ppp/p1b5/q3PP1N/2pB4/b1P5/1P3R1P/1KQ3R1 w - -|c1h6 c6e4 b1c1 a3b2 c1d1 a5a1|2028|h
1ex2k|8/k3r3/2R1N3/1K1P4/1P6/8/2r5/8 b - -|c2c6 b5c6 e7b7 b4b5 b7b6 c6c5|2028|u
0VqpL|r3k2r/1p1bqpbp/p4np1/3pN1B1/3Q4/8/PPP2PPP/RN3RK1 b kq -|e8g8 e5d7 f6d7 d4g7 g8g7 g5e7|2028|jy
16KbS|8/pp3p2/6P1/3pkP1K/1P6/P2R4/8/6r1 b - -|e5f5 d3f3 f5e4 g6f7 e4f3 f7f8q|2029|nA
0XBZG|8/5pk1/1P2p1p1/3p3p/8/1Q3P1P/6PK/4q3 b - -|e1e5 f3f4 e5f4 b3g3 f4e4 b6b7|2030|nvC
0yEYT|4Q3/k1p4R/1b6/4pp2/2qr4/1R3P2/KPP5/8 w - -|c2c3 d4d5 h7d7 d5a5 a2b1 c4b3|2030|ou
0r0he|2r1r3/p1p2p1k/2p4N/6bn/2P5/P2P4/1PKN1q2/R2Q2R1 w - -|d1h5 f2d2 c2b1 d2d3 b1a2 d3c4|2030|o
0fOk3|8/p2Q2k1/1p4pq/7p/3Prp2/2P5/PP3K2/7R b - -|g7h8 d7c8 h8g7 c8b7 g7f8 b7e4|2030|gy
1FANp|8/2k5/p1P2ppp/P2K4/6P1/7P/8/8 w - -|d5c5 f6f5 g4f5 g6f5 c5d5 f5f4 d5e4 c7c6 h3h4 c6b5 e4f4 b5a5|2031|uz
1bGDp|3r1rk1/ppq2ppp/2n5/1BQ5/1n1PN3/5P2/PP3P1b/R1B1RK2 b - -|d8d5 e4f6 g7f6 c5f8 g8f8 c1h6 f8g8 e1e8|2031|cmpy
0qWu4|8/5R2/4pNpk/b2pP2p/8/5KPP/2r2P2/8 b - -|a5b6 f6g8 h6g5 h3h4|2032|b
0o14m|7k/6pp/3p1b1P/p3q3/8/PBp1r3/KP4Q1/5R2 b - -|c3b2 h6g7 f6g7 f1f8 g7f8 g2g8|2032|cmn
0KuxT|3q1r2/1b1nbp1k/4p2p/3pP2Q/2pP1PPN/1pP5/1P6/rNKR3R b - -|f8g8 h5h6 h7h6 h4f5 h6g6 h1h6|2032|cjmp
0ARGF|6k1/5p2/4p1p1/4R2p/2PpN3/3Pn3/1r2N1P1/6K1 w - -|e2d4 b2b1 g1f2 e3g4 f2f3 g4e5|2032|g
15cXI|8/8/8/R7/4pk1P/5p2/7r/4NK2 w - -|h4h5 h2h1 f1f2 e4e3|2032|b
121Xk|k2r4/1Rp2p2/2Pb1p2/q7/P6p/8/5PPP/1Q4K1 b - -|h4h3 b7b5 a5a7 b5a5|2032|h
1gUBK|8/8/1ppkPp1p/1p3P1P/1P3KP1/8/8/8 b - -|d6e7 g4g5 f6g5 f4e5 g5g4 f5f6|2033|vz
0wPe5|3N4/3k4/8/1R3pp1/4n3/5K1P/r5P1/8 w - -|d8b7 a2a3 f3e2 e4c3 e2d3 c3b5|2033|gjy
1XonJ|4r3/pp4pp/6b1/4k1B1/5P1P/1B6/PP1R2PK/4r3 b - -|e5e4 b3c2 e4e3 f4f5|2033|bj
1HI5H|6k1/p2r2rp/1p1pq3/1PpR1p2/P1Q5/K3PP2/3R4/8 b - -|e6e3 d5d3 d6d5 d3e3 d5c4 e3e8 g8f7 d2d7|2034|js
1Idt5|rn1qk2r/pp1nppb1/3p2p1/6Bp/2BNP1bP/2NQ4/PPP2PP1/2KR3R b kq -|g4d1 c4f7 e8f7 d3c4 f7e8 d4e6 d1g4 e6d8|2034|gmpx
14ORb|r1bq1rk1/ppb2p2/2n5/2P1N3/3Pp3/6Q1/PP4P1/RN3RK1 b - -|g8h7 f1f7 f8f7 g3g6 h7h8 e5f7|2034|cgmpry
1g7z9|rn6/pQ5p/2p5/3Pk1p1/2P2p1b/7P/PP3PPK/RNq5 w - -|b7a8 h4g3 f2g3 f4g3 h2g3 c1f4|2034|cmp
18RC3|r5k1/3bq2N/1b2p1p1/1p1pPr2/1PpP1P2/2P5/6RP/2BQ2RK b - -|e7h7 g2g6 g8f8 d1g4|2034|y
0xpni|3qrnk1/7p/4P1pQ/p5N1/8/3p2P1/P4R1P/7K b - -|d8d5 h1g1 d5b7 f2f7 b7b1 g1g2|2034|v
1KGhq|r2qkbnr/ppp3pp/2np4/4N3/2BP2b1/6N1/PPP2PPP/R1BQK2R b KQkq -|g4d1 c4f7 e8e7 c1g5 g8f6 g3f5|2034|cy
0XtKd|5rk1/5ppp/p5b1/q7/2NN1R2/1P6/P5PP/5R1K b - -|a5a2 f4f2 a2f2 f1f2|2036|l
0EqMq|8/1R2P1R1/4r3/4r3/1kp5/p7/K1P5/8 b - -|b4a4 g7g8 e6e7 g8a8 e5a5 a8a5 a4a5 b7e7|2036|uA
167dT|1k1r3r/1p3p2/pR2ppp1/8/Q3P3/7P/PP2qPP1/5RK1 b - -|h8h5 a4c6 d8d7 c6d7|2036|h
0hEWW|2k3r1/1pR4R/p2qp3/8/P2rQ3/8/4K3/8 b - -|c8d8 c7c8 d8c8 e4b7 c8d8 b7a8 d6b8 a8b8|2036|cmpy
17joJ|4r1k1/1pb1qpp1/2p4p/r1Pp4/5PR1/p2BP2P/2Q1NP2/B1K5 b - -|a5c5 d3h7 g8h8 a1g7|2036|by
0hR3S|8/2p2pk1/1p5p/pP6/P1P2P1q/5Q1P/7K/8 w - -|f3g4 h4g4 h3g4 f7f5 g4g5 h6g5|2037|C
1Y2QA|3r4/1k5p/1pq3p1/8/1Q2RP1P/4P3/PP6/1K6 w - -|e4e7 b7b8 a2a3 d8d1 b1a2 c6d5 b4b3 d1a1 a2a1 d5b3|2037|hov
046AR|3r1b1r/pp4pk/2p1p2p/5b1B/3Pq3/2P3P1/PP1K3P/R1BQ3R w - -|h5f3 d8d4 c3d4 f8b4|2038|bm
010WS|6k1/p2Q4/3p2p1/8/3qPn2/5P2/PPR3PP/6K1 w - -|c2f2 f4e2 g1h1 d4d1 f2f1 d1f1|2038|ch
1YsAT|8/8/5r2/4N1k1/4B2p/4Kp2/8/8 w - -|e4f3 f6e6 e3d4 g5f4|2038|h
12ciR|7r/1p3pnP/k1n1p3/1p2P3/1PKp1PP1/P7/8/5R1R w - -|c4c5 h8d8 a3a4 d8d5|2038|bu
1V1hN|3Q4/8/5ppk/p7/P4P1P/4PK2/8/5q2 w - -|f3e4 f1h1 e4d3 h1d1 d3c3 d1d8|2039|iC
0D1Z6|R7/6p1/P4pkp/8/6P1/7P/r4bP1/4R2K w - -|e1e7 f2g3 a8e8 a2a1 e7e1 g3e1|2039|u
1iJxF|8/8/1Kp5/Pp3k2/1P6/8/6bp/4R3 b - -|h2h1q e1h1 g2h1 b6c5 f5e4 a5a6 e4d3 a6a7|2039|n
12KNy|3r1r2/1p3pk1/4pNp1/6qp/8/2Q1bR2/6PP/2R4K b - -|e3c1 f6e8 g7g8 c3g7|2040|bj
1iLYj|6rk/pbq2p1p/3ppPr1/2p1n3/2P1N2R/8/PPQ1B1PP/5R1K b - -|g6g2 h4h7 h8h7 e4g5 h7h6 c2h7 h6g5 h7h5|2040|cgjmp
1b0PZ|r4rk1/ppp2pp1/2n4p/6b1/4N1b1/1B2p3/PPQ3PP/R6K b - -|g5f4 e4f6 g7f6 c2g6|2041|hmqy
1lOKk|3r4/8/p1P1k3/2K3pp/1P1Bp3/8/5P1P/8 b - -|g5g4 c6c7 d8g8 c5c6|2041|nv
0mPS9|r4rk1/2p2ppp/p1nqpb2/1p6/3P3P/2NBB3/PPP2P2/2KQ2R1 b - -|c6d4 c3e4 d6e7 e4f6 e7f6 e3d4|2041|hy
0h1zG|r7/pp5k/2p1b2p/2P2p2/5r2/2P5/PP3P2/4RR1K w - -|e1e6 a8g8 e6e7 h7h8 e7e3 f4h4 e3h3 h4h3|2042|cuvyA
030R2|8/8/6k1/2R4p/1r3Pp1/3K2P1/8/8 w - -|c5c4 b4c4 d3c4 h5h4 g3h4 g4g3|2042|A
1mVmw|rnbqkb1r/pp3ppp/2p5/4p2n/2BP1p2/5N2/PPP1Q1PP/RNB1K2R b KQkq -|c8g4 c4f7 e8f7 f3e5|2043|hpx
0s8DB|r3k2r/2pb1pp1/pp1p1q1p/n3nP1Q/P3P3/2PBBN2/2P3PP/1R3R1K b kq -|d7a4 e3g5 g7g6 g5f6|2043|l
0RT7S|r4r1k/pp3p1p/2p1p3/3n2N1/1n1P4/1PB2P2/q1P1Q2P/2K3R1 b - -|d5c3 g5f7 f8f7 e2e5 f7f6 e5f6|2044|cmy
1lldC|rn3b1r/1p4pp/p1k1b3/2Pp4/PP2pB2/2N5/2P1BPPP/2K4R b - -|b8d7 e2b5 a6b5 a4b5|2044|bm
1GTY9|1k1r4/5ppp/1p3q2/8/4Q3/2P2P2/1P5P/R6K b - -|f6e6 e4a8 b8c7 a1a7 c7d6 a8d8|2044|oy
0k3wq|r1b1k3/pp3pp1/2p1p3/4P3/B3P3/1Q4R1/PP1KNq2/R1B2nNr w q -|d2d1 f1g3 b3g3 f2g3 e2g3 h1g1|2045|k
0tWIu|8/8/1k6/1p6/pRr5/P1PK4/8/8 b - -|c4b4 c3b4 b6c6 d3e4 c6d6 e4d4|2045|vw
02E9M|r2qk2r/p1p2ppp/2pb1n2/3p4/2P2Qb1/1PN1P3/PB3PPP/R3KB1R w KQkq -|f4g5 h7h6 g5g7 h8h7 g7h7 f6h7|2045|lq
0jgYf|rnbqnrk1/pp4pp/3p4/3Pppb1/2B5/2N1BP2/PPP1N1PP/R2QK2R w KQ -|d1d2 g5e3 d2e3 d8h4 g2g3 h4c4|2045|gqy
0b2tI|r7/1p4rP/Bkb2Q2/q2pP3/5P2/1P1R4/2P5/1K5R w - -|b3b4 a5a6 e5e6 a6a2 b1c1 a2a1 f6a1 a8a1|2045|f
02NcP|r5k1/p4pp1/2p4p/2p5/QPP2BR1/7P/P4RPK/3rq3 b - -|e1f2 a4d1 h6h5 f4g3|2045|f
0jfLO|r3q1r1/pp2n1Bk/2b1p3/4P3/2P3p1/1B5R/P4P1P/2QR2K1 b - -|h7g7 c1h6 g7f7 h6f6|2045|b
1EJuj|1rb2rk1/1p3p2/p2p1np1/2pP1P1p/P1P1PN2/2N1R3/1P6/2K4R b - -|f6g4 e3g3 g8g7 f4h5 g6h5 h1h5 g7f6 g3g4|2046|hky
0b6y4|8/8/p2K4/1pp5/3k4/8/PPP5/8 b - -|a6a5 d6c6 b5b4 c6b5 a5a4 b5a4|2046|z
1bi1N|5Q2/1r6/4p1pk/4B3/P2P1p2/5bqP/1P4P1/6K1 b - -|h6g5 e5f6 g5f5 f6h4 f5e4 h4g3|2046|j
0JDno|r1b2r1k/pp2p1bp/5pp1/4P3/3q1P2/1P2NN2/1P2Q1PP/2R2RK1 b - -|d4f4 c1c4 f4h6 c4h4 h6h4 f3h4|2047|l
0BdVI|3q1k2/5r2/5n1R/p1Q1pP2/4p3/2PP4/1r3P2/R3K3 b Q -|d8e7 c5c8 e7e8 h6h8 f8g7 h8e8|2047|iy
1VWDx|3r3k/5p2/pp1Pb1pp/2r1P3/P2QN2q/8/1PP3P1/4RRK1 w - -|e1d1 c5c4 d4b6 c4e4|2047|i
09IGa|r3kb1r/ppp1pppp/2n5/4q3/6P1/3P1B1P/PPP2P2/R1BQK1R1 w Qkq -|d1e2 c6d4 e2e5 d4f3 e1e2 f3e5|2047|gm
1fPy1|1RQ5/2p1rpkp/3p2p1/8/4P3/2qP3P/1p4PK/8 b - -|c3e1 c8h8 g7h6 h8f8 h6g5 f8e7|2047|g
0M5Ln|2rk2r1/1R3p2/R1n1p3/3pP3/Q1pP1q1p/2P1nN1P/5BP1/6K1 w - -|a6c6 g8g2 g1h1 g2h2 f3h2 f4e4 h2f3 e4f3 h1g1 f3g2|2047|cgm
17KfI|5rk1/3P3p/pB2Rbp1/1p6/1P6/P1rn1p1P/5PP1/3R2K1 b - -|g8f7 e6f6 f7f6 b6d4 f6e7 d4c3|2048|gmp
1XqBe|2k4r/pp1N1p2/2pPp3/7q/1QP5/4n1Pp/PPB5/R4R1K w - -|d7f6 h5e2 d6d7 c8d8 b4a5 b7b6|2050|v
0lyvf|7R/1p3P1R/p1b1k1p1/5p2/P2P4/3nP1K1/4r3/8 w - -|f7f8q e2g2 g3h4 g2g4 h4h3 d3f2 h3h2 g4g2|2050|cy
1g70j|k7/1p6/p7/6P1/5P2/1P1p1Q2/8/r2r1NK1 w - -|g5g6 d3d2 g1g2 d1f1 f3h3 f1g1|2051|n
1OEXh|2k5/1b2P3/pp1P3p/2q1npb1/2p2r2/P6B/1P2Q2K/3R1R2 b - -|c8d7 h3f5 f4f5 f1f5|2052|t
08DYP|2r2r2/p4kb1/2N3pp/1BN5/8/P3n3/1P4PP/4R1K1 b - -|e3f5 b5c4 f7f6 c5e4|2052|b
1EbtW|4r3/ppp2qbk/n2p4/3PpN2/1PP1P2Q/P3P3/3K2P1/8 b - -|h7g6 g2g4 e8h8 f5e7 f7e7 h4e7|2052|uy
0mzwK|8/8/1p2p1k1/pP1pP1P1/P5Kp/7P/8/8 b - -|g6h7 g4h4 d5d4 h4g4 d4d3 g4f3 h7g6 h3h4 d3d2 f3e2 d2d1r e2d1|2052|uz
1Ulxy|7r/6rP/p5pR/PB3pp1/1P6/2p1kPP1/6K1/3R4 b - -|a6b5 h6h1 c3c2 h1e1|2053|buA
0wDGo|8/1Qpkn2p/1Rnq1p2/r3pP2/3pP3/p2P3P/K3B3/2R5 w - -|b6b5 a5a7 b7a7 c6a7|2054|l
1b46g|rn1q1k2/p1p1b1r1/1p1p1pBp/8/3P4/3Q1b2/PPP2PPP/RN2R1K1 w - -|g2f3 d8e8 g1h1 e8g6 d3g6 g7g6|2054|h
1SnjH|8/2Q5/p7/k7/8/Pq3p2/1P6/1K6 b - -|a5b5 c7b7 b5c4 b7f7 c4d4 f7b3|2055|ioC
0I0k1|8/ppp3rk/8/4p2p/2Q2KP1/P4P2/1P2R3/6q1 w - -|e2e5 g7g4 f3g4 g1g4 f4e3 g4c4|2055|im
1kpEu|6rk/p5p1/1p2N2p/4QP2/5P1K/P1P3RP/5q2/8 w - -|f5f6 f2g3 h4g3 g7f6 g3f3 f6e5|2055|jm
0U0yt|r3kqr1/p4p1Q/2p1pBp1/1p1nP3/3R2p1/P7/1PP2P1P/1K2R3 b q -|d5f6 e5f6 a8d8 e1e6 f7e6 f6f7 f8f7 d4d8 e8d8 h7f7|2055|gjn
0DEHt|r3k2r/1p4pp/p3bb2/q2p1p2/4n3/1B1Q1P1P/PP1N2P1/R1B1R1K1 b kq -|e4c5 d3d5 e8g8 e1e6 c5b3 d5b3|2055|h
0uR1J|4k3/p2n4/1p2N2r/3pP3/1PrP1npq/PN6/4Q1P1/R4RK1 w - -|e6f4 h4h2 g1f2 h2f4 f2e1 f4g3|2056|sy
0sox9|6r1/1p5k/2p2p1p/2PqpPr1/1P6/7R/4Q1PP/3R3K b - -|g5g2 h3h6 h7h6 e2e3 g2g5 d1d5 c6d5 h2h4 h6h5 h4g5|2056|hmp
0mu3G|8/p2k4/5n2/5b2/1Q3N2/P6P/6PK/2q5 b - -|c1c7 b4b5 d7e7 b5f5|2056|g
0vFu5|8/4kp2/8/5P2/6K1/8/8/8 b - -|f7f6 g4h5 e7d6 h5h6 d6d5 h6g7 d5e5 g7g6 e5e4 g6f6|2057|wz
0iE0n|8/8/7p/8/1ppkBP2/2p5/2K4P/8 w - -|e4c6 b4b3 c2c1 d4d3 c6e8 b3b2 c1b1 c3c2 b1b2 d3d2|2057|nvyB
0b5R5|8/8/4k3/7P/6P1/pPp5/P4K2/8 w - -|h5h6 c3c2 h6h7 c2c1q h7h8q c1b2 h8b2 a3b2|2057|nyz
1T38C|r1bqr1k1/pp3p1p/1np3p1/8/2Pb4/1PNQ2P1/PB3PBP/R4RK1 w - -|f1e1 e8e1 a1e1 d4f2 g1f2 d8d3|2057|jy
0iIdx|6k1/1b2Q1b1/1q3pr1/3p1N2/5P2/pP5P/P5BK/3R4 w - -|e7b7 g6g2 h2g2 b6b7|2058|r
0EIeb|2kr2r1/2q1bppp/p2p4/2n2PP1/3B3P/1p4N1/PPP3Q1/2KR3R w - -|d4c5 b3a2 g2a8 c8d7 a8a6 d8a8|2058|nq
0tdLk|6k1/8/2R3p1/1p4K1/1PPr2P1/8/8/8 b - -|d4c4 c6c4 b5c4 g5f4 c4c3 f4e3|2058|vA
0SDYB|3q1rk1/pr1p1pp1/3p3B/3Nb2P/6Q1/8/PP3PP1/R5K1 b - -|b7b2 h6g7 f7f5 g4g6 e5g7 h5h6|2058|m
0Smlf|8/8/6pk/2P5/1R4P1/p7/r7/6K1 w - -|b4c4 a2b2 c4a4 a3a2 c5c6 b2b1|2059|nuA
1Q63U|2r2r2/pp2ppk1/3p2p1/q4PQn/4P3/2N5/bPP4P/2KR1BR1 b - -|c8c3 f5f6 h5f6 g5a5|2059|j
1ED2O|r1bqrk2/1p1n1ppB/p1pb4/3N2P1/P2P4/8/1PQ1N2P/2R2R1K b - -|c6d5 f1f7 f8f7 c2g6 f7f8 c1f1|2059|gmp
0TQxz|1r5k/4b1pp/8/p1p1N3/4B3/1r1P2PP/qB1R4/1RK5 b - -|g7g6 e5g6 h8g8 e4d5|2059|bj
18qZ4|r1b1kb1N/ppp3pp/5q1n/3p4/2BnP3/8/PPPP1PPP/RNBQK2R w KQq -|c4d5 c8g4 f2f3 d4f3 g2f3 g4f3 d1f3 f6f3|2060|gl
12FzA|r1b1k2r/3p1ppp/2p1p3/p7/2B5/2Q5/qP3P1P/2KR3R b kq -|a2a1 c1d2 a1a4 d1a1 a4a1 h1a1|2060|q
09E7i|5r2/3k2p1/1q1p1b1p/1N1P4/1BP2QP1/4r3/7P/2R2K2 w - -|f4d6 b6d6 b4d6 f6e7 f1g1 e7d6|2060|jy
1jGAr|r1bq1rk1/ppp1n1p1/5n1p/3P1p1P/1b2pN2/2N3P1/PP1PPPB1/R1BQK2R b KQ -|e7d5 c3d5 f6d5 d1b3 c7c6 f4d5 c6d5 b3b4|2061|kr
0GeiA|7Q/8/4K3/k7/8/8/1pr5/8 w - -|e6f5 c2c5 f5f4 b2b1q h8a8 a5b4 a8b8 c5b5|2061|nC
08mzT|7r/3P1p2/pp6/4k3/PP2P3/6Kp/7R/8 b - -|e5e4 h2e2 e4d3 e2e8|2061|A
1aYC5|r2qr3/7k/p2p3B/2p1p3/1p6/1P1P1P2/P6Q/R5K1 b - -|e8g8 h6g5 h7g6 g5d8|2061|j
1gXf6|r1bq1r1k/pp3ppB/5b2/4n1N1/7P/8/PP3PP1/R1BQK2R w KQ -|d1h5 c8g4 h7g6 g4h5|2062|l
0Wjip|8/5K2/8/6B1/p1Pk4/1p6/1P6/8 w - -|g5c1 d4c4 f7e6 c4d3 c1f4 a4a3 f4e5 a3a2|2062|nB
1X885|1k5r/1p1r3q/B3N3/3Pp3/Q3n3/4p2P/6P1/1R3R1K w - -|e6c5 h7h3 g2h3 h8h3 h1g2 h3g3 g2h2 d7h7|2062|cm
0Vkht|3r1rk1/5qpp/p1p1p3/1pN1P3/8/3QP3/PP3PPP/3R1RK1 w - -|d3e4 f7f2 f1f2 d8d1 f2f1 d1f1|2062|cmoy
1hxUC|r1b1k2r/ppp2ppp/2n5/q2B4/8/2PQPN2/P4PP1/R3K2R b KQkq -|c8f5 d3f5 a5c3 e1e2 c3b2 f3d2|2062|v
0vG5F|rnbq1rk1/pp2ppbp/6p1/2p1P1N1/2B2Bn1/8/PPP2PPP/RN1Q1RK1 b - -|g4e5 d1d8 f8d8 f4e5 g7e5 g5f7|2063|r
0z9Wy|6k1/p4pp1/7p/5q2/7n/1PP3PK/P3QP1P/5B2 w - -|h3h4 g7g5 h4h5 g5g4 h5h6 f5g6|2063|cj
08tFs|8/8/1p6/p7/P7/1KPk4/8/8 b - -|d3e4 b3c4 e4e3 c4b5 e3d3 b5b6|2063|z
0usnV|1r1r2k1/5ppp/pQ2p3/2P1P3/qnR5/7P/PB3PP1/R5K1 w - -|c4b4 a4b4 b6b4 b8b4|2064|t
1YpBM|8/p7/5k2/1K3p2/3N1r1p/8/8/3R4 b - -|f6g5 d4e6 g5g4 d1g1 g4f3 g1f1 f3e2 f1f4|2064|gio
150da|6k1/3qpp1p/p2p2p1/1prPP3/3Q4/5P1P/6PK/4R3 b - -|d7b7 e5d6 c5d5 d4d5 b7d5 d6e7|2064|mn
0rRVb|8/8/1p2p1p1/p3P3/P1PPk3/8/5KP1/8 w - -|c4c5 b6c5 d4c5 e4e5 c5c6 e5d6|2064|z
0UOXE|r1b1k1nr/p1qppp1p/6p1/1N2b3/3B4/8/PPP2PPP/R2QKB1R b KQkq -|c7a5 b2b4 a5b4 c2c3 b4a5 d4e5|2064|v
1BaTI|r4r1k/p2q3p/1pnb1pp1/3Q1n2/5P2/N1P5/PPB1R1PP/R1B3K1 w - -|c2f5 d6c5 d5c5 d7d1 g1f2 b6c5|2065|gmqr
18R2O|7k/2q4p/4QPb1/2p5/1pP2R2/1P2P2P/r5PK/8 b - -|a2b2 f6f7 g6f7 e6f6 h8g8 f6b2|2065|gnq
1QRiD|r1b1k1nr/ppp2p1p/2np1q1b/8/2BPPB2/2P1Q3/PP4PP/RN3RK1 b kq -|c6a5 c4f7 f6f7 f4h6 g8h6 f1f7|2067|jox
18Tf9|8/6k1/2pn4/1p1p2p1/1P1P2Pp/2P2K1P/2B5/8 w - -|c2f5 d6f5 g4f5 g7f7 f3g4 f7f6 g4h5 f6f5|2067|w
0CsDL|8/7p/2k5/5p1p/2P2K2/6P1/7P/8 b - -|c6c5 f4f5 h5h4 g3g4|2067|vz
0DWmt|5b2/3Q1pk1/4p1p1/2p1P2p/2P1NP2/6KP/6P1/5q2 b - -|f1c4 e4g5 h5h4 g3g4 c4e2 g4h4 e2h5 h4g3 h5g5 f4g5|2067|v
1WY6a|8/1p4kp/p2P4/2N2p2/1P5K/P2R2P1/r4r1P/8 b - -|g7h6 h2h3 a2d2 d6d7 d2d3 c5d3|2067|nu
1H5lE|8/5p1k/p6p/1p4pN/5PPn/bP1R2KP/P3R3/2r5 w - -|d3d7 c1g1 g3f2 a3c5 e2e3 g1g2 f2f1 c5e3|2067|h
0znil|B1b1kb1r/p1pp1ppp/1p6/1Pq1P1N1/8/P7/5RPP/RNBQ2K1 w k -|d1d5 c5c1 f2f1 f8c5 d5c5 c1c5|2068|fg
0SzFb|2r1Q1k1/p4ppp/1pp5/2b3Bn/2P5/5P1q/PPP2P1P/3RR1K1 b - -|c8e8 e1e8 c5f8 e8f8 g8f8 d1d8|2068|cpy
1V9iC|5Bn1/5p1k/2p3p1/4P1Kp/2pp2P1/5P2/1P5P/8 w - -|g4h5 c4c3 b2c3 d4d3 g5f4 d3d2|2068|n
0bAIr|5rk1/p3rbp1/6q1/3p4/6R1/5Q1P/PP4P1/5R1K b - -|g6c2 f3f6 c2h7 f6e7|2068|h
1fZTx|8/4P3/5K2/3k4/1R5p/5P2/1p2r3/8 b - -|h4h3 b4b2 e2b2 e7e8q|2068|noA
0raei|2b5/1k1r3p/p2P1Q2/1p3P2/8/PP5P/1P3qr1/1K1RR3 b - -|d7d6 e1e7 b7a8 d1d6|2069|r
1dfyr|3r2k1/1R3ppp/p7/3P4/4rn2/5q2/PP1Q1P1P/3R1BK1 w - -|b7b3 f4e2 f1e2 e4g4 g1f1 f3h1|2069|cmq
0YPq6|3r3r/1Qpk1pp1/8/7p/6qb/4P3/PPP2P2/R1B2RK1 w - -|g1h1 g4h3 h1g1 h8h6|2069|gv
1Gubw|2kq4/Qppr1p2/p3pn1r/8/1P6/6Pp/P6B/3R1RK1 b - -|c7c6 a7a8 c8c7 g3g4 c7b6 a8d8 d7d8 d1d8|2070|jot
0ckIG|8/3N4/2p5/p2pPk2/3n3p/P3K3/7P/8 b - -|f5e6 d7c5 e6e5 c5d3 e5f5 e3d4|2070|oB
1Zetn|5k2/R7/3P4/4K2p/7r/8/8/8 b - -|h4h1 a7a8 f8f7 d6d7|2070|nA
1d4q5|1r4k1/6b1/p1p2r1p/3pp3/4Ppq1/3P4/PPPNN1P1/R1Q1R2K w - -|e2g1 f6g6 e1e2 g4h5 g1h3 h5e2|2070|ou
0JQJQ|r4rk1/5p2/p2p2pp/1ppPbNq1/4Pn1P/2P1RQ2/PPB3P1/R5K1 b - -|g5h5 g2g4 g6f5 g4h5|2071|l
1AZL5|8/pp6/2p1p3/4Pkq1/3Pp1p1/P7/KPP2P2/7Q b - -|g5d2 h1h5 f5f4 h5h6 f4f3 h6d2|2071|iC
180jR|8/5k1p/p3pp2/6p1/2pP4/PqQ1P1P1/3K1P1P/8 b - -|a6a5 c3b3 c4b3 a3a4 b3b2 d2c2 b2b1r c2b1|2071|uC
01RDK|8/p1B2p2/8/PP6/5P2/3ppk2/8/4K3 w - -|c7e5 d3d2 e1d1 e3e2 d1d2 f3f2 e5d4 f2f1 d2d3 e2e1q|2071|nyB
0y4wp|8/8/4k3/1r6/4p2P/3p2P1/5P2/3R1K2 w - -|f2f3 b5f5 f1g2 f5f3|2071|hA
15nb5|Rk1r3r/1Ppq4/2n5/1B1b3p/3b2pP/6P1/1Q3R2/6K1 b - -|b8b7 b5a6 b7a8 b2b7|2072|bjm
19PHc|r1br2k1/pp3pbp/3B1np1/q3n3/2B1P3/2N5/PP2QPPP/R2R2K1 w - -|d6e5 d8d1 a1d1 a5e5 d1d8 g7f8|2073|rv
1RTFq|2r3k1/6p1/3p4/p1pPpP2/Pp2P1Q1/3Pq3/1P4K1/3R4 b - -|e3h6 f5f6 c8f8 g4e6 g8h7 d1h1 h6h1 g2h1|2073|hq
1W8v4|1r1rb1k1/2p2ppp/2p1p3/p1N1P3/PqQP4/1Pn3P1/5PBP/R2R2K1 w - -|c4d3 d8d4 d3d4 c3e2 g1f1 e2d4|2073|gmp
0gO44|4brk1/1p4pp/p3pr2/2qpR3/3N3P/2P2P2/PP1Q2PK/R7 w - -|d4e6 c5d6 d2d5 d6d5 e5d5 f6e6|2074|hk
1hs2B|2rqk2r/p2b1pp1/1b3n1p/3pp3/1P4P1/3P3P/P1Q1PPB1/RNB1K1NR w KQk -|c2d1 b6d4 c1e3 d4a1|2074|l
0i1LX|3N4/5pR1/4pk2/2pp4/8/P4r2/1r6/3K2R1 b - -|f3a3 g7f7 f6e5 g1e1 e5d4 f7f4 d4d3 f4f3 d3c4 f3a3|2074|i
0JDsJ|2r4k/1b4b1/1p1q2p1/p2pp3/3N1P2/1P2Q2P/1PP2RPK/6R1 w - -|f4e5 d6e5 e3e5 g7e5 h2h1 e5d4|2074|g
1iOTm|4rrk1/pp3q1p/2p4n/3p2pP/6n1/3Q4/PPB1RPP1/4RNK1 b - -|g4f2 d3h7 f7h7 c2h7 g8h7 e2e8|2074|g
1DJa8|r4r2/p3bp1k/1n2b3/4qp1Q/3R4/1P1BP1PP/5P1K/8 b - -|h7g7 d4g4 f5g4 h5h7 g7f6 h7h6|2074|cm
1hIvj|3r1k2/3r1p1R/p7/1p1b4/3R4/P2Bp3/1P4PP/6K1 b - -|d5c4 h7h8 f8e7 h8d8 d7d8 d4d8 e7d8 d3c4|2075|t
0ceQm|k2r3r/pR1b4/2nNp3/q3Pp1p/3p1P1Q/P1p5/2P3PP/R1B3K1 b - -|a5d5 b7b5 d5b5 d6b5|2075|l
1cFo6|1r5k/6R1/7p/8/1P2Pp2/5P2/r4K1P/6R1 w - -|f2f1 b8c8 g7g8 c8g8 g1g8 h8g8|2075|uA
17t9O|4R3/B2k4/2p1p3/Qp2Ppq1/4p3/1P2P1p1/P1r5/3K4 w - -|e8c8 d7c8 d1c2 g3g2|2075|n
0XzQm|8/p3kp2/4p3/3pPP1p/1p1P4/1P3KP1/P7/8 b - -|f7f6 f3f4 e6f5 f4f5 f6e5 f5e5|2076|z
08Cpw|8/5K2/6pk/5p2/5P2/6P1/8/8 b - -|h6h5 f7g7 g6g5 g7f6 g5f4 g3f4 h5g4 f6e5|2077|wz
0S1rE|8/8/1pk5/p4p1p/1PP2P1P/2K5/8/8 b - -|a5a4 c3b2 b6b5 c4b5 c6b5 b2a3 b5b6 a3a4|2077|wz
1Hhc4|R7/p2qk2p/1pp2rb1/8/2Q3B1/1P5P/P7/6K1 b - -|d7c7 c4e2 e7f7 e2e8 f7g7 e8h8 g7h6 h8f6|2077|ioy
0LckA|r3b1nk/1p2q3/p5Bp/4N3/3r1P2/6QR/PP4RP/6K1 w - -|g6f7 d4d1 g1f2 e7c5 g3e3 d1d2|2077|h
1M6gJ|2n3kr/1pr1pR2/3p2p1/p2P2N1/P1P4Q/1q6/6PP/5RK1 b - -|h8h4 f7f8 g8g7 g5e6 g7h7 f1f7 h7h6 f8h8|2077|cgy
0RRfS|2kr3r/pbp1nppp/1p1p2q1/2b1P3/2B2Q2/2N3B1/PPPR1P1P/2KR4 b - -|d6e5 f4e5 c5d6 d2d6 c7d6 e5e7|2078|k
156iA|6k1/pp3p1p/3b1qp1/1P6/8/7Q/4rPPP/R4RK1 w - -|a1a7 f6f2 f1f2 e2e1 f2f1 d6c5 h3e3 c5e3 g1h1 e1f1|2078|cdgm
1Zxou|5k2/Q4p2/2R1p1p1/3p4/5PP1/P5K1/Pr2q3/8 w - -|a7c5 f8g7 c5d4 g7h7 d4b2 e2b2|2078|v
0tuP1|6bk/ppr3p1/3bRN1p/2p5/6Pq/PP6/1B3P2/Q3R1K1 w - -|f6g8 h4g4 g1f1 g4h3 f1e2 h3e6|2079|s
0fK5w|8/4qp1k/p2p2b1/1p2r3/4PQ1r/1P2R1RP/P4PBK/8 w - -|f4f3 g6h5 f3f5 e5f5|2079|l
0eEdq|2r5/4q1p1/p2ppr1k/Pp2p1NP/1Pn1P1Q1/2P5/8/2K3RR b - -|c4e3 g5f7 e7f7 g4g6 f6g6 h5g6|2079|cjmqy
0JYHq|6k1/pp2rnp1/2p5/3p3B/3P2Q1/1P6/PKPq4/5R2 b - -|f7h6 f1f8 g8f8 g4c8 e7e8 c8e8|2079|cmp
1CLm6|2rr4/pp2kppQ/5qn1/2p1p1B1/2PpP3/PP1P4/2K2PR1/8 b - -|d8h8 h7g7 f6g5 g2g5|2079|h
1AmCC|r4rk1/pp3p2/2n2p1Q/1q3P2/8/8/PP3PPP/3RR1K1 b - -|b5f5 e1e3 c6e5 e3h3|2079|uv
062GG|5rk1/p4rpp/2pp4/3p4/8/1P1R1PqP/P1P2QP1/4R1K1 b - -|f7f3 f2g3 f3g3 d3g3|2080|t
1jPRV|r1b1k2r/ppp1nppp/1bn2q2/4p3/2B1P3/BQP2N2/P4PPP/R2R1NK1 b kq -|c6a5 c4f7 f6f7 d1d8 e8d8 b3f7|2080|mox
0ucAN|8/8/4p2p/1p1k2p1/1P1P2P1/3K2P1/8/8 b - -|d5d6 d3e4 d6e7 e4e5 e7d7 d4d5 e6d5 e5d5|2081|wz
1cDGQ|3r1rk1/1pp3pp/1q6/1PnN1p2/p2b4/Pb3B2/1B1Q1PPP/R4RK1 b - -|b3d5 d2d4 c5e6 f3d5 b6d4 d5e6 g8h8 b2d4|2082|fhry
0cmjx|5r2/P7/3k4/K7/8/8/5p2/5R2 w - -|f1f2 f8f2 a5a6 d6c7|2082|fvA
12ORi|8/4k3/4P3/3K2p1/4N1P1/p7/P7/2b5 w - -|e4f6 e7f6 d5d6 c1d2 e6e7 d2b4|2082|fu
1frja|7R/8/p7/1r6/1k1K4/1P1R4/8/4r3 w - -|h8h4 e1e5 h4e4 b5d5 d4e3 e5e4|2082|uA
0bUyy|5q2/1p5k/p5pp/2n5/3Q4/2B1P1P1/PP3r1P/3R2K1 w - -|c3b4 f8f3 d4d5 f2f1 d1f1 f3d5|2082|o
04jp6|3r2k1/3q1ppp/1P6/8/2Qbp3/6PP/6K1/3R4 b - -|d7d5 c4d5 d8d5 b6b7 d5b5 d1d4|2082|n
13I6o|6k1/pp4pp/2p5/4P2r/3r4/7P/PPP2R1K/4R3 b - -|h5h4 e5e6 d4e4 e6e7 e4e7 e1e7|2083|ntA
1C5kv|2kr2r1/ppp2p1p/3p1P2/3Nn1b1/2P1Q1Pq/7P/PPP1R1K1/5R2 b - -|h7h5 d5e7 c8b8 e7f5 g5f6 f5h4|2083|gl
0WUpz|4r1k1/p4ppp/1p2q3/8/1P1RnQ2/P3B1P1/2r2P1P/5RK1 w - -|f1d1 e4c3 d4d2 c3e2 d2e2 c2e2|2084|gt
0xqny|8/7p/p5pP/1k2p1P1/1P2P3/1K6/8/8 w - -|b3a3 a6a5 b4a5 b5a5 a3b3 a5b5|2084|vwz
0rleW|3r2k1/1pp2ppp/p7/4n3/1P6/2P1P1P1/PB1r1PKP/1R3R2 w - -|a2a4 e5c4 b2c1 c4e3 g2g1 e3f1|2084|h
1J6fo|8/8/1p6/p1P1k3/1P2p1p1/4K1P1/8/8 b - -|b6c5 b4a5 e5d5 a5a6 d5c6 e3e4 c6b6 e4d5 b6a6 d5c5|2084|z
0F4NS|r1b1r1k1/pp3p1p/4pQpB/4n3/3qP3/1P4KP/P5P1/R4R2 b - -|d4c3 f1f3 e5f3 f6c3|2084|v
1PeG9|r1bq1k1r/pp3p2/2pp1N1p/2b5/3pP3/3P1Q2/PPP2PPP/R3KB1R w KQ -|f6h5 c5b4 e1d1 d8g5 f3e2 c8g4 f2f3 g4h5|2085|hs
1h24f|rnbqk2r/p2pbp1p/5p1B/2p5/2B5/8/Pp2QPPP/3RK1NR b Kkq -|b8c6 c4f7 e8f7 e2h5 f7e6 h5d5|2085|cmpx
0nuN1|2rr1k2/pppRbppp/8/4NPn1/4N3/6P1/PPP4P/2KR4 w - -|d7e7 d8d1 c1d1 f8e7 e4g5 f7f6 g5e4 f6e5|2085|gr
1URKN|7Q/5K2/p7/P2k4/8/8/5q2/8 w - -|f7e7 f2a7 e7f6 a7d4 f6f5 d4h8|2085|iC
0NsGS|8/5bpp/2P5/p7/B2K1P2/7P/5kP1/8 w - -|a4b3 f7b3 f4f5 b3a4 c6c7 a4d7|2085|fB
1AtYq|r2q1r1k/pp1n4/2p1ppQ1/6b1/3P2R1/8/PPP3PP/5RK1 b - -|f8g8 g4h4 g5h4 g6h6|2085|bmy
1DjQh|8/4k3/8/2n1PK2/3N4/2p5/8/8 w - -|f5f4 c5e6 d4e6 c3c2 e6d4 c2c1q|2086|mnB
0mzVK|2r5/4Pk2/5Pp1/1r4P1/8/P7/2p2R2/2B3K1 w - -|f2h2 b5b1 h2h7 f7e6 g1f2 b1c1 e7e8q c8e8|2086|hv
0KSKE|6k1/p1q2p1p/1pP1r1pB/2b5/2Q5/5P1P/P4P2/2R3K1 w - -|c4c3 c7g3 g1h1 g3h3|2087|h
0H8LG|2k1r3/ppp2ppp/b7/3p4/P2P1b2/1BN1rP2/1PPK2PP/R2R4 w - -|c3d5 e3d3|2089|aj
12Qiu|4r2k/Q6p/8/3Bn3/4P3/2P2PqP/1P6/5R1K w - -|a7f2 g3h3 h1g1 e8e7|2089|v
0mcmO|r2q1rk1/p4pp1/1p2p2p/4P3/3n4/5P2/P1BQ1P1P/R3K1R1 w Q -|d2h6 d4c2 e1e2 c2d4 e2f1 d4f5|2090|fg
07LLu|4r3/6k1/6p1/3p1p2/1p4n1/1P1BbK2/2P1R1P1/5R2 w - -|f1a1 g4h2 f3g3 f5f4 g3h4 e8h8 h4g5 h8h5|2090|cy
05Ba5|r1bk1bnr/pp1pqpp1/2n4p/1NpQ4/2B1PB2/5N2/PP3PPP/R3K2R b KQ -|g8f6 f4c7 d8e8 b5d6 e7d6 d5f7|2091|cmox
1mRBL|6k1/1b4p1/3pr2p/p1p2r1q/P7/2PQR1P1/2B2P1P/3R2K1 w - -|e3e6 h5h2 g1h2 f5h5 h2g1 h5h1|2091|cmp
062e9|8/4R1pp/5pk1/1ppb4/5PPP/8/2r2B2/6K1 b - -|c5c4 f4f5 g6h6 f2e3 g7g5 f5g6 h6g6 h4h5|2091|cjp
067GA|3rR3/5kp1/6p1/2p5/p2Bp3/P4q2/3Q1P2/5K1R b - -|f7e8 h1h8 e8f7 d2a2 f7e7 d4c5|2091|y
1JBX2|8/6p1/4k2p/1p1p2PP/p1rR1K2/P1P5/1P6/8 w - -|d4c4 b5c4 f4g4 e6e5 g5h6 g7h6|2092|w
1Hiy5|2k3nr/ppp5/4p3/2b5/3rP3/2N3P1/PP1B2P1/R2R2K1 w - -|g1f1 d4d2 d1d2 h8h1 f1e2 h1a1|2092|im
0Ljr5|4r1k1/3q1p1p/5Rp1/1pp1B3/8/2P2PQ1/1Pb3PP/1N1rR2K w - -|b1a3 d1e1 g3e1 e8e5|2092|y
0LjER|8/7p/2k2pp1/4p3/4K1P1/2P2P2/7P/8 b - -|c6c5 g4g5 f6g5 e4e5 g5g4 f3g4|2093|oz
0iVRN|8/4k2p/4ppp1/4P3/3K1PPP/8/8/8 b - -|f6f5 g4f5 e6f5 d4d5 h7h6 e5e6|2093|z
1efV6|r5rk/ppq2p1p/4ppbQ/3p3P/Pb1n2N1/2NB4/1PP2PP1/R4RK1 b - -|g6d3 h6f6 g8g7 h5h6|2093|gh
0gYKl|5rk1/R2N1ppp/2p4r/2Pp2n1/3Pp2q/4P3/4QPPP/R5K1 w - -|h2h3 g5h3 g1f1 h3f4 f1e1 f4e2|2094|y
12gVk|2b5/pB6/1p6/2p1k3/2P3p1/1P2R1K1/r2rP3/5R2 b - -|e5d4 f1f4 d4e3 f4e4|2095|bm
17SRY|2k1r3/5p2/1p4p1/p1p3P1/2Pb1P1P/1P1p4/P2B2K1/7R w - -|h1e1 e8e1 d2e1 d4e3 g2f3 d3d2 e1d2 e3d2|2095|n
0D4G6|8/pp3p2/2p1k3/4N1p1/2PP4/P4K1P/1Pn5/8 w - -|f3e4 f7f5 e4d3 c2d4|2096|B
1esoW|3r1k2/5P2/4K3/8/8/3p4/8/2R5 b - -|d3d2 c1g1 d8d6 e6d6|2096|uA
13XMR|3r3r/p5pp/4Qnk1/2bPRp2/6p1/qB6/P1P2P1P/R5K1 b - -|h8e8 e6f5 g6f7 d5d6 f7f8 e5c5|2096|j
1gAXt|3R1bk1/5pp1/5q1p/2p5/rr6/3Q2NP/5PP1/4R1K1 b - -|b4d4 d8f8 g8f8 d3h7 g7g6 h7h6 f6g7 e1e8 f8e8 h6g7 d4d1 g1h2|2097|mos
1LvSg|8/2k5/4p3/pPKp1p2/P4Pp1/6P1/7P/8 b - -|c7b7 b5b6 d5d4 c5d4 b7b6 d4e5 b6c5 e5e6|2098|wz
0Hmww|7r/pkbQ2pr/2p3p1/4p1q1/N3P1n1/4B3/PP3PB1/R3R1K1 b - -|g4e3 a4c5 b7b6 d7c7 b6c7 c5e6 c7b6 e6g5|2098|gmp
1DD6W|4R1k1/1B3p1p/6p1/2q2n2/2b2N2/6P1/r4P1P/2Q3K1 b - -|g8g7 f4h5 g6h5 c1g5|2099|bmq
104Fg|5Qk1/1pr3p1/4r1Np/pP2p3/Pq6/4P2P/6P1/5RK1 b - -|g8h7 f8b4 a5b4 g6f8 h7g8 f8e6|2099|g
0gbeh|6r1/2Q1bk2/2p5/2p1p2P/2P1Nq2/3P1P2/5K2/7R w - -|h5h6 g8a8 h1d1 a8a2 e4d2 a2d2 d1d2 f4d2|2099|u
1VQlE|8/1R6/3k1p1p/3p3B/p2P1R1P/PnP5/1P3PK1/3r2r1 w - -|g2f3 d1d3 f3e2 b3c1|2099|b
1Ziml|3rk3/4q1p1/8/p3N3/5Q2/6K1/1P6/8 b - -|d8b8 f4a4 e8f8 e5g6 f8f7 g6e7|2100|gy
0ThkS|r4rk1/5p1p/3p2pQ/q1pP1P2/1pn1P3/7P/PP4P1/1R3R1K b - -|g8h8 f5g6 f7g6 f1f8 a8f8 h6f8|2100|cjy
0wRLC|r1b4k/4p1bp/p5p1/1p1Q4/3Pn3/4q2P/PP4PK/5R2 b - -|g7d4 d5d8 h8g7 d8f8|2100|b
1mV9u|3r1r1k/1R3B1p/p2bQ1p1/1p6/8/5P2/P3KP2/4R2q b - -|h1h4 e1h1 h4c4 e6c4 b5c4 f7g6|2100|h
1UCSm|r5k1/p1p3p1/1p1p1p1p/3P3q/2bQ4/2B2P2/PPP3P1/2K1R3 b - -|c4d5 g2g4 h5f7 e1e7 f7e7 d4d5 g8h7 d5a8 e7e3 c1d1|2100|gmov
0L5Lt|8/8/2p5/1p6/8/4k1K1/PPP5/8 w - -|b2b3 b5b4 g3g4 e3d2 g4f5 d2c2|2100|uz
0uhN4|8/1N3k2/8/P3b2p/8/5Pp1/6K1/8 b - -|e5b8 b7d8 f7e8 d8c6 b8f4 a5a6 e8d7 a6a7 d7c6 a7a8q|2100|n
1h1tA|8/8/p1p5/P1K1n1N1/8/1PP2pk1/8/8 w - -|c5d6 e5f7 g5f7 f3f2|2101|mnB
1eK5d|2b3k1/p1p4p/1p3p2/3Q4/6q1/3P4/PPP1r1PP/5RK1 b - -|c8e6 d5d8 g8f7 f1f6 f7g7 d8f8|2101|c
0Vv3b|r1b1r1k1/ppp2pp1/3b1q1p/4N3/8/2PB4/PP3PPP/R1BQR1K1 b - -|d6e5 f2f4 c8g4 d1g4 e5d4 g1f1|2101|v
1HaiE|r3r1k1/pp3qpp/2pp4/2b2b2/2P2P2/1P1Q2P1/PB3PBP/1R2R1K1 w - -|g2e4 e8e4 e1e4 d6d5 c4d5 c6d5|2101|m
1VlxC|4r1k1/4P2p/p5p1/8/3R4/BKP5/P4r1P/8 b - -|f2h2 d4f4 g8g7 f4f8 e8e7 a3e7|2101|u
14XYc|8/8/8/8/6k1/4p2r/R5KP/8 b - -|h3f3 h2h3 f3h3 a2a4 g4f5 g2h3 e3e2 a4a1|2101|ovA
1MmOp|r3r2k/5R1p/2N3p1/3PP3/5P2/b2R3P/4n1PK/8 b - -|e8f8 d3a3 a8a3 f7f8|2102|ko
1ip5A|8/1p1r3k/p5pb/8/P6n/1BP1pp1P/1PQ1R3/7K w - -|b3e6 f3e2 c2e2 d7d2 e2g4 e3e2 g4h4 d2d1 h1g2 e2e1q h4e1 d1e1|2102|npy
1SwUd|8/8/8/7p/p3p3/1k6/2NK1P2/8 w - -|c2d4 b3b2 d4b5 h5h4|2102|vB
1FXxK|8/1p4p1/3k4/pp3p2/2PP1Pp1/1P1K2P1/7P/8 b - -|a5a4 b3a4 b5a4 d3c3 a4a3 c3b3|2103|z
0McmN|r2q3r/5kp1/2pp1b1p/1p2p3/4PN2/3P1PRP/PpPQ1P2/1K4R1 b - -|a8a2 g3g7 f6g7 g1g7 f7g7 f4e6 g7g6 e6d8|2103|gmp
0QvIU|5rk1/1p2Qbp1/2q4p/3pR3/2p5/2P3P1/P4PBP/6K1 b - -|f8e8 e7e8 f7e8 g2d5 c6d5 e5d5|2103|gm
0X8n8|r1q2rk1/pp2bppp/2pBp3/3R4/2N5/6QP/PPP2PP1/5RK1 b - -|c6d5 d6e7 d5c4 e7f6|2103|h
14TtR|r4r1k/1b1p2pp/p2P4/2P5/7q/1Q3p2/1P3PPP/RN2R1K1 w - -|b3b7 h4g4 b7f3 f8f3|2103|h
1RYo4|rn1q2k1/pb1nb1pp/1p2pr2/3pNp1Q/3P1P2/1PNBP3/PB4PP/R4RK1 w - -|f1f3 d7e5 d4e5 f6h6 h5h6 g7h6|2104|l
0bN4l|r4rk1/4qpp1/2npb2p/p7/1p2n3/3BBN1P/1PP2PP1/3RQRK1 b - -|e4c5 e3c5 d6c5 e1e4 g7g6 e4c6|2104|q
1LDOa|2r3k1/1p3p1p/pq3PpQ/3pr3/3Pp3/2P4R/P4KPP/R7 b - -|e5f5 f2g1 b6f6 h6h7 g8f8 h7h8 f8e7 h8c8|2104|iv
13cBm|8/1k6/1p2prp1/3pRn2/PP1r2B1/7p/3Q3P/6K1 w - -|d2c3 d4g4 g1h1 f5e3|2104|fv
1TDYP|4r2k/p1p3p1/2pp4/8/2P2Pb1/2P2N2/P1Q1qPPP/2K4R w - -|h1e1 e2e1 f3e1 e8e1 c1b2 e1e2|2104|hy
0ABEd|7r/p4p2/1p1r1b1k/5R1p/1P3P2/4BK2/P4P2/6R1 b - -|h5h4 f5f6 d6f6 e3d4 f6d6 d4h8|2104|m
1alwt|4r3/6k1/1R1pq1p1/1p1Q1p1p/1P3P2/P6P/6P1/6K1 w - -|b6d6 e6e3 g1h1 e3c1 d5d1 e8e1 d1e1 c1e1|2105|gqt
1U6ai|3R2k1/p3ppn1/2p1p1p1/2r3Q1/1q3P1p/1P5P/2P3P1/7K b - -|g8h7 g5h6 h7h6 d8h8|2105|bmp
0Ourf|r3r1k1/p5pp/2p1p3/4P3/P1qp1P2/2P1n1P1/1BPQ3P/R3R2K w - -|c3d4 e3c2 e1c1 c4d5|2105|g
1OrLm|r1b1r1k1/p1b2pp1/2p2q1p/4Nn2/3Pp3/4B3/PPP1BPPP/R2Q1RK1 w - -|e3f4 f5d4 d1d4 f6f4|2105|j
0jmX3|1N3Q2/2k2p1r/1p2p2p/4q2b/1B6/5P2/3N3P/5K2 b - -|e5h2 f8e7 c7b8 b4d6 h2d6 e7d6|2105|gm
0ARwj|r7/p3pp1N/1pn3k1/2p2b1R/4r3/1P3KP1/P1P1B3/R7 b - -|e4e2 h5g5 g6h7 a1h1 e2h2 h1h2 f5h3 h2h3|2106|cmy
0xBOL|r4rk1/pp3ppp/8/3B2q1/3P3n/2NQ1P1n/PP3P1P/R4R1K w - -|f3f4 g5g1 f1g1 h3f2|2106|bmoy
19Dby|r2qnrk1/4b1pR/3p2P1/3Pp3/p2n4/1p2BP2/PPPQ4/1KNR1B2 w - -|d2h2 b3c2 b1a1 d4b3 c1b3 c2d1q b3c1 e7h4|2106|gnv
0DTo8|3r2k1/1B3ppp/pPP1p3/P3P3/5P2/6Q1/3rp1PP/2q1R2K w - -|e1c1 d2d1 g3e1 d1c1 h1g1 c1e1|2106|hy
0CNfH|2r1r1k1/1p4p1/5p2/pP1Nn3/P2Q3P/2PBR3/3K2q1/3R4 w - -|e3e2 e5f3 d2c1 e8e2|2107|gjo
15cVZ|5b1r/5Qpp/4pn2/5k2/8/5K2/PPP2PPP/RNq2B1R w - -|f7c7 c1d1 f1e2 d1d5 f3g3 f8d6 g3h3 d6c7|2107|gy
1VodF|5k2/5p2/1p3P2/1P1q1R1p/4r3/P1B5/1PQ3r1/5RK1 w - -|g1g2 e4e2 g2g3 d5g2 g3h4 g2g4|2107|cjy
0nCKD|r5k1/pp3rp1/4pn1p/3p4/7q/P6N/1PP3Q1/1K3RR1 b - -|a8f8 f1f4 h4h5 f4f6|2107|h
1KpYY|3b4/8/6p1/2p3Pp/P1P2p1P/5P2/1pK5/kN6 b - -|d8g5 h4g5 h5h4 a4a5 h4h3 a5a6 h3h2 a6a7 h2h1q a7a8q|2108|cfnu
022pe|8/8/1R6/5rkp/1p4p1/6P1/1r3P1P/5RK1 b - -|b4b3 h2h4 g4h3 f2f4|2108|A
0p7Og|8/8/8/p2K1p2/P5k1/1P6/8/8 w - -|d5d4 f5f4 b3b4 f4f3|2108|uz
1Ndw1|8/p7/1p1k2pp/1P2p3/P3K1PP/4P3/8/8 w - -|h4h5 g6h5 g4h5 d6e6 e4d3 e6f5|2109|vwz
1jV5K|4r3/pp3rpk/4p2p/n2pPP2/b2Pq3/P3B2Q/1P6/K5RR b - -|e4f5 h3h6 g7h6 h1h6|2109|bm
01HQ8|r4rk1/pp2qppp/2pp4/4p1B1/2BnP3/P2P1b2/1PP2P2/R1Q2RK1 b - -|e7f6 g5f6 d4e2 g1h2 e2c1 f1g1|2109|hq
1mWoH|r4rk1/3bnp1N/p1n1p1p1/4q3/6PQ/2p4R/PP3P1P/2R3K1 b - -|f7f5 h7f6 g8g7 h4h7 g7f6 g4g5 f6g5 h7h4|2109|cgmpy
06Wql|8/8/2p5/4kppK/pP2Pp2/P4P2/5P2/8 w - -|e4f5 e5f5 h5h6 g5g4 f3g4 f5g4 h6g6 f4f3 g6f6 g4h3 f6e5 h3g2|2110|wz
0muiQ|1r6/5pkp/6p1/3rp3/Pb6/3B1R2/P4PPP/1R1K4 w - -|a2a3 e5e4 f3h3 b4d6 b1b8 d6b8|2110|h
1KU1F|8/8/1k5p/1p2p1p1/1K2P1P1/P6P/8/8 w - -|b4b3 b6a5 b3c3 a5a4 c3b2 b5b4|2111|wz
0UWoJ|3r1rk1/ppp3pp/2q1p3/8/6Q1/P1n5/1B3PPP/2R2RK1 b - -|d8d3 c1c3 d3c3 g4d4|2111|m
1gCc2|8/5p1p/6k1/2PR2p1/3P1p2/3K3P/6r1/8 b - -|g2g1 c5c6 f4f3 d3e3|2111|A
1aQ0y|8/1p2rr2/3p4/2kP2p1/RRP1Pp2/5KPP/8/8 b - -|f4g3 f3e3 f7f3 e3f3|2111|vA
08p1T|Q1kr3r/1pp1bppp/3p1n2/3P4/4Pq2/3B4/PPPN2PP/R5K1 b - -|c8d7 d3b5 c7c6 b5c6 b7c6 a8c6|2112|ct
0ojI0|4k2r/1p2pp1p/p1q3p1/P2R4/5B2/3Q4/1b3PPP/6K1 b k -|e7e6 d5d8 e8e7 f4g5 f7f6 d8h8|2112|s
0g5z0|r2k1r2/p1R1bpQ1/1p2p3/3pP3/7P/8/Pq3PP1/2R3K1 b - -|e7c5 c7c5 b6c5 g7f8|2112|k
0q2Qo|6k1/3N2pp/2P5/3K4/1r6/p5P1/5P1P/8 b - -|b4b5 d5d6 b5a5 c6c7|2112|nv
0C79A|8/1R2k1p1/6Pp/3pK2P/3Pp3/5p2/5r2/8 b - -|e7e8 e5d6 f2c2 b7b8 c2c8 b8c8|2112|cyA
0slph|7r/1kq2pp1/1ppb3p/8/4QR1P/6P1/PPPr2BK/R7 w - -|f4f7 d2g2 h2g2 c7f7|2113|r
0Ae6l|3r4/8/2p3kp/8/P5r1/1P1B1RP1/8/6K1 b - -|g6g5 f3f5 g5g6 f5d5 g6f7 d5d8|2113|j
0o1ww|4R3/pR3pkp/6p1/3n4/2p1B3/6P1/q4P1P/6K1 b - -|a2e2 b7f7 g7f7 e4g6 h7g6 e8e2|2113|jmp
0QZEZ|8/1R4pk/p3pr2/1p1p1pq1/3P2Pr/2P2Q1P/PP3R2/5K2 b - -|f5g4 f3f6 g5f6 f2f6 g4h3 f1g1|2113|hv
1l1LA|4r1k1/p1pq1pp1/3p3p/2p5/2P1R3/1P3Q1P/P4PP1/6K1 b - -|d7c6 e4e7 e8e7 f3c6|2113|j
1CUYt|r1b2k1r/pp3p2/2Pb4/4N1q1/3Ppn1p/2P3n1/PP3PPN/R1BQRBK1 w - -|c6b7 f4h3 g2h3 g3e2 g1h1 g5g1|2113|cjmy
11S9j|1r3r2/b7/q1p2pp1/3p4/3P1Q2/P2k1P2/1Pb5/2K1R3 b - -|f8e8 f4d2 d3c4 d2c3 c4b5 c3b4|2113|cg
0Zmas|8/8/8/2k1p1P1/2p1Pr2/4R1K1/8/8 w - -|g5g6 f4f6 g6g7 f6g6|2114|A
1Zh22|2k5/2pn1q2/pp1p4/3b2n1/1P2P1Q1/P5PB/2P3KP/R7 w - -|e4d5 f7d5 g2f2 g5h3 g4h3 d5d4|2114|o
0fFBZ|8/p1Q4k/3p1Bb1/2p5/4r3/1P5r/P1P1q3/1K3R2 b - -|h7h6 c7g7 h6h5 f1f5 g6f5 g7g5|2115|cmy
0RZNU|3K2k1/1p2P2p/6r1/pB6/P5b1/1P6/2P5/8 b - -|g6d6 d8c7 d6e6 b5c4|2115|hv
1OA8E|r2q1rk1/pp4pp/3p1pb1/5N2/6Q1/2nBP1P1/2P2PP1/3R1RK1 b - -|f8e8 g4c4 g8h8 c4c3 d8c8 c3c8|2115|g
0UcJT|rn1q1rk1/pb3ppp/1p2pb2/8/3NP3/1PB3P1/P4PBP/R2Q1RK1 b - -|b8c6 e4e5 c6d4 g2b7 f6e5 b7a8|2115|j
1QylY|r4rk1/p4ppp/b3p3/2bpB3/q5N1/P3PQ1P/5PP1/R3R1K1 b - -|a4e4 g4f6 g7f6 f3f6 e4e5 f6e5|2115|my
11et6|8/pp2Q3/2p2p1p/3pk3/1P4p1/P4pPq/1P3P2/6K1 b - -|e5d4 e7e3 d4c4 b2b3 c4b5 e3c5 b5a6 c5a5|2116|cC
0X4Y7|7k/2B2Qb1/3P1np1/p6p/2B1p2P/P7/1P1q4/1K6 w - -|c7d8 f6d5 f7b7 d5b4|2116|uv
1bZeX|8/p3k1p1/1p6/3KP2p/P6P/8/6P1/8 b - -|g7g6 d5c6 e7e6 c6b7 b6b5 a4b5|2117|z
0CA66|3k2r1/pQ1b4/4Bn2/8/3n1q2/6Nr/PP3PP1/2R1R1K1 b - -|d7e6 c1c8 e6c8 b7e7|2118|bm
15Isk|7r/RQ2R2p/6pk/7r/1P1q4/5P1K/5P1P/8 w - -|h3g3 d4h4 g3g2 h4h3 g2g1 h5g5 g1h1 h3f1|2118|c
1eCxe|r6r/5p2/p2N1Rp1/2n1k1B1/1q2P1p1/1Pp4P/P1P3P1/1K1R4 b - -|c5e4 d6f7|2119|a
0ZQ1I|8/8/3k3p/3pp1pP/p2P2P1/PpK5/1P3P2/8 w - -|c3b4 e5d4 b4a4 d4d3 a4b3 d5d4|2119|vz
0fn4r|2r3k1/3q1ppp/3P4/2n1Q3/8/7P/1P3PP1/2R3K1 b - -|c5d3 c1c8 d7c8 d6d7|2119|n
0Afp4|1r6/8/7R/1rk1p3/4P2p/3K3P/8/5R2 w - -|h6h4 b5b3 d3e2 b3b2 e2f3 b8f8 f3g3 f8f1|2120|iA
1ZVwI|8/8/5p1k/1P2pP2/1KR5/8/8/2r5 b - -|c1b1 b4c5 h6g5 b5b6|2120|vA
10zNv|r7/5pp1/pN1k1n2/3B3P/2p5/2KnP3/Pq5P/2RQ3R w - -|c3c4 d3e5|2120|a
1VwRb|r4rk1/1bpp1p2/4n3/4p2R/ppBnP3/3P2N1/PPP2PP1/2K4R b - -|e6f4 h5g5 f4g6 g5g6|2120|bhy
0qtW5|8/8/5k1p/1p3pp1/pP3P2/P4PKP/8/8 b - -|f6e6 f4g5 h6g5 f3f4 g5g4 h3g4|2120|z
0gniq|8/6p1/7p/8/p1k4P/P1P3P1/3K4/8 w - -|d2c2 h6h5 c2d2 c4b3 d2d3 b3a3 d3c2 g7g6 c3c4 a3b4|2121|uwz
0rU77|3rk3/8/p4p2/qp2pN1p/2n5/P1P5/1PQn4/2K3R1 b - -|c4a3 g1g8 e8f7 f5h6 f7e6 c2f5|2121|y
0hH95|2k5/pp1n1p2/2p5/3p1Qpn/3P3r/2P1PP1N/PP1N2Pq/R4K2 w - -|f5g5 h4h3 g2h3 h5g3 g5g3 h2g3|2121|m
0AR06|r3k2r/pp3ppp/1B2p3/1b1pP3/1b6/1P3N2/P3nPPP/R2Q1K1R w kq -|f3d4 e2d4 f1g1 d4e2 d1e2 b5e2|2121|j
127PT|8/8/8/p3k3/P3ppp1/2P4P/1P3KP1/8 w - -|h3h4 e4e3 f2e2 e5e4 h4h5 f4f3 g2f3 g4f3|2121|z
03IMR|r2qkb1r/pp3ppp/4pn2/1N3b2/Q1nP4/5N2/PP3PPP/R1B1R1K1 b kq -|c4b6 b5d6 e8e7 d6f5|2121|bhj
0gwIQ|8/3q3k/7p/1p6/1Q1P4/K1P5/PP5R/2r5 w - -|b4f8 d7a7 a3b4 a7a4 b4c5 c1c3 b2c3 a4a3 c5b5 a3f8|2121|imoy
1Zj2C|2r3k1/4qppp/2pRp3/1pQ1P3/pP2PP2/P7/6PP/7K w - -|d6c6 e7c5 c6c5 c8c5 b4c5 g8f8|2122|tv
0PdD5|r4rk1/p1p2ppp/1p1p4/2nP1PPq/2P2R2/2P3Q1/P5BP/4R1K1 b - -|a8e8 e1e8 f8e8 g2f3 e8e3 f3h5 e3g3 h2g3|2122|l
19UwV|6rk/p5r1/4pp1p/3P3P/1P6/8/4QPP1/6K1 w - -|d5e6 g7g2 g1h1 g2g4 f2f3 g4h4 e2h2 h4h2|2122|C
0twQu|8/1p6/p1kP4/4Bp2/Pb1K1P2/1P6/8/8 b - -|b4d6 e5d6 c6d6 a4a5|2122|vB
0UVTT|8/8/8/5p1B/8/3Kp1k1/3p2P1/8 w - -|h5f3 g3f2 f3h5 f5f4|2122|vB
0EO68|2r1k2r/5pp1/p3p2p/6q1/PpnPP3/3Q4/1PB2P1P/1R3R1K b k -|c4d2 f2f4 g5f6 d3d2|2123|s
0TwED|R7/5p2/P1p3k1/6pp/2P5/1P3N1P/5nPK/r7 w - -|a6a7 a1h1 h2g3 f2e4|2123|b
0liMZ|8/7R/2kp4/1rp1p1Pp/p3Pp1P/P2P4/5K2/8 b - -|b5b3 g5g6 b3b8 h7h5|2123|A
1XZ1O|r1b1k2r/pp3ppp/2n2n2/1N1pp3/5q2/2PQ1N2/PP2P1PP/R3KB1R b KQkq -|c8f5 d3f5 f4f5 b5d6 e8f8 d6f5|2123|gmp
1dSdr|8/p6Q/3pk2p/3Rr3/8/8/P3q1PP/7K w - -|h7g8 e6d7 g8f7 d7c6 d5d6 c6d6|2123|v
0kEHZ|rn1q1rk1/pp3ppp/4b3/2bnN3/2B1P3/8/PPP2PPP/R1BQK2R w KQ -|c4d5 e6d5 d1d5 d8d5 e4d5 f8e8|2123|h
1KFsz|6k1/3Q1qp1/7p/3pB1b1/2pPp3/1pP1P1P1/1P5P/6K1 w - -|d7f7 g8f7 e5f4 g5e7|2123|v
1QoIi|4rrk1/pppbq1b1/5n1p/3pn1p1/8/2PBPN1P/PPQN1PP1/R1B2RK1 w - -|d3f5 d7f5 c2f5 f6e4 f5e5 g7e5|2124|l
1g3Up|r4rk1/p1p2p2/4bNp1/8/2PQ4/qP6/P4nPP/1K5R b - -|g8g7 f6e8 g7h6 d4h4|2124|bj
1GDHY|8/bp4k1/p3p2p/3p4/1r1P4/6P1/3Q1P1P/6K1 w - -|f2f4 a7d4 g1f1 b4b1 f1e2 b1b2 d2b2 d4b2|2124|h
1BrU7|8/8/1pRr4/1P2k1p1/6P1/6K1/8/8 w - -|c6d6 e5d6 g3f3 d6d5 f3e3 d5e5|2125|vw
08ODH|5rk1/5pn1/6p1/3P2Q1/3r4/R2p4/P1q2NPP/5RK1 w - -|f2g4 d4g4 g5g4 c2c5 g1h1 c5a3|2125|gm
09Npd|8/2k5/2P3p1/pP1Kp1P1/P2b1p2/5P2/8/8 b - -|d4a1 b5b6 c7b6 d5d6 e5e4 c6c7 a1e5 d6e5 b6c7 e5e4|2125|nB
0vJVa|8/Rp1rk3/6pp/4P2n/4R3/1PP1K3/1P4PP/3r4 w - -|g2g4 d1e1 e3f3 d7d3 f3f2 e1e4|2125|oy
0bzK2|2q5/7k/3P4/5r1p/1P2QB2/6PK/8/8 b - -|h7h8 e4d4 h8h7 d6d7|2125|n
0BAXi|5r1k/1Q6/p2pB1pp/3Pp3/3pP3/3P2PP/PP4RK/5qb1 w - -|h2h1 g1f2 h1h2 f2g3 g2g3 f8f2 g3g2 f2g2|2126|cjmqy
16FIj|8/6p1/3k2P1/4pP2/p1K4P/8/8/8 w - -|h4h5 d6e7 h5h6 g7h6 g6g7 e7f7|2126|z
0VL6e|1q2k2r/4pNb1/1rpp2Q1/3n4/p2P4/P3B2P/1Pp3P1/2K2R1R b k -|b6b2 f7e5 e8d8 e5c6 d8c7 c6b8|2126|gj
0aHXQ|r2q1rk1/3n1pp1/2pb3B/pp1p3n/3P4/2NB1P1P/PPPQ3P/R3K1R1 w Q -|h6g7 d8h4 d2f2 h4f2 e1f2 h5g7|2127|xy
18Y4J|7r/pQ2n1k1/4p3/3P4/5Ppq/8/P3N1Pr/3R1RK1 w - -|g2g3 h2g2 g1g2 h4h2|2127|bmp
0YSV2|8/8/8/2pN4/P1Pb2p1/6k1/4K3/8 w - -|e2f1 g3f3 a4a5 g4g3 d5f4 f3f4 f1g2 d4e5 a5a6 e5b8|2127|uv
0XOto|1kr5/1q3p2/3Qp1p1/1p2P3/3B1P2/PP6/KP6/8 b - -|b7c7 d4b6 c7d6 e5d6 b8b7 d6d7|2127|n
0E0A7|6k1/P6p/Q2pr1pb/5p2/7P/R1B5/2PK1P2/7q w - -|d2d3 h1e4|2128|a
1W56a|3r3k/Qp2R1pp/2p3r1/7q/5p2/P1P2P1P/1P5K/6R1 w - -|a7f2 g6g1 h2g1 h5g5 g1h1 g5e7|2128|gp
0KI1V|8/2p4p/K6P/2k5/P7/8/8/8 b - -|c5c6 a4a5 c6d7 a6b7|2128|uz
0AWYq|2k4r/1p2q1b1/p1pr3p/Q5p1/3P1p2/1PP2b2/P5PP/RNB2RK1 w - -|f1f3 e7e1 f3f1 g7d4 c3d4 e1a5|2128|g
1EcTD|2bq1rk1/p3bpp1/2Q1pn1p/8/1rBPN3/8/PP3PPP/R1BR2K1 w - -|b2b3 c8b7 e4f6 g7f6 c6b7 b4b7|2128|l
0BhD2|Q1kr3r/1pp1bp2/3p2p1/3Pq3/2B1Pnp1/2N2P2/PPP4P/1R3K2 b - -|c8d7 c4b5 c7c6 b5c6 b7c6 a8c6|2129|ct
16UIF|2r2rk1/pp3ppp/3p4/2p1P1q1/P3P1nn/1PP3P1/1B3PBP/2R1QRK1 w - -|g3h4 g5f4 f2f3 f4h2|2129|by
1QBO5|8/8/3p4/8/2Pp4/PP3pkP/3KRNr1/8 w - -|f2e4 g3f4 e4f2 f3e2|2129|nv
1clVd|r7/3N2kp/4p1p1/3p4/2pP1P1R/4P3/r1p1K2P/R7 w - -|a1a2 c2c1n e2d1 c1a2|2130|gn
0udNS|3r2k1/5ppp/Q4n2/8/1Pr5/PR5P/1B1KBqP1/7R w - -|b3d3 f6e4 d2d1 d8d3 e2d3 f2d2|2130|coy
0vYmW|r4k2/1pp1bp1p/p7/3pP3/3P1npq/P3Q1n1/1PB2P2/R3RK2 w - -|f2g3 h4h3 f1g1 h3g2|2130|b
1lxvG|5rk1/R3RNp1/7p/5K2/3n3P/5P2/8/4r3 w - -|f5g6 e1g1 f7g5 f8f6 g6h5 g7g6 h5h6 d4f5|2130|c
1f713|r2q1r2/2p2pk1/p2p2pR/1p6/4PPP1/2P1B3/P1P1K1P1/7R b - -|d8e7 e3d4 f7f6 h6h7 g7g8 h7e7|2130|i
0LQzL|r3kr2/3pq1pQ/pp6/8/1PP5/P3PbP1/7P/R1B2RK1 w q -|c1b2 e7e3 f1f2 e3f2 g1f2 f3e4 f2g1 e4h7|2130|jmy
0pmFL|2kr4/1q3p2/2p1p1p1/1p6/5Q1p/1P5P/1PP2PPK/R7 b - -|b7c7 a1a8 c8d7 a8a7 c7a7 f4f7 d7c8 f7a7|2131|himy
04GTt|4bk1R/pp3q2/4pr2/3p4/3P4/2P3QP/PP4P1/6K1 b - -|f8e7 g3c7 e8d7 c7c5|2131|b
170gj|8/8/3p3p/p1pP3P/P1Pb4/1P6/3k1p2/3B1K2 w - -|d1f3 d2c2 b3b4 c5b4|2131|B
1F5UV|r1b1r1k1/1pp2pbp/p2p2p1/3P4/2PBP2q/2N5/PP4PP/R2QKB1R w KQ -|d4f2 g7c3 b2c3 h4e4 d1e2 e4e2 f1e2 c8g4|2131|hy
1gAkI|6k1/R1pqr1pn/4rp1p/3pPb2/5B2/P1P5/2P1BPPP/3QR1K1 w - -|d1d4 f6e5 a7a8 h7f8 d4d2 e5f4|2131|g
0mk9C|r1b1k2r/ppp2ppp/2p4n/8/2B5/4qN2/P1P3PP/R2Q1R1K b kq -|h6g4 c4f7 e8f7 f3e5 f7e8 e5g4|2132|jmpx
16meG|1r3rk1/p3pp2/6B1/7R/2p2P2/4b1Q1/P3K1PP/q7 b - -|b8b2 g6c2|2132|aj
0uzyO|1n2r1k1/1p2Pp1p/6p1/1q6/8/2Qn1N1P/5PP1/3R2K1 b - -|b5b4 c3b4 d3b4 d1d8|2132|h
0CR0h|7R/8/8/2k5/Kp5P/p1r5/P7/8 b - -|c3c4 h8c8 c5d4 c8c4 d4c4 h4h5 c4c3 h5h6 b4b3 h6h7 b3b2 h7h8q|2132|nuA
0JyHV|2b5/8/3k4/P6p/5K2/6p1/6B1/8 b - -|c8g4 a5a6 g4h3 g2h3 d6c6 f4g3|2133|B
1OcEe|2kr1r2/Qpp2p2/3pb3/4b3/4P3/2PP1N2/1q3PPP/RN1K1B1R w - -|d3d4 e6b3 d1e1 b2c1 e1e2 b3c4|2133|cy
1YqyT|1kr5/1p6/1Q5p/8/KRP5/6P1/8/q7 w - -|a4b5 c8c5 b6c5 a1a6|2133|bm
0rfAl|r4rk1/p4pp1/2p4p/2q1P2Q/5P2/1P2n1R1/P1p3PP/2R4K b - -|f7f6 g3g7 g8g7 e5f6 f8f6 h5c5|2133|jmpy
1cDoc|4r2k/ppQ3np/3p2q1/3P2P1/2P1pn2/8/PPB4K/5RR1 w - -|f1f4 g6h5 h2g2 h5g5 g2h3 g5g1|2134|giosy
1eFiD|8/5R2/8/2P1r2p/p2K1pkP/P7/8/8 b - -|e5f5 f7f5 g4f5 c5c6 f5e6 d4e4 e6d6 e4f4 d6c6 f4g5 c6b5 g5h5|2134|A
0NAbe|8/6p1/k3p2p/1p1p3P/3PP3/3K4/5PP1/8 w - -|f2f4 d5e4 d3e4 b5b4|2134|vz
1cvKk|8/8/1p2p2k/pP1pP2p/P2P1K1P/8/1n6/4B3 w - -|e1a5 b6a5 b5b6 b2d3 f4f3 d3b4|2134|fv
0TyX7|8/8/K4k2/1p3Bp1/1b2P1P1/2p5/P7/8 w - -|a6b5 f6e5 b5b4 c3c2 b4c3 c2c1q|2135|mnB
1Dlyd|r3k2r/pp3pp1/1q1Pp3/4P3/2P1Q2b/4B1p1/P5P1/R4R1K w kq -|e3b6 h4d8 h1g1 d8b6 f1f2 g3f2 g1f1 h8h1 f1e2 h1a1|2135|ijny
0L22p|8/8/6pp/8/6K1/6PP/6k1/8 w - -|g4h4 g2f3 g3g4 f3f4 g4g5 h6g5|2136|cwz
0qzwE|8/2n1k3/1KP5/8/6p1/6N1/8/8 b - -|e7d6 g3f5 d6e5 b6c7|2136|oB
08Q8g|R2R4/6pk/7p/5N2/5P2/p3r3/q4PKP/8 b - -|e3e6 f5h4 e6e8 d8e8|2136|u
15F9p|r1bqr1k1/pp3p1p/1n3Pp1/8/4N1P1/1P1p4/P2Q2BP/R4RK1 b - -|d8d4 g1h1 e8e4 d2h6 d4f6 f1f6|2136|mv
1glRg|8/8/8/P4p2/1pK3kp/2b1B3/7P/8 b - -|f5f4 e3f4 g4f4 a5a6|2136|mB
13qOa|r7/ppp2p2/2kb1N2/4p1R1/P3Pp2/2PB4/1P3r2/2K5 b - -|f2f3 d3b5 c6b6 f6d5 b6a5 b2b4 d6b4 c3b4|2137|cy
1QENX|2r2r2/1p2n3/p2p3p/3Pp1k1/P1P1B3/1P5R/5pK1/7R b - -|f8f6 h3g3 g5f4 h1h4|2137|b
1E22R|1rbq1rk1/5p1p/n1p2b1P/4p1B1/pp1PpQ2/P7/BPP1NPP1/2KR3R w - -|d4e5 f6g5 a2f7 g8h8 d1d8 g5f4 e2f4 f8d8|2137|h
16pqO|r1bqkb1r/pp2pppp/7n/2p1n1N1/2Bp1P2/3P4/PPP3PP/RNBQK2R b KQkq -|c8g4 f4e5 g4d1 c4b5 d8d7 b5d7|2138|m
0XiG6|1k3r1r/1pq1n3/p3B2p/2Np2p1/PQ1P4/8/1PP3Pp/R6K b - -|e7c6 c5a6 b8a7 b4f8 h8f8 a6c7|2138|hj
1g0MC|8/8/7p/7P/1p6/PPk5/3p4/3K4 w - -|a3a4 c3b3 d1d2 b3a4 d2c2 a4a3 c2b1 a3b3|2138|vz
06e87|3q1rk1/rb4p1/4pn1R/pp3B2/3P4/5N1P/PPQ2P2/2K3R1 b - -|b7f3 f5e6 f8f7 g1g7|2139|hy
0D2RZ|8/8/2K3p1/1P5p/n4k2/7B/6P1/8 b - -|g6g5 h3e6 f4g3 e6b3 a4c3 b5b6|2139|u
1Qlxc|8/8/p1p1k1p1/1p5p/1PpP1KP1/P1P4P/8/8 b - -|e6f6 g4h5 g6h5 h3h4|2140|vwz
0Po99|8/8/2b1B1p1/1p2p3/p3Pk2/P1PK3P/1P6/8 w - -|e6d5 c6d5 e4d5 e5e4 d3d2 f4e5|2140|B
12MkW|r2q2r1/p4pk1/1p1bpnnp/2pb4/4N3/2PP1QNP/PPB2PP1/3R1RK1 b - -|g6e5 f3f6 d8f6 g3h5 g7h8 h5f6|2140|gmp
0kLnY|2r5/1p3pk1/5np1/2q1p2p/4P3/pbP2P2/P1PQ2P1/K3R1R1 w - -|a2b3 c8d8 d2e3 d8d1 a1a2 c5e3|2140|y
1bzIc|7k/5pp1/3p2P1/2rP3P/8/p2P1p2/8/K6R b - -|c5d5 h1b1 f7g6 h5g6 d5f5 b1b8 f5f8 b8f8|2140|cuA
01oWi|8/p7/8/1PP1p3/4K1k1/2b3P1/8/8 b - -|g4g3 b5b6 a7b6 c5c6|2140|B
01n09|r3k2r/pB2qppp/2pp4/4n3/1B6/4P1Pb/PPPQ1P1P/R3K2R w KQkq -|d2d6 e5f3 e1e2 e7b7 e2f3 c6c5|2140|j
0Dj7f|1k4r1/1p1rb2p/p3qp2/P1pN1p2/7P/1R2P1P1/4P1B1/1R2K3 b - -|d7d5 b3b7 b8c8 b7b8 c8d7 b1b7 d7d6 b7b6 d6e5 b6e6 e5e6 g2d5|2141|ip
1V4P0|6k1/5p2/P2p2p1/1R1P4/3pP2K/4r2B/1P5b/8 b - -|e3e4 h3g4 d4d3 a6a7 e4a4 b5b8|2141|n
0sLLu|8/1p1k1Q2/2r1p1p1/2B5/3Pp3/2qn4/5P2/3KR3 b - -|d7d8 c5e7 d8c7 e7b4 c7b8 b4c3|2141|jy
0oZX7|6r1/8/p2Qnk1p/1p2N2B/2p2q2/7p/PP3Pb1/2K1R1R1 w - -|c1b1 g2e4 b1a1 g8g1 e1g1 f4e5 d6e5 f6e5|2141|j
1LF71|r1b2rk1/1ppp1ppp/pq6/3Q4/4P3/2P1P3/PP1N2PP/R4RK1 b - -|b6b2 f1f7 b2a1 f7f1 g8h8 f1a1|2141|jm
14OH2|2k2r1r/1ppb3p/1n4p1/B5Q1/p6N/8/q5PP/2R1R2K b - -|a2d5 c1c7 c8b8 g5d5 b6d5 c7d7|2142|k
04rB1|8/1r6/N7/1B2k2p/1KP2pp1/8/6PP/8 w - -|c4c5 f4f3 c5c6 b7b5 b4b5 f3f2 b5b6 f2f1q|2142|mn
09MBu|4rrk1/p5pp/1qp3b1/2npP3/3Q4/1PN2B2/P5PP/3R1RK1 b - -|f8f4 f3d5 c6d5 f1f4 c5e6 d4b6|2142|j
0pjMO|3R4/3P2pk/3q3p/8/4r3/5Q1P/6PK/8 w - -|g2g3 d6d2 f3g2 e4e2 d8h8 h7g6 g2e2 d2e2|2142|h
00dt1|Q7/8/3B4/2p5/Krkn4/8/8/8 w - -|a4a3 d4b5 a3a2 b5c3 a2a1 b4b1|2143|cgy
1ZGD9|2k2r2/ppp5/6b1/2b3rp/8/2P3K1/PP3PPP/R1B2B1R w - -|c1g5 c5f2 g3h3 g6f5 g2g4 h5g4 h3g2 f5e4|2143|cy
1B4cR|3r2k1/5ppp/2P5/4n2q/4Q3/2P1P1P1/5P2/1R4K1 b - -|d8d1 b1d1 h5d1 g1g2 d1d6 c6c7|2143|n
0HbNN|6k1/p4pp1/2Q2n2/3B1PPP/8/2P5/Pq1r4/4R1K1 b - -|f6d5 e1e8 g8h7 c6g6 f7g6 f5g6|2143|cm
1PPyB|r1b3Q1/p3kr2/1p2pp2/q1np4/P2B1P2/7R/6PP/1R4K1 b - -|c8b7 d4f6 f7f6 h3h7 e7d6 g8g7|2143|m
0PTo9|4r3/2R3pk/3Q1pnp/1P1p4/1p1Pb1B1/4N1PK/5P1P/1q6 b - -|b1e1 d6f6 g6e7 c7e7 e8e7 f6e7|2144|h
1fx8b|BQb1k3/p2p4/4pq2/2Nn2p1/6p1/8/PPP2KPr/3R2R1 w - -|f2g3 h2h3 g2h3 f6f3 g3h2 f3h3|2144|cmy
1Jqq7|2k5/p1pb3p/8/Np1B4/3q4/P2nbP2/1P4PP/R2KRQ2 w - -|d1c2 d4b2 c2d3 b2d2 d3e4 d2d4|2144|cgm
1AihW|r4rk1/1pp3pp/p1b1p3/3n1p2/3PB3/P1P3Pq/2PB1P1P/R2Q1RK1 w - -|e4g2 h3g2 g1g2 d5f4 g2g1 f4h3|2144|cjmpy
11Y58|5rk1/pQp3pp/3r2q1/4p3/8/3PB2b/PPP2PPP/R4RK1 w - -|e3c5 d6c6 b7b3 g8h8 b3d5 c6c5|2144|hv
1fVsw|r1bk4/ppp2pp1/3p4/3N4/2B3n1/2Q1K1P1/PPP4r/4R3 w - -|e3d3 c8f5 e1e4 g4f2 d3e3 f2d1|2145|ghy
0Xf0d|r2r2k1/p1p2p1p/1p2p3/4q3/1R6/P4QPP/5P1K/8 b - -|d8d2 f3a8 g8g7 b4g4 g7f6 a8h8 f6e7 h8e5|2146|fio
1XSyM|b2r4/P3k3/R7/1p2K3/1Pp2P2/4p3/4R3/8 w - -|e2e3 d8d5 e5e4 d5d3 e4f5 d3e3|2146|jo
0IKMV|7k/6p1/p1b4p/2P2n2/PP1B1P2/2P4r/8/R3R1K1 w - -|b4b5 h3h1 g1f2 h1h2 f2f1 f5g3 f1g1 h2g2|2147|cy
0zqpK|8/8/5P1R/1pkp4/p1p3K1/2r5/6PP/8 b - -|c3c1 h6h5 a4a3 f6f7 c1f1 h5f5 f1f5 g4f5|2147|nA
1HRYD|8/1b6/1P6/3p4/3P1Kpk/8/6B1/8 b - -|b7c6 f4e5 g4g3 e5d6 c6a8 d6c7|2147|vB
0nart|1r3rk1/p2p3p/2p1p3/2PnPpp1/q4P2/P2Q1KN1/6PP/1RB4R w - -|g3e2 a4e4 d3e4 f5e4 f3e4 b8b1|2148|h
00slx|8/6r1/3kpRp1/6Pp/3K1P1P/8/8/8 b - -|d6e7 d4e5 g7g8 f6e6 e7f7 f4f5|2148|A
0h8kV|8/4r2p/4Nkp1/3Q1p2/1K5P/8/8/2r5 w - -|e6f4 e7b7 d5b7 c1b1 b4c5 b1b7|2149|im
1hTW5|4k3/2p1q1pp/3b4/8/2Q5/1P2p3/PBP3PP/6K1 w - -|g1f1 e7f8 f1e2 f8f2 e2d3 f2d2 d3e4 e3e2|2151|n
1Igt6|3r1rk1/pp2qppp/2n5/2p5/8/2BB1P2/PPP2P1P/3R2RK b - -|d8d3 g1g7 g8h8 g7g8 h8g8 d1g1 e7g5 g1g5|2151|cjmpy
0vOCM|5k2/q4r2/2p4Q/p2p3P/3P4/4r3/6P1/5RK1 b - -|f8e8 h6h8 e8e7 f1f7 e7f7 h8h7|2151|py
0glI8|5rk1/p4p1p/1p2p1pQ/3bP3/P7/4B2P/2p2RPK/3q4 b - -|f8c8 f2f7 g8f7 h6h7 f7e8 e3g5 d1h1 h2h1|2152|mopu
08GkN|8/p1p3pk/b6p/P3p3/2P2r1b/8/2P1RP1P/2Q3K1 w - -|e2d2 f4g4 g1f1 a6c4 d2d3 e5e4|2152|h
1fDkm|2R5/p3RNpk/6pp/8/5n2/5rPK/PP3r1P/8 w - -|h3g4 h6h5 g4g5 f4e6 e7e6 f3f5 g5h4 f2h2|2152|cgmq
151hK|8/8/8/4KP2/kp1N4/5P2/8/3r4 b - -|d1d4 e5d4 b4b3 d4c3 a4a3 f5f6 b3b2 f6f7 b2b1q f7f8q|2153|fn
1miqP|r2r4/3qpkbp/p2p2p1/1p1Q4/4NP2/7P/PP3PP1/4R1K1 b - -|e7e6 e4g5 f7g8 e1e6 g8h8 e6d6|2153|jo
1TQXh|4r3/1p1r4/p1pB2p1/P1P1Ppkp/1P1R4/6PK/1P6/8 b - -|e8d8 e5e6 d7g7 d6f4 g5f6 d4d8|2154|jq
152N7|8/pp3r1k/2b3pP/5p2/3Q4/P1PB4/2Pq1K1R/6R1 w - -|f2g3 f5f4 g3h3 c6d7 d4d7 d2e3|2155|my
0YT3B|8/5pk1/4p2p/3pP1p1/p1rR1PP1/P3PKP1/8/8 b - -|g7g6 d4c4 d5c4 f3e4|2155|vA
1Yddf|3r1r1k/1b3ppB/2q1p3/p1p1N3/1pP2PQ1/1Pn1P3/P5PP/5RK1 b - -|f7f5 e5g6 h8h7 g4h5 h7g8 g6e7|2155|cgm
0Fnua|5k2/rp3ppp/n3p3/2r5/3N4/2PR4/R4PPP/6K1 b - -|a6b4 d4e6 f7e6 d3f3 f8e7 a2a7|2155|hm
1ARfL|1r2r1k1/p1p2pp1/2Qb1q1p/8/1P6/2P3P1/P3PP1P/RN2K2R w KQ -|e2e3 e8e3 f2e3 d6g3 h2g3 f6c6|2155|jmo
0cGIA|8/8/6p1/1p1R1bP1/2k2K2/8/8/8 w - -|d5d8 b5b4 d8f8 b4b3 f8f5 b3b2 f5f7 b2b1q|2155|mnu
15RRo|8/8/8/1KPN4/p6p/1k5P/5b2/8 w - -|d5b6 a4a3 c5c6 f2g3 c6c7 g3c7|2156|u
1ePkA|rn1q1rk1/pp1b1ppn/3bp1P1/3pN3/3P4/1QN1P3/PP3PP1/R3KB1R b KQ -|h7f6 g6f7 f8f7 h1h8 g8h8 e5f7|2156|npy
1eu8L|2qk1b1r/pr1n1Qpp/1p2p3/2p1P3/2pP4/2N1P1P1/PP5P/R1B2RK1 w - -|e3e4 d7f6 f7b7 c8b7|2157|l
1ZzBj|8/8/8/p7/1p1P4/P6K/4k3/8 w - -|d4d5 b4b3 d5d6 b3b2 d6d7 b2b1q d7d8q b1d3 d8d3 e2d3|2157|nyz
0gFr6|6QR/5pp1/1p2bqkp/p1b5/P5P1/4P2P/5P2/6K1 b - -|e6d5 h8h6 g6h6 g8h8 h6g5 h8h5|2157|chmp
0uuUC|r3q2k/pbpn3p/1p2rpN1/5Np1/2BPp1Q1/2P5/PP3PPP/R5K1 b - -|h7g6 g4h3 h8g8 c4e6 e8e6 f5h6 g8g7 h3e6|2157|jy
1DCF0|2k5/p1q3p1/4p3/1p1r2P1/2pPpp1Q/P1P1b2P/1P4K1/4R2R w - -|h4g4 d5g5 g4g5 f4f3 g2f1 e3g5|2157|hjm
1kcWW|5r2/4r1k1/6p1/8/3p4/1P2p1P1/P1P1R3/1K2R3 w - -|c2c3 d4d3 e2e3 e7e3 e1e3 f8f1 b1b2 d3d2|2157|nA
1EeF5|5r1k/6pp/1q1p4/4prb1/RN6/2P5/1P3PPP/3Q1RK1 w - -|a4a6 f5f2 a6b6 f2f1 d1f1 g5e3|2157|gm
0Ztng|2r1r2Q/1b1qkpp1/p1nbp3/1p6/3PN2B/P7/1P3PPP/2R1K2R b K -|f7f6 h4f6 g7f6 h8f6|2158|bt
1RGHb|7k/p1r2pp1/3P3p/4N3/8/2r4P/b1p2PP1/2R1R1K1 b - -|c7c5 d6d7 c5d5 e5f7 h8g8 d7d8q d5d8 f7d8|2158|ns
035ti|3n4/1pk2p2/p7/2p1b3/P1B5/2P2Np1/1P5P/2K5 w - -|f3e5 g3h2 c4d5 c7d6|2158|n
1KARR|r2qk3/bbp2p2/p4prp/1p2pNn1/P3N3/1BPP1PP1/1P2Q1KP/R4R2 b q -|d8d7 e4f6 g6f6 e2e5 e8d8 e5f6|2158|gjp
0pWM4|rnbq1rk1/pp2bppp/3ppn2/2pPP3/5P2/2N2N2/PPP3PP/R1BQKB1R b KQ -|d6e5 d5d6 e5e4 d6e7|2158|n
05Lym|2r5/8/8/3K1Pp1/6k1/3R4/8/8 w - -|d5e6 c8c6 e6d5 c6f6 d3d1 f6f5|2158|A
0mfRl|6k1/1bq2p1p/6p1/p1NPr3/P1B2n2/1P1Q1P1P/6P1/3R2K1 w - -|d3d4 e5d5 c4d5 f4e2|2158|m
1ULzM|r6r/p1p1pk2/1p1q1n2/3PB1Qp/2P3bP/2P5/P5P1/R4RK1 b - -|d6d8 f1f6 e7f6 a1f1 h8g8 f1f6|2159|hmq
04M0U|7k/1p3p2/p5qp/5p2/3r1r2/1P4NP/P5P1/R3Q2K b - -|d4d8 e1e5 g6g7 e5g7 h8g7 g3h5 g7g6 h5f4|2159|gpy
1OyIy|4kr2/b7/2p2n1R/2N4p/PP1P2p1/6P1/2P2P1P/1K6 w - -|c2c3 a7c5 d4c5 e8f7|2159|v
04lLQ|8/5p2/6p1/4k3/5PKP/8/8/8 b - -|e5e4 g4g5 e4f3 f4f5 f3g3 f5f6 g3h3 h4h5 g6h5 g5h5|2160|wz
1fabp|8/2R5/1p3pk1/pP2r3/P1p1p1P1/4P1K1/8/8 b - -|e5c5 c7c5 b6c5 g3f2|2160|vA
0556F|5rk1/5ppb/1pN5/3P1P1P/1PP1n3/4q2P/1QK5/r4BR1 b - -|a1a2 g1g7 g8h8 g7g8 h8g8 c6e7|2161|cjmpy
1m4bb|8/1p6/p7/6p1/7k/P2PK2P/1P6/8 w - -|e3f2 h4h3 d3d4 h3g4|2161|vz
1SIJf|8/1p6/3N4/8/3kp3/3p4/3K4/8 w - -|d6b7 e4e3 d2d1 d4c3 b7d6 e3e2 d1e1 d3d2 e1e2 c3c2 d6f5 d2d1q|2161|nyB
0e7Xx|r5rk/1b5p/pp3P2/2p4B/4p2Q/2PpP3/qP3P1P/2KR2R1 w - -|f6f7 a2a1 c1d2 a1b2 d2e1 g8g1|2162|cos
16Phu|8/3R2p1/p3Npkp/5n2/2p2KP1/8/r2p4/8 b - -|d2d1q e6f8|2162|a
0yQBd|6k1/pq3p1p/1p2nBpQ/8/3pR3/1P3PPK/r6P/8 b - -|b7d7 h6h7 g8h7 e4h4 h7g8 h4h8|2162|cmp
17zHs|rr6/p3p2k/3pNpp1/1pp5/q1P1P3/5R2/P2Q2PP/6K1 b - -|a4c4 d2h6 h7h6 f3h3|2164|bmp
0P9M9|5r2/4k3/p1p1p1r1/PpPpb1p1/1P6/4P1R1/3B3R/4N1K1 w - -|h2g2 g6f6 g3f3 f6f3 e1f3 f8f3|2164|u
0MWde|r4r2/p1b1qpk1/1p2pNp1/4P1PP/3P1B1Q/1n6/p3N3/2RK2R1 b - -|b3c1 h5g6 f8h8 h4h6 h8h6 g5h6 g7h8 g6g7|2164|cmnq
0935z|2k5/1p4R1/1pPp1B2/1P3p1p/4pP1P/r3K3/r7/2R5 w - -|e3d4 a3d3 d4c4 a2a4|2165|b
142kw|4rn1k/p3q2p/1p4p1/2p1P1BR/3pQ3/1P1P2P1/P6P/6K1 b - -|e7e5 e4e5 e8e5 g5f6 h8g8 h5e5|2165|gjp
0rp8C|4r2k/7p/1pQ2R2/p3q3/8/1P2pPp1/P3P2P/6K1 w - -|f3f4 g3h2 g1h1 e5a1 h1h2 e8g8|2165|nv
1CQkm|8/2K4p/3Pk3/8/6P1/5P2/2n5/8 b - -|c2d4 d6d7 e6e5 f3f4 e5f4 c7d6|2165|nvyB
12IfZ|8/5p2/8/1p1p1kpp/1P1P4/4KP1P/6P1/8 b - -|g5g4 f3g4 h5g4 h3h4 g4g3 e3f3|2165|uz
0BSZ7|r3k2r/1p2ppbp/pq1p2p1/8/3nPPn1/2NB4/PPPQ2PP/R1B2RK1 w kq -|c3d5 d4e2 g1h1 b6g1 f1g1 g4f2|2166|cejmy
1ITrs|8/p7/4rRp1/2pk2Pp/7P/1P4K1/P7/8 w - -|g3f4 e6f6 g5f6 d5e6 f4g5 e6f7 a2a3 a7a6|2166|vwA
111h3|4Q3/2r3pk/3q2rp/p3P2N/3p2b1/1Pp5/2B3PP/3R3K b - -|d6e6 h5f6 g7f6 e8g6|2166|h
0iYWP|3r1k2/pp4b1/1qn3pp/5b2/2Q2p1N/P6P/1PP2PP1/1R2R1K1 b - -|d8d2 h4g6 f5g6 c4f4 f8g8 f4d2|2166|gy
0Gbrn|8/8/8/1p2p3/p1k4p/5RbP/1PK3P1/8 w - -|f3g3 h4g3 h3h4 c4d5|2167|fv
1GseZ|2k5/pp4p1/2p2q2/Q6p/2P1Rn2/5P2/P5rP/1R5K w - -|a5a7 g2h2 h1h2 f6h4 h2g1 h4g3 g1f1 g3f3 f1e1 f3e4|2167|gmp
1BByu|5r1k/1Q4p1/1p5p/4q3/P4p2/6PP/5P1K/3R4 w - -|b7d5 f4g3 f2g3 f8f2 h2h1 f2f1 d1f1 e5d5|2167|o
1bm6e|6k1/p5p1/1p3pNp/2p1pP2/2n5/P1PrP3/5KPP/R7 b - -|d3c3 a1d1 c3c2 f2e1|2167|uv
1U2ZT|5r1k/p3n1pp/8/4r3/3N2q1/Q1P5/PP3PKP/R1B2R2 w - -|g2h1 f8f2 f1f2 e5e1 f2f1 e1f1|2167|cm
16DKv|r3r1k1/pp3ppp/2p5/5b2/1PPbNp1q/P2P1B2/2Q1RPPP/4R1K1 w - -|e4d6 h4f2 g1h1 f2e1 e2e1 e8e1|2168|cdt
0x2L9|2R2rk1/p4pp1/5n2/1p1q1PN1/8/1r1p1P1Q/1P5P/2R4K b - -|d3d2 h3h8 g8h8 c8f8 f6g8 f8g8 h8g8 c1c8 d5d8 c8d8|2168|cmop
0UqUe|r3r2k/1p3p1p/p3bqpQ/3pRP2/3p4/3B4/PP4PP/4R1K1 b - -|e6d7 e5e8 a8e8 e1e8 d7e8 h6f8|2168|cy
1QI4u|r1q2r2/pp1nRp1k/2p2npp/8/1bBP4/2N3QP/PPP3P1/2KR4 b - -|b4c3 c4f7 h7h8 g3g6|2169|k
0POo4|8/6pk/4p2p/4PP1P/1p3q2/3Q3K/2P5/8 b - -|f4f5 d3f5 e6f5 e5e6 h7g8 h3g3 g8f8 g3f4 f8e7 f4f5|2170|C
0pF7h|4b3/6k1/7p/p2BP3/6K1/P7/8/8 b - -|e8d7 e5e6 d7b5 g4f5|2170|vB
02Y2h|7k/8/5p2/1b2pP2/1P2K3/P2N3r/4B1r1/R3R3 w - -|e2f3 b5c6 e4e3 h3f3|2170|b
0TS1B|5R2/3P3k/6qp/p7/2P5/1P2n3/P2R3P/7K w - -|d7d8q g6b1 d2d1 b1e4 f8f3 e4f3 h1g1 f3g2|2170|c
0gY2n|4b3/8/p3p1p1/kp1p1p1p/3P1P1P/P1P1P1P1/1K6/3B4 w - -|a3a4 b5b4 d1e2 b4c3 b2c3 e8a4|2170|B
01B5q|r4rk1/1pp1np1p/p4Qp1/3P3P/P2Nq3/8/1B4R1/5B1K b - -|e7d5 f6g7 g8g7 d4f5 g7g8 f5h6|2171|chjmp
1MbzI|r5r1/pb2k3/4p2B/1Np2p2/3p4/5N2/PPP2PPP/R4RK1 w - -|f3e5 g8g2 g1h1 g2g1 h1g1 a8g8 h6g5 g8g5 e5g4 g5g4|2171|cjmpy
0kBji|6k1/5pp1/8/1p1pr2p/1P1PN3/8/5qPP/1BR4K b - -|f2b2 c1c8 e5e8 c8e8 g8h7 e4g5 h7h6 g5f7|2172|cj
1k5J8|7r/kpp2p1q/p7/2P5/1P2bQB1/P5P1/5PK1/3R4 w - -|g4f3 h7h3 g2g1 h3h1 f3h1 h8h1|2172|cm
01kad|1r5k/p4q1p/2Q2p2/4pN2/Pr2P3/1P1n3P/K1P2P2/4R2R w - -|e1b1 b4b3 b1b3 d3b4 a2b1 b4c6 b3b8 c6b8|2172|gm
1iEla|8/8/2p5/4k3/2Pp4/5KP1/8/8 w - -|g3g4 c6c5 f3g3 e5e4|2172|uvwz
1Z6xa|2Q5/5pk1/8/p7/P7/1PR4P/KP1r1q2/8 w - -|c8g4 g7h6 a2a3 d2b2 c3c6 f7f6 g4h4 f2h4|2173|v
1HFiJ|5rk1/5ppp/2Q5/p1PRP3/8/P3qP2/4r1PP/3R3K w - -|d1f1 e3f2 f1f2 e2e1 f2f1 e1f1|2174|cdm
0z8IP|r1b1Qnk1/pp4p1/4p3/3pPrP1/3q1NK1/P7/1P1B2P1/R6R b - -|d4d2 h1h8 g8h8 f4g6 h8h7 a1h1 h7g8 g6e7|2174|cmpy
15Ur1|r5k1/3Q1pbp/2NN2p1/2pP3n/1p2PP2/8/1q1B2PP/4R1K1 b - -|b2d2 c6e7 g8f8 e7g6 h7g6 d7f7|2174|cjy
1QaGs|4r1k1/ppp1rppp/7q/3P4/1P6/P1Q1b2P/1B3P1K/1B1R1R2 w - -|f1g1 h6f4 h2h1 f4f3 g1g2 f3d1 h1h2 e3f4|2174|go
0OEQ7|4r1k1/1pQ2ppp/6r1/1P1p4/4n2q/P3P1P1/1B3PK1/3R1R2 w - -|d1d5 e4g3 f2g3 h4e4 f1f3 e4d5|2174|gmq
0QNfb|4r1r1/1p5k/p2Bp2p/2Pp4/1P1QbP2/P1P1R1RP/2q3PK/8 w - -|d4e5 c2g2 g3g2 g8g2 h2h1 e8g8 e5e4 d5e4|2175|mtu
1m091|5r1k/1p4p1/p4q1p/5p2/7P/1Bb5/P1PQ1PP1/2KR3R w - -|d2d6 c3d2 c1d2 f6d6|2175|ps
0eyPM|8/R1r3p1/2k2p2/8/5P2/2KP4/8/8 b - -|c6d6 a7c7 d6c7 f4f5|2175|vA
0EccL|8/1pk3pp/p7/2p1Pp2/8/P3K1P1/1PP4P/8 b - -|c7c6 e3f4 g7g6 f4g5 c6d7 g5f6|2176|z
0pOAB|r1q2rk1/pb3ppp/1p2p3/n1b5/Q3B3/2P2NB1/PP3PPP/3R1RK1 b - -|b7c6 e4h7 g8h7 a4h4 h7g8 f3g5|2176|mpy
0WEMi|5r1k/p5pp/p7/3Q1p2/1N2n1b1/8/PNP4q/2K1R1R1 w - -|g1g4 h2h6 c1b1 e4c3 b1a1 c3d5|2177|g
16Txl|1N6/8/p3k3/P2p1p2/1P1P4/2n1K3/8/8 b - -|c3a2 b4b5 a6b5 a5a6|2177|B
05beD|8/8/8/8/p1N5/1k3PK1/6P1/8 w - -|c4a3 b3a3 f3f4 a3b4 f4f5 b4c5 f5f6 c5d6|2177|fv
18JxO|8/7p/8/1Q3P2/3qp1P1/2k5/4K2P/8 w - -|g4g5 d4d2 e2f1 d2d3 b5d3 e4d3|2178|yC
1crEG|8/8/8/p2R4/1k2N3/1P1K4/8/2r5 w - -|d5b5 b4b5 e4c3 b5c5|2178|fv
0Jy41|r1bq1k1r/ppp2ppp/2n2n2/2bp4/3N1P2/1B2B3/PPP3PP/RN1QR1K1 b - -|f6g4 d4e6 c8e6 e3c5|2178|j
16bHu|r4k1r/3n1pp1/2Q1pn1p/3pN3/Pq1P4/4P3/1P2KPPP/R6R b - -|f8e7 c6d7 f6d7 e5c6 e7d6 c6b4|2178|gm
0BY7H|8/kp4R1/1p1P2p1/1P2K3/6rp/8/8/8 b - -|g4g5 e5e6 h4h3 d6d7 h3h2 d7d8q h2h1q d8g5|2178|nvA
13XFS|5rk1/p2n1pp1/5np1/3Bp1N1/P2p3Q/1P2P1P1/3q1P1P/5RK1 b - -|d4d3 d5f7 f8f7 h4c4|2178|m
0hxmE|8/6p1/1p5p/1P5P/P1kp1nP1/8/2BK4/8 w - -|c2b3 c4b3 a4a5 f4d5|2179|fv
1VdgQ|3r1rk1/ppN3pp/4b3/4Pn1Q/8/6P1/PP3b1P/R1BK1B1R w - -|d1e2 f5g3 h2g3 e6c4|2179|bm
1GZbI|8/8/5k2/3Q1p2/1P1Pp3/2P4P/3q2K1/8 w - -|g2g3 f5f4 g3h4 d2f2 h4h5 f2f3 h5h6 f3h3|2179|C
0syW4|8/p4k2/1p3p2/1PpP2p1/P1PpK1Pp/5P1P/8/8 w - -|f3f4 f6f5 e4f5 d4d3|2179|z
0ugZP|8/7p/4k2P/6P1/3p1PK1/3P4/8/2b5 b - -|c1d2 g5g6 h7g6 h6h7|2180|nB
0Q03I|3r1r1k/p1q1n1bp/6p1/1p1ppPB1/2p3P1/2P3NP/PP6/R2Q1R1K b - -|d5d4 f5f6 c7c6 d1f3 c6f3 f1f3|2180|gv
1T5jz|r1b1k2r/pppp1pQp/2n4n/4p3/2B1P3/3P1N2/PPP1KP1P/RN5q b kq -|h8g8 c4f7 h6f7 g7g8 e8e7 b1c3 h1f3 e2f3|2181|goux
0eCMq|8/8/p3k1p1/1p2Pp2/5K2/1P4P1/4B3/8 w - -|e2g4 f5g4 b3b4 e6d5|2181|w
1mAmo|r1b1k3/pp5r/2p1p3/5Ppn/P1PP4/B1P3q1/2Q3B1/R4RK1 w q -|f5e6 h5f4 f1f4 g3h2 g1f1 h2f4|2181|gmpy
1idFV|3k4/8/4P1R1/2r4p/5P1P/p5P1/2p5/2K5 w - -|g6g7 c5a5 c1c2 a3a2|2181|nuA
04Qx2|2rq1rk1/3p3p/pb2p1B1/1p2P3/6Q1/P5P1/1n3PP1/2R2RK1 b - -|d8e7 g6e8 e7g7 g4g7 g8g7 c1c8|2181|jy
1dLRO|4r3/p1Q4p/2p2ppk/2P2b2/P7/1B3P2/1BP2PKP/4q3 w - -|b2f6 e1f1 g2f1 f5h3 f1g1 e8e1|2182|cmp
1WJ2B|7k/pp4pp/1p6/4P3/4Q1B1/2P3PP/Pr1q1r2/R3R1K1 w - -|g4f3 f2f1 g1f1 d2f2|2182|bmp
00vUf|3R4/p4pkp/2p5/6p1/1P1B4/r3PP2/2r3PP/5K2 b - -|g7g6 d8d6 f7f6 d6f6 g6g7 f6c6|2182|j
1kums|2r2b1k/3q2p1/p2p2Rp/3P4/4QPN1/2r5/P6P/K5R1 b - -|d7b5 g6h6 g7h6 e4h7 h8h7 g4f6 h7h8 g1g8|2183|cmpq
0Pjkr|8/5p2/1R2k1p1/7p/5P2/4P2P/1p3PK1/1r6 b - -|e6f5 g2f3 b1e1 e3e4 e1e4 b6b5|2183|A
0IxiY|r2qkb1r/pp2pppp/3p1n2/2p5/2B1P3/1QP2n2/PP1P1P1P/RNB1RK2 b kq -|f3e1 c4f7 e8d7 b3b7 d8c7 f7e6 d7e6 b7c7|2184|ox
0uidm|4r3/1RPk4/1K4p1/5pp1/6P1/5P2/8/8 b - -|f5g4 b7b8 e8c8 b8c8 d7c8 f3g4 c8d7 b6b7|2184|vwA
0ZaZc|8/1p1k4/4q3/7Q/8/6PK/5P2/8 w - -|h5g4 b7b5 f2f4 e6g4 h3g4 b5b4 g4f3 b4b3|2184|uC
1WOYF|2br2k1/6p1/p1B1p2p/1p2P3/1Pp4P/P1K2R2/6P1/8 b - -|d8f8 f3f8 g8f8 a3a4 b5a4 c6a4|2185|t
0we3p|r2q1b1r/1p1kpp1p/p5p1/3nQ3/8/8/PPP2PPP/R3K1NR w KQ -|e5h8 d8a5 c2c3 d5f6|2185|v
1Hfwv|8/7p/8/4kp2/6PK/4P3/8/8 w - -|g4g5 e5e4 h4h5 e4e3 h5h6 e3f4|2185|z
08Q0k|6k1/2R4p/3p4/1p2pN2/4r3/1PP4P/1P6/4b2K b - -|e1f2 c7c8 g8f7 f5d6 f7e6 d6e4|2186|g
1WmkJ|1r5r/pp1qkp2/3p2p1/2p1P3/8/2PPQ2b/PP4B1/4RRK1 b - -|h3g2 f1f7 e7f7 e5e6 f7e8 e6d7|2186|gjmp
11fKP|r1b1k3/pppp1p1Q/2n2q2/4p3/2B1P3/2N4N/PPPP1brP/R1B1K2R w KQq -|h3f2 f6f2 e1d1 g2g1 h1g1 f2g1 d1e2 c6d4 e2d3 g1f1 c3e2 f1f3|2187|cx
1H8K8|2r5/4k1p1/1R5p/2P2p2/1P1p4/3p2P1/5PKP/8 w - -|b6d6 d3d2 d6d4 c8d8 d4d2 d8d2|2189|nA
0eA3H|8/pnk2p2/1p2p1pp/1q2P2P/2pP1P2/5Q2/1BP3P1/2K5 b - -|b5d5 f3d5 e6d5 e5e6 f7e6 h5g6 b7d6 g6g7|2189|no
0zkqy|1r1q3k/7p/p4N2/2ppr1pQ/4p3/P1P1P1PP/1P6/5RK1 b - -|d8e7 f6g4 e5e6 f1f7 e7f7 h5f7|2189|q
1iEAX|r2q2k1/pb4bp/1p3rp1/4p3/2Bp2Q1/BP3P2/P1P4P/R3R1K1 b - -|b7d5 a3e7 d8e7 c4d5 g8f8 d5a8|2190|go
1QNQG|3r2k1/1pq2pb1/p1p1p1p1/2Pr2P1/PP1P1P2/7Q/1B1R4/5RK1 b - -|g7d4 b2d4 d5d4 d2h2 g8f8 h3h8 f8e7 h8f6 e7d7 f6d4|2191|suy
1S7CV|8/p7/8/1Pkp1pp1/P3p3/2K1P3/5PP1/8 w - -|g2g3 g5g4 c3b3 d5d4 e3d4 c5d4 a4a5 d4c5 b5b6 a7b6 a5a6 c5c6|2191|uvwz
0nhD5|8/8/6pp/p2k1p2/6PP/1PK2P2/8/8 w - -|h4h5 g6h5 g4h5 d5e5 c3d3 e5f4|2192|z
1DPaM|2R5/pp3ppk/4p2p/5b2/5P2/2N1q1P1/PP4QP/3r3K w - -|c3d1 e3e1 g2f1 e1f1|2192|bg
0rdBL|r2k3r/5Q1p/p2pb1p1/2p1b2n/N3P2q/P2P4/2PB1P1P/1R2R1K1 w - -|f7e6 h4h2 g1f1 h5g3 f2g3 h8f8|2192|my
11oW2|3r4/7k/6p1/p1R1K2p/1r1pp3/1P2R2P/P4PP1/8 w - -|e3e4 d4d3 e4b4 d3d2 b4b7 h7h6 c5c8 d2d1q c8d8 d1d8|2193|mnvA
0S7s2|2r2k2/1R1R2p1/p3p2p/4p1b1/1P2P3/7P/B1r2PPK/8 w - -|a2e6 g5f4 g2g3 c2f2 h2g1 f4e3|2193|v
1YWWW|3q2k1/pQ5p/1b2r1p1/7n/3P1B2/N1P2R2/PP2r1PK/1R6 w - -|f4e5 e6e5 b7f7 g8h8 f7f8 d8f8 f3f8 h8g7 d4e5 g7f8|2195|p
1VvpX|4r1k1/1p3p2/p1n4p/2pp1qp1/5B2/P1NP1K2/BPP2P2/R2Q4 w - -|c3d5 f5h3 f4g3 c6d4|2195|b
0Ocip|r2q1rk1/p4pp1/2n2n1p/7b/2Pp3B/P4N1P/4BPP1/R2Q1RK1 w - -|f3d4 d8d4 h4f6 d4d1 e2d1 h5d1|2196|t
0rlOm|r4rk1/1bpqbpp1/3p3p/1p2n3/3NP3/NP1P4/1P1B1PPP/R2QR1K1 w - -|d2c3 b5b4 c3b4 c7c5 d4f5 c5b4|2196|g
0g7go|8/8/1P6/2P1B2p/4kpb1/4p3/7P/4K3 b - -|f4f3 e5g3 f3f2 g3f2 g4c8 c5c6|2196|uB
1CcmY|8/4k3/1pp2n2/3PKP2/1P5P/P7/8/8 b - -|f6d5 b4b5 d5f6 b5c6|2196|B
14v1k|5r1k/6pp/1q1Q4/2p3PP/4rp2/2P5/1P1RK3/5R2 w - -|e2d1 b6b3 d1c1 f8a8 d6d8 e4e8 d8e8 a8e8|2197|tu
0C9TM|2k4r/Rnp5/4N3/4Pp1p/6q1/5bP1/2R2P1P/5K2 b - -|h8h7 a7a8 c8d7 e6f8 d7e7 c2c7|2197|co
1Un81|r1b2k1r/ppp1b1pp/5p2/7Q/2nq4/2N5/PPP3PP/R1B1R2K b - -|g7g6 h5h6 f8f7 e1e7 f7e7 h6g7|2198|mpy
1heTy|rn1qk2r/1p3ppp/p3N3/3p4/P1pP2n1/2P5/1P2BPPb/RNBQR1K1 w kq -|g1h1 g4f2 h1h2 d8h4 h2g1 f2d1 e6g7 e8f8|2198|gm
0wIf3|3r2k1/p5p1/5r1p/8/2p3qb/4R1B1/P1Q2P2/5RK1 b - -|f6g6 e3e4 g4f3 c2c4 g8h7 e4h4|2199|s
13oPu|5rk1/5ppp/2q5/2ppQ3/4n3/2P1PN1P/1P2KPP1/R7 w - -|a1d1 c6b5 c3c4 b5c4 e2e1 c4c2 f3d2 e4f2 e1f2 c2d1|2199|ox
0b2yn|4R3/6pk/3Q3p/3b4/2p2P2/5P2/r4qPP/4R2K w - -|e1g1 f2g2 g1g2 a2a1 e8e1 a1e1 g2g1 d5f3|2199|cm
0PhdF|5r1k/pp3pp1/2p1p2p/8/5Q1R/2qP2RP/5PPK/4r3 b - -|c3e5 f4h6 g7h6 h4h6|2199|bm
0J4hX|r1b2r2/1pp3bk/3p2n1/3Pp1p1/p1P1P1qp/2N2pB1/PP1Q3P/R2B1RNK w - -|g3e1 g4g2 d2g2 f3g2 h1g2 h4h3 g2h1 f8f1|2199|gnop
0zNZ1|5k2/5p1p/p2r2p1/2q5/8/1P1p1P2/P2Q2PP/2R2K2 b - -|c5e5 d2h6 f8e8 c1e1|2199|h
013U2|r1b2k2/p2pbP2/1pn3pr/1P5p/2B5/P1B3N1/2P3PP/1K2R3 b - -|c6d8 e1e7 f8e7 c3b4 d7d6 b4d6|2199|mpy
0i15s|1k1r3r/ppp2p1p/6p1/2b1q3/4B3/6PP/P1PB1P2/R2QR1K1 w - -|e4b7 e5g3 b7g2 g3f2 g1h1 d8d2|2199|hy
1Z7bi|2N5/2k2r2/p5p1/5p2/2P1qP1Q/4K2R/P6P/8 w - -|e3f2 f7d7 h3f3 d7d2 f2g3 e4e1 g3h3 d2h2 h3h2 e1h4|2200|opuy
0JZOn|2kr3r/1p3QRp/1q3p2/4pP2/p3B3/1P6/1PP4P/2K5 b - -|a4b3 f7c4 c8b8 g7b7 b6b7 e4b7|2200|gj
0Iz84|8/6pp/8/4bkp1/2p5/2P1BP1P/3K2P1/8 w - -|e3d4 e5d4 c3d4 f5e6 d2e3 e6d5|2200|B
0wsR2|8/pb2r1k1/1p4pp/5p2/2N2K2/P1RP2P1/1P2P2P/8 w - -|c3c2 g6g5 f4f5 b7c8|2201|b
0bmJx|r5k1/p1p4p/1n3r1q/2p1R3/8/2QP1pP1/PB3P1P/5R1K w - -|e5e7 h6h3 e7g7 g8h8 g7g8 h8g8|2201|v
1Es1L|4b1k1/R4ppp/1r1q4/Q2p1B2/3P4/7P/5PP1/6K1 b - -|b6b5 a5b5 e8b5 a7a8 d6f8 f5h7 g8h7 a8f8|2201|hm
0q8KX|8/6p1/7p/P7/Pk3K1P/8/8/8 b - -|b4a5 h4h5 a5a4 f4f5 a4b5 f5g6 b5c6 g6g7 c6d7 g7h6 d7e7 h6g7|2201|uvz
1D10g|8/5p2/8/4Pkp1/PR6/5KP1/7P/r7 w - -|b4e4 g5g4 e4g4 a1a3 f3g2 f5g4|2202|oA
0EbxV|2r2rk1/4qpp1/b3p2b/p2pP2P/3B2Q1/2P3R1/P4RB1/6K1 b - -|c8b8 f2f6 a6e2 g4e2|2202|h
1QixC|6r1/3bk3/4P2p/1p1pP3/1P1r2q1/8/1Q5P/1BB2R1K w - -|e6d7 g4f3 f1f3 d4d1 f3f1 d1f1|2202|cm
0J0xf|8/6kP/1r4P1/5PK1/8/8/8/8 b - -|b6c6 f5f6 g7h8 f6f7 c6g6 g5f5 h8h7 f7f8q|2202|nA
1kL6m|6k1/2p4p/5QpP/3qp3/1Kp5/P7/1P6/8 b - -|d5d6 f6d6 c7d6 a3a4 g8f7 a4a5|2202|uvC
1TkbZ|6k1/1p3p1n/1q1n1B1Q/p2P1bP1/2r5/8/PP3RK1/7R b - -|d6e8 f2f5 c4c2 g2g3 b6e3 f5f3|2203|f
1k4nx|4r2k/pp4p1/2p3Pp/3p1P2/3P1r1P/P7/1P6/1K3RR1 b - -|e8e4 f1f4 e4f4 g1e1 f4e4 e1e4|2203|quA
0Toiv|8/5p2/2p2kp1/1pPp3p/1P5P/4P1P1/5PK1/8 w - -|g2f3 f6f5 f3e2 f5g4 e3e4 d5e4|2204|z
1LNGs|6k1/1pp3pp/p1n1q3/4Pr2/8/1P1QRpP1/PB3P1r/2R3K1 w - -|g1h2 f5h5 h2g1 h5h1 g1h1 e6h3 h1g1 h3g2|2204|cmp
0Min6|1rr1k1q1/p7/1p5R/4Qp2/3p4/6P1/PP6/1K6 b - -|e8d7 h6d6 d7c7 e5e7|2204|b
11bUI|8/4k3/8/2p1PBp1/1pPpKp1p/pP3P2/P7/8 w - -|e4d5 g5g4 f5g4 d4d3|2205|B
06Vhm|6k1/2p1n2p/1bn3p1/3p2Pb/2p1p2q/2Q1P3/1B3PBN/5NK1 b - -|e7f5 c3h8 g8f7 h8f6 f7e8 f6c6|2205|g
0OQfO|rn1qkbnr/ppp2p2/3p4/6Bp/2B1P1b1/3P1NP1/PPP5/RN1QK2R b KQkq -|g4f3 d1f3 d8g5 f3f7 e8d8 f7f8|2206|ox
0xZtN|8/8/6p1/p1p1kp1p/P6P/1P1K1PP1/8/8 b - -|f5f4 g3g4 e5d5 g4g5 d5e5 d3c4|2206|uwz
0LZuy|r5k1/1p1b1r1N/1qn1p3/3p2Np/pP5p/P2Q4/5PP1/R3R1K1 b - -|f7f2 d3g6 g8h8 g1h1|2206|v
111Hn|2r3k1/3p4/4p1P1/p2p4/P2P3q/1pPQP3/1P6/2K2R2 w - -|f1f7 h4e1 d3d1 c8c3 b2c3 b3b2 c1c2 e1d1 c2d1 b2b1q|2206|mnop
1TTm6|7k/7p/1pR5/1PbP4/3p1p1P/1r3P2/4BK2/8 w - -|c6c5 b6c5 d5d6 b3a3 d6d7 a3a8|2206|fv
0Evq3|4r1k1/pppqn1b1/2bpN1pp/3n4/2B2p2/2P4P/PP3PP1/R2QR1K1 b - -|g7f6 e6f4 g8h7 f4d5 e7d5 e1e8|2206|h
08UfW|8/5p2/4pk1p/6p1/2pPP1P1/5PP1/3RK3/6r1 w - -|d4d5 g1g2 e2e3 g2d2 e3d2 e6d5 d2e3 f6e5|2206|A
0Inj5|2rq2r1/p2n4/2b1pk2/2pp1pN1/5P1Q/PP2P3/2P3PP/R4RK1 b - -|f6e7 h4h7 e7d6 g5f7 d6c7 f7d8|2207|g
040za|3r4/p3kpQp/6pP/3q4/1P3R2/P5P1/3prP2/2R3K1 w - -|c1c7 e7d6 g7f6 d6c7|2207|v
0k5nO|r4rk1/pp2qppp/1b4b1/3NP3/5B2/P6P/1P2B1P1/2R2Q1K b - -|e7h4 d5f6 g7f6 g2g3 h4g5 f4g5|2208|lm
0LAAf|8/pp4pp/8/3P1k2/1P3P2/4K2P/8/8 b - -|b7b6 b4b5 g7g5 f4g5|2208|uz
1EQIH|5r2/3kn2p/3b1q2/Q2p3P/P2P2B1/2P1P3/4K3/7R b - -|d7e8 a5b5 e8f7 h1f1 f6f1 e2f1|2208|h
07USS|2r1kb1r/pR3pp1/2n1p1p1/1Qpp2B1/4qPP1/7P/P3B3/4KR2 b k -|h8h3 b7b8 e8d7 b8c8 e4b4 b5b4|2208|h
1V7SF|r3k2r/1p3pp1/p1nbp1pq/3p4/1P4P1/P2P2P1/1B2PPB1/RN1Q1RK1 w kq -|f2f4 h6h2 g1f2 h8h3|2208|hq
0oyR9|2kr3r/1pp2p2/p3p2p/6p1/q3P3/P5P1/1Q1R1PP1/1K1R1B2 w - -|d2d4 a4d1 d4d1 d8d1 b1c2 h8d8|2209|gtvy
0QlVe|5k2/BR6/6r1/p3r3/6K1/1P1n2P1/P4p2/5R2 w - -|g4h3 d3f4 g3f4 e5h5|2209|bm
0ubn2|8/p4r1k/7p/3R1p2/PP2pQr1/2P3Pq/5P2/3R2K1 w - -|f4e3 g4h4 g3h4 f7g7 e3g3 g7g3|2210|mu
0BJQ6|1b2r1k1/1R3ppp/p7/4n3/1P3rP1/P2K4/B1Q5/7R w - -|d3e3 e5c4 e3d3 e8e3|2210|bj
0q2Zn|5bk1/5ppp/2N1pn2/2Pp4/Q2P4/p3P1P1/1q3P1P/5K1R w - -|f1g2 f6g4 h1f1 g4e3 g2g1 e3f1|2211|h
10NLw|8/2p3pp/p1p2p2/2k2P2/6P1/2PK3P/PP6/8 b - -|a6a5 a2a4 c5d5 b2b4 a5b4 c3b4|2211|uz
0IShe|1rr3k1/1b3ppp/p3pq2/2QpN3/1P3P2/P1n2P2/2P1B1PP/R4RK1 w - -|c5e3 f6f4 e3f4 c3e2 g1h1 e2f4|2211|gmop
0cSRh|r5k1/p2R1rp1/4p1Q1/3p2NP/2p4K/6P1/8/3q4 b - -|d1d4 h4h3 f7d7 g6h7 g8f8 g5e6 f8e7 e6d4|2211|ghmv
13Ivg|4k3/p4pp1/3K3p/2P1PP2/6P1/3n4/8/8 b - -|a7a5 c5c6 d3e5 c6c7 e5c4 d6c6|2211|nvB
1OpIr|8/8/pp2k3/6pp/1PPK1p2/5P1P/6P1/8 b - -|a6a5 b4a5 b6a5 d4c5 a5a4 c5b4 e6d6 b4a4 d6c5 a4b3 c5d4 b3b4|2212|vz
0yqQZ|r1b2rk1/pp1q1ppp/1b3n2/5PB1/2Bp4/2P5/PP4PP/RN1Q1RK1 w - -|g5f6 d4c3 g1h1 d7d1 f1d1 c3c2|2212|jn
1iHp2|r1b4r/pp2bRpp/3p4/2kp4/Q7/4P3/PqP3PP/3R2K1 b - -|e7f6 a4a5 b2b5 f7c7|2212|b
1i36s|8/7p/8/8/6P1/p6P/k1K5/8 b - -|a2a1 g4g5 a1a2 h3h4 a2a1 h4h5|2212|uvz
0SsLe|8/5p2/1p6/3k4/P2p4/6P1/5P2/3K4 w - -|d1c1 d5e4 g3g4 e4f3|2212|z
14U0Z|8/5p2/8/3P2n1/R7/P3K1pk/8/8 w - -|d5d6 g3g2 e3f2 g5f3 f2f3 g2g1q|2212|nou
05Sdi|r4r2/p1Pq2kp/1p1N4/3Qp2b/6pP/6P1/PP6/2R3K1 b - -|h5f7 d5e5 g7g8 d6f5 d7f5 e5f5|2212|u
1VBtx|3r2k1/1p3pbp/6p1/p1pr1bP1/3q3P/3BN1P1/PPPQRK2/3R4 w - -|d2a5 c5c4 a5d8 d5d8 d3f5 d4b6 d1d8 b6d8|2212|h
0AGfC|2k3r1/pp3p2/2pb2r1/4p2p/2P1Pq2/1PB2NP1/PQ3PK1/R6R w - -|c3e5 g6g3 g2f1 f4f3 e5g3 f3h1 f1e2 h1e4|2212|ho
1dZXJ|1k1r3r/1pp3Q1/p4p2/4p3/1bqpP3/7P/3B1PB1/RN2K2R w KQ -|d2b4 c4c1 e1e2 d4d3 e2f3 c1f4|2213|c
1OKxV|r2q1rk1/1b1nb1p1/pp2p3/3pP1PQ/5B2/2P4R/PP3PP1/R3K3 b Q -|f8f4 h5h8 g8f7 g5g6 f7g6 h8h5|2213|cpy
1l0l5|4r3/Q5pp/1ppk4/2b5/5r2/3P4/PP1KN2P/n7 w - -|e2f4 c5b4 d2c1 e8e1|2213|b
1jV5t|r2q1rk1/ppbn2pb/2p1N3/3pPn2/1P1P4/2P1B2P/P2NB3/R2QK1R1 b Q -|f5e3 g1g7 g8h8 g7h7 h8h7 d1b1 h7h6 e6d8|2213|py
18Q85|8/5k2/2pP1p2/2P3pp/4p3/7P/5KP1/8 b - -|f7e6 g2g4 h5h4 f2e3 e6f7 e3e4|2214|z
0Gd2X|4Q1k1/5r1p/6p1/4p1P1/4P3/pr2qP2/6R1/5R1K b - -|g8g7 e8e5 g7g8 g2c2 b3b8 e5b8|2214|u
1a9ND|2r1r3/1p5p/p2q3k/3B1p2/2PQ1p2/3P2P1/PP5K/7R b - -|h6g5 d4g7 d6g6 g3f4 g5f4 g7d4|2214|op
1kH5c|8/8/5p1p/1pk3p1/8/3K1PPP/1P6/8 w - -|g3g4 c5b4 d3c2 b4c4 h3h4 g5h4|2215|wz
0DI4p|2r1r1k1/1pq3p1/p2R3p/P1Pb4/3Q4/7P/4B1P1/R5K1 b - -|c7c5 d4c5 c8c5 d6d5 c5d5 e2c4|2215|hm
1N4N7|6k1/p2q2p1/2p2p2/3p1Pr1/4rQP1/4P3/1BP3K1/R5R1 w - -|f4f3 e4g4 g2f2 g4g1 a1g1 g5f5|2216|h
0dI6f|6r1/4k1P1/1p2P3/p1pr1N1p/P4K1P/2P1R3/8/8 b - -|e7f6 f5h6 g8g7 e6e7 g7e7 h6g8 f6f7 g8e7|2216|gmnpy
0ydHc|8/5p2/5p1p/4pPP1/4K2P/1pk1N3/8/8 b - -|h6g5 h4h5 g5g4 h5h6 g4g3 e4f3|2216|uB
1Ms3E|k6r/p2r3p/1PN1p2b/3pP1q1/2pP3p/2P3P1/4BP2/RR4K1 b - -|h4g3 a1a7 d7a7 b6b7 a7b7 b1a1 b7a7 a1a7|2216|cmn
0t8J1|r2q1rn1/ppp2pk1/1b1p2p1/6N1/3nPQ2/P2P3P/RPP3P1/2B2R1K b - -|d4e2 f4f7 f8f7 f1f7 g7h8 f7h7|2216|cm
0Nlv1|2r3k1/4p1bp/p2p1pp1/q2P4/3BP3/1Q3P2/PP4PP/1K5R w - -|h1c1 c8c1 b1c1 g7h6 d4e3 a5e1|2216|p
03wQ4|2k1r3/7p/1p6/6Q1/4q2P/3pB3/PPr2P2/3RKR2 w - -|d1d2 c2c1 d2d1 e4b4|2217|bh
07X4I|6k1/2p2r2/1p5p/6p1/1P2Rr2/2P3NP/3n1PP1/5RK1 w - -|e4f4 g5f4 f1d1 f7d7 g3e4 d2f3 g1f1 d7d1|2217|ju
1NJYL|7R/p1Q1bkpp/4bp2/8/8/2N5/P1q1KP1P/5R2 w - -|e2f3 c2d3 f3g2 e6h3 g2g1 d3f1|2217|cgy
0u0Mi|8/8/2K1p2p/1p2P3/p1p2Pk1/P1P3P1/8/8 w - -|c6d6 b5b4 a3b4 a4a3 b4b5 a3a2 b5b6 a2a1q|2217|nz
1BAZy|8/p7/6R1/PP1k2Pp/1P2p3/5KP1/r7/8 w - -|f3f4 a2a3 g6d6 d5d6|2217|A
1VKH9|r4rk1/pp1R1p1p/4q1pP/3NN1Qn/4P3/8/PPP5/2K5 b - -|f7f6 g5g6 h7g6 h6h7 g8h8 e5g6|2217|cmnry
07AfS|r2qr3/1bp3kp/2n2p2/3Q1P2/1bB5/2N2P2/PP4PP/R3K1NR w KQ -|g1e2 e8e2 e1e2 c6d4 e2d3 b7d5|2218|hjmpy
0n5Mp|r2r4/1p3Q2/1k5b/1Nn1P2p/2PBq3/1P6/1K4PP/3R4 b - -|e4e2 b2c3 e2d1 d4c5|2218|mv
1FAFN|2b2b1r/r3p1pp/pk6/1pn1p3/4B3/N3BN2/P3KPPP/3R4 b - -|c8g4 a3c4 b5c4 d1b1 b6c7 e3c5|2219|hmo
063qZ|r3k2r/pp1n3p/2p1B1p1/4q1B1/3bN3/7P/P1P3P1/4RR1K b kq -|h8f8 e4d6 e5d6 e6f7|2219|bjm
1iziB|r5k1/p2QBppp/8/8/2bP2R1/6P1/q4P1P/6K1 b - -|c4d5 g4g7 g8h8 g7g8 a8g8 e7f6 g8g7 d7c8|2219|chm
1MIli|2k5/pbp2p2/1p1p4/3P4/2P2p2/3r3q/PP3QRN/7K b - -|f4f3 g2g8 c8d7 f2e1 d3d1 e1d1|2219|u
10Ksv|r1b2r1k/pp4pp/2p2n2/2q2pB1/4p2Q/1BP5/P1P2PPP/1K1RR3 b - -|f6d5 d1d5 c6d5 g5e7 c5c3 e1e3|2219|gm
0lsXD|r5k1/p2q2pp/1p1r4/3b4/3R3P/2N3P1/PPQ2P1K/5R2 w - -|f1d1 d5g2 h2g2 d6d4 d1d4 d7d4|2219|ju
0ALP8|8/8/6pp/1kp1pp2/4P3/1PK2PPP/8/8 w - -|h3h4 f5e4 f3e4 h6h5 c3d3 b5b4|2220|uwz
12EbY|2r5/5p2/1k3p2/1p1p3p/p1RRp2P/K1P1P1P1/5P2/8 b - -|c8c4 d4c4 b5c4 g3g4 h5g4 h4h5 f6f5 h5h6|2220|uA
05fU3|2r3k1/4qppp/4p3/2p1Q3/4P3/2R5/rP3PPP/2R3K1 b - -|a2b2 c3g3 g7g6 e5b2|2220|j
16QsQ|8/8/Pkpp4/1P6/3K4/8/8/8 w - -|a6a7 c6c5 d4d5 b6a7 d5c6 a7b8|2220|vz
0qQKo|8/5kp1/5p1P/6P1/2p2Q2/8/1q3P1K/8 w - -|h6g7 b2e5 h2g3 c4c3 g5f6 e5f4 g3f4 c3c2|2220|hnyC
1O7bO|6k1/2R2bp1/p4q1p/1p1r4/1P6/PQ3NB1/3K1P1P/8 w - -|d2e2 d5d2 f3d2 f7b3 d2b3 f6e6 e2d3 e6b3|2220|gj
0ez13|8/pp4p1/7p/2Pk2r1/1P2p1P1/P2pK2P/8/2R5 b - -|h6h5 c5c6 b7c6 c1c5 d5e6 c5g5|2221|iqA
0Oib2|6r1/ppq2p1k/8/5b2/1B1NP1r1/8/P4Rp1/R2Q2K1 w - -|f2f5 c7h2 g1h2 g2g1q d1g1 g4h4|2221|cmnpy
0DJ8X|1r3rk1/p5bp/2ppb1p1/8/2P2q2/3QN3/PP2PP1P/1RB2RK1 w - -|b2b3 g7e5 e3g4 f4g4|2221|uy
0edxs|r4rk1/pQ3ppq/2pPb2p/2P1pn1N/8/2P1B3/P1B1KP1P/6R1 b - -|a8b8 h5f6 g8h8 f6h7|2221|hy
1FrVQ|3q1k1r/2p2Ppp/Q4n2/2n5/1r1b4/2N2B2/PP2PP1P/R1B1K2R w KQ -|a6c6 b4b6 c6a8 d8a8 f3a8 c7c6|2221|v
0sgM3|2rq1r2/pp4nQ/3Nbkp1/4p1p1/1n2P3/1N3P2/PPP5/2KR1B1R w - -|d6c8 b4a2 c1b1 d8d1 b1a2 d1c2|2222|o
1CVGx|8/p4p1k/1p2pr1p/8/6R1/4PP1Q/P3RK1b/7q w - -|g4g2 h2g1 f2g3 f6f3 g3f3 h1h3|2222|op
0NncB|5rk1/p4pp1/3Q3p/4p3/4q3/7P/PPr2P2/K2R2R1 b - -|e4e2 g1g7 g8g7 d1g1 g7h7 d6f8|2222|mop
0aEgm|8/1b6/1P4kp/4K3/5P2/6P1/8/8 b - -|b7h1 e5e6 h1e4 g3g4|2222|vB
0bhjs|4rrk1/6b1/p3p1B1/1p4Np/2n2p1P/1Q3P2/PP3q2/1K1RR3 w - -|g5e6 c4d2 d1d2 f2e1 d2d1 e1e6|2222|go
0j8z8|R7/5p1k/1p4pp/3p4/3Pb3/6q1/4Q3/4RK2 w - -|e2f2 g3h3 f1g1 h3h1|2222|b
0KBHn|8/ppp2k2/8/3r1pP1/P4K2/2P5/1P6/4R3 w - -|e1e5 d5e5 f4e5 f7g6 e5f4 c7c5|2222|vA
0NrSv|2R5/3r2pk/4Np1p/1p2nK2/2p5/r6P/P5P1/8 b - -|a3a2 e6f8 h7g8 f8g6 d7d8 c8d8 g8f7 d8f8|2223|cgj
0402R|7k/p6p/1p1rrp2/3P4/2P1b3/1P2R1P1/P4p1P/K4R2 b - -|e4g2 d5e6 g2f1 e6e7 f1c4 e7e8q|2223|n
19IFT|2rqrnk1/pb2bp2/1p2P2Q/3p4/3P4/3B1N1P/P4PP1/R4RK1 b - -|f7e6 f3e5 e7f6 d3h7 f8h7 h6g6 f6g7 g6f7 g8h8 e5g6|2223|cgmuy
14Kht|r1b5/1p2Q2p/p1P5/3p2k1/8/2q5/P2NKP1P/8 b - -|c3f6 d2f3 g5g6 f3h4 f6h4 e7h4|2224|ht
1NRh3|5rk1/p6p/1pN2q2/3R4/4n1p1/P3Q3/1P2Rr1P/6K1 w - -|e3e4 f2f1 g1g2 f1g1 g2g1 f6f1|2224|cmp
00fxc|4r2k/1pQ2p2/p4N1p/5P2/1P6/P1Pn1K2/4r3/6R1 w - -|c7f7 e8e3 f3g4 d3e5 g4h5 e2h2|2225|cgy
0Pe8U|6k1/2Q5/3prqp1/p1p2r1p/2Pb4/1P3P2/P2B3P/2R2R1K b - -|f5f3 c7c8 g8h7 c8b7 e6e7 b7f3|2225|y
1LOM0|8/8/8/p3kpp1/Pp6/1P1K2PP/8/8 w - -|h3h4 g5h4 g3h4 e5f4 d3d4 f4g4|2225|z
1bFD1|4r2k/pp2P1pp/2p2p2/7q/1PBr4/P7/Q4P1P/2R1R1K1 w - -|c4f7 h5g4 g1h1 g4f3|2226|y
00uL7|4r1k1/p2Qqpp1/1bp5/5p1p/1P5P/8/PBP2PP1/3R2K1 w - -|d7c6 b6f2 g1f2 e7e3 f2f1 e3e2 f1g1 e2d1|2226|gmp
0LcBc|8/8/P1k5/K4p1p/4p3/7P/5PP1/8 w - -|g2g3 h5h4 a6a7 c6b7 a5b4 e4e3 a7a8q b7a8 f2e3 h4g3|2226|z
1Ycmt|2r2rk1/ppq2pp1/2n1p2p/3p3n/3P3N/P1PB3P/1PQ2PP1/R3R1K1 b - -|c6d4 c2d1 h5f4 c3d4 f4d3 d1d3|2226|r
1Kifu|r5k1/4bQp1/q3p2p/3pN3/p2P4/4P2P/P4PPB/2n4K b - -|g8h8 e5g6 h8h7 h2e5 e7f6 e5f6|2226|ghq
03prJ|r1b2rk1/pp4p1/1nn3N1/3p1P1Q/1q6/1N4P1/PP3P1P/4RK1R b - -|f8f5 e1e8 f5f8 e8f8|2227|y
0xpVJ|8/Q5k1/4bp1p/6p1/6P1/3B2qP/6P1/7K b - -|g7f8 a7a3 f8f7 d3g6 f7g6 a3g3|2227|jy
0WkkZ|5k2/R7/5K2/4P3/6p1/8/8/6r1 b - -|f8e8 a7a8 e8d7 e5e6 d7d6 a8d8|2227|yA
1caD2|5bk1/Q7/3p2p1/2pPp1q1/2N1P3/3P1Prp/1P3RB1/R5K1 w - -|a7d7 g3g2 g1f1 g2f2 f1f2 g5g2 f2e1 h3h2|2227|npy
0bzxk|8/8/p1p1kp1p/P1P3pP/4PPK1/8/8/8 w - -|e4e5 f6f5 g4f3 g5g4 f3e3 e6d5 e5e6 d5e6|2227|z
1ebjC|2k4r/ppp4p/5Rpn/4n3/PQ6/BPN1q3/2r3PP/R6K b - -|e3c3 f6f8 h8f8 b4f8 c8d7 f8e7 d7c6 e7e6|2227|cg
0BdCZ|3r2k1/1p2q1p1/5p1Q/4p3/3pP3/pP3P2/K3N3/6R1 w - -|e2g3 g7h6 g3f5 g8f8 f5e7 f8e7|2228|f
1VrRw|8/p4p2/4k1pp/8/1P2KP1P/P7/8/8 b - -|f7f6 f4f5 g6f5 e4f4|2228|z
0rhuW|r4rk1/p1pb1ppp/5q2/1p1P4/1PQ2Bn1/P1N3K1/6PP/R4BNR w - -|c4d3 g7g5 d3d2 g5f4 d2f4 f6c3|2229|y
0rChm|7R/pN1rk1p1/5bp1/2P5/3n4/PQ1p1q2/1P3P2/1R3K2 w - -|b1e1 f3e2 e1e2 d3e2 f1e1 d4b3|2229|mn
1dHM7|8/pp2Q3/5pp1/8/4p1k1/1P1r4/P2r2PK/7R w - -|e7f6 d3h3 h2g1 d2d1 g1f2 e4e3 f2e2 d1d2 e2e1 h3h1|2229|hC
0aR3G|2krr3/pp4pQ/1qn5/8/5B1b/1PP5/P4PPP/RN2R1K1 w - -|e1f1 b6f2 f1f2 d8d1 f2f1 d1f1 g1f1 e8e1|2230|cmpy
0cM3H|5rk1/ppp2rb1/3p2pp/8/4n3/1P1P2PP/PBqNQ1K1/1RR5 w - -|d3e4 f7f2 g2g1 c2c1 b1c1 f2e2 b2g7 g8g7|2230|g
0H51i|r5q1/pp1k4/3bb1n1/1N2n1B1/4P3/3p2Q1/PP4PP/2R4K b - -|e5c4 g3d6 c4d6 c1c7 d7e8 b5d6 e8f8 g5h6|2230|moy
1d1yR|R7/5pk1/6p1/7p/p7/PbB2PP1/4r2P/6K1 b - -|g7h6 f3f4 f7f6 c3f6|2230|u
15yRM|6k1/pp3ppp/8/8/3Q2n1/3K1qP1/PPP5/3R4 w - -|d3c4 f3d1 d4d1 g4e3 c4d4 e3d1|2231|gmp
1fcIL|6rk/p4p2/2q2p1p/4p1r1/4R3/2PQ1P2/P5PP/1R4K1 w - -|b1b2 c6b6 b2b6 g5g2 g1f1 g2g1 f1e2 g8g2 e2e3 g1e1|2231|mo
0iiIs|7k/pp4pB/2p5/7Q/8/1P4PK/P4q1P/5r2 b - -|f2f6 h7d3 f6h6 h5h6 g7h6 d3f1|2231|j
0IZXZ|r1bq1rk1/p3nppp/1bpp4/8/2P1N3/3B2Q1/PP3PPP/R1B1K2R b KQ -|d6d5 e4f6 g8h8 g3h4 h7h6 c1h6|2231|hy
0fDXj|4r3/3R1p1k/Q1p2qpp/2P5/1P6/P7/5PPP/4rRK1 w - -|d7d6 f6a1 g2g3 e1f1 a6f1 e8e1 f1e1 a1e1|2231|h
1NkEy|3r1r1k/p1p3pp/2B1Q3/2b5/3qN3/3n4/PPP3PP/R1B1KR2 w Q -|c2d3 f8f1 e1f1 d4d3 f1e1 d3d1|2232|cpry
0rGip|8/8/6R1/8/5p2/4k2P/r7/5K2 w - -|h3h4 a2a1 f1g2 f4f3 g2h2 f3f2|2232|nyA
0SgkP|8/p3r2p/1p4p1/8/2B1k2P/2PR1nP1/P4K2/8 b - -|f3e5 d3d4 e4f5 d4f4|2232|b
012LI|6k1/p4p1p/4bp2/1p2p3/3r4/KP1nQPN1/P5B1/8 w - -|g2f1 d4a4 b3a4 b5b4|2232|bm
1HS2H|2r1r3/4p1kp/2p2pp1/3p4/pP1P1QN1/2P5/q4PPP/4R1K1 b - -|a2c2 e1e7 e8e7 f4f6 g7g8 g4h6|2233|cgm
0sv0k|8/1k6/6p1/7p/5PP1/8/5K2/8 b - -|b7c7 f4f5 c7d7 f5g6 d7e6 g4h5|2234|kz
0IZcR|r3q3/2p1Prk1/pp6/2n1P3/5ppN/4b3/PPQ3PP/R4R1K b - -|e8e7 c2g6 g7f8 g6h6 f8g8 h4g6 f7h7 g6e7|2234|y
1Prjx|6r1/4R1bk/p5p1/5b1p/P7/B1qp1Q2/5PPP/1R4K1 w - -|a3b2 c3c2 f3d1 d3d2 d1c2 f5c2|2235|n
0cilo|2r1k3/2qp4/4p1p1/3pP1N1/1Q3P2/Pbr5/1KPR2P1/2R5 w - -|c1h1 c3c2 b2b3 c7c3 b4c3 c8c3 b3b4 c3c4 b4a5 c2d2|2235|m
0ZciT|8/8/8/3kp3/4R3/5PK1/8/3r4 w - -|g3g4 d1d4 e4d4 e5d4 g4g3 d5c4|2235|vA
0zj2h|1r2r1k1/p1Q1nppp/5nq1/3Pp3/2P5/2P1BP2/P3BP1P/2KR3R w - -|h1g1 b8b1 c1d2 b1b2 d2e1 g6g1|2236|sy
0e4EY|r2r2k1/2Q2bp1/5p2/p1B5/7R/2q3P1/P4PK1/1R6 b - -|a8c8 h4h8 g8h8 c7f7 c3c2 b1h1|2236|mo
1gKXb|3r4/5k2/p2p2R1/1p3P2/3PPB2/P1p2K2/1n6/8 w - -|g6d6 d8d6 f4d6 b2d3 f3e2 c3c2 d6f4 d3f4|2236|nu
1MoDB|rnb4r/4qk1p/p3pbp1/1ppN4/6Q1/1B1P4/PPP2PPP/4RRK1 b - -|e7d6 d5f6 f7f6 g4f3 f6g7 f3a8|2236|gp
0VrXf|2NB2k1/1p3p1p/p1bP2p1/P7/3b4/6PP/5P2/5K2 b - -|f7f5 c8e7 g8f7 e7c6 b7c6 d8b6 d4f6 d6d7|2238|n
0eOK9|r1r4k/q4p1p/3R1NPP/4p2p/4PP2/8/1P2K3/6Q1 b - -|c8c2 e2d3 a7g1 g6g7 g1g7 h6g7|2238|mnv
1AJ7y|1n6/2k1bppb/p3p2p/1pP1P3/KP2NP2/4BBP1/7P/8 w - -|a4a5 e7d8 c5c6 c7c6 e3b6 d8b6|2238|cju
1WmBF|r1b2k1r/pp1nqp1N/3Np1p1/3pn3/3p1Q2/8/PPP2PP1/2KR1B1R b - -|f8g7 f4h6 g7g8 d6e8 f7f6 h7f6 e7f6 e8f6|2238|u
1DOWO|r1b2rk1/pp2ppbp/1q1p2p1/2nP4/4PP2/2N4P/PPB1NnP1/1RBQK2R w K -|e1f2 c5e4 f2f3 b6f2 f3e4 c8f5|2239|cjm
1S8yG|8/5p2/p1k1p1p1/1pp1P2p/2P1KP2/7P/PP4P1/8 w - -|b2b3 b5c4 b3c4 c6b6 a2a3 b6a5 e4f3 a5a4|2239|z
1m7Gf|2k5/pp3p2/2pQp1q1/2P5/3P1Pn1/8/PP2N1RK/8 w - -|h2h1 g6h7 h1g1 h7b1 e2c1 b1c1|2239|cy
0qTNV|8/6p1/R1P1k2p/P6P/3r2P1/2pKp3/8/8 w - -|d3d4 e3e2 c6c7 e6d7 a6c6 d7c8 c6e6 c3c2 e6e2 c2c1q|2239|nvA
1EA2s|k2r4/1pQ5/p4bp1/3pnp2/R2Np3/1P2P2P/3q1PP1/2R3K1 w - -|c1c2 d2d1 g1h2 e5g4 h2g3 f6e5 c7e5 g4e5|2239|g
1Nemq|r3r1k1/2pqbp2/pp1p1nnQ/3Pp1N1/PP2P3/6N1/2P1RPPP/R5K1 b - -|e8c8 g3h5 f6h5 h6h7 g8f8 h7f7|2239|cm
1U7Fb|7R/5K2/8/4r3/7k/4r1p1/8/6R1 b - -|e5h5 g1h1 h4g4 h1h5|2240|A
1Thr9|6k1/R3Rp2/1p1Kb2p/6pP/8/P5r1/8/8 b - -|g3b3 e7e8 g8g7 e8e6 b3d3 d6c6|2240|h
1PSah|1r4k1/2r2ppp/Bn2p3/2bn4/8/P1B1P3/5PPP/RNR3K1 w - -|c3e5 c5d6 c1c7 d6e5|2240|m
1ICLE|r2Rq2k/2P5/7p/5p2/1p6/2b5/b1P3PP/3R3K b - -|a2f7 d8a8 e8a8 d1d8 a8d8 c7d8q|2240|ghnqy
0ruQT|r1r3k1/5p2/bqp1p1pQ/pp2P1Pn/4P3/2P2N1R/PP4PB/7K b - -|b6f2 h3h5 g6h5 g5g6 f2f1 h2g1 f7g6 h6g6|2240|my
1cVT7|r5k1/5pp1/1pPqp2p/1Q1n4/2NP4/p5P1/5PP1/2R3K1 b - -|d6b4 b5b4 d5b4 c4b6 a8f8 c6c7|2241|n
1g2IW|5r2/pp4kp/3Q2p1/4p3/2P5/1P2pq1r/P4PRP/5R1K b - -|e3f2 f1f2 f3f2 g2f2 f8f2 d6d7 f2f7 d7h3|2241|g
0Xzjo|r2qkb1r/ppp3pp/5n2/n2Bpb2/8/2NP4/PPP3PP/R1BQK1NR w KQkq -|d1e2 f6d5 e2e5 d8e7 e5e7 d5e7|2241|h
0utCN|r1bq1rk1/1pp2pp1/p2p2np/4p1b1/P2PP3/1BP1NQPP/1P3P2/R1B1R1K1 b - -|c8h3 f3h5 d8d7 h5g6 g8h8 g6h5|2241|h
0waxl|R1k2r2/2p3b1/1p4pp/1N2p3/8/1P6/1Pr2PKP/R7 b - -|c8b7 a1a7 b7c6 a8f8 g7f8 a7c7 c6b5 c7c2|2241|i
0Didw|8/8/8/3k3p/4pPp1/pP2K2P/P7/8 w - -|h3g4 h5h4 g4g5 h4h3 g5g6 d5e6|2242|uvz
0HIfF|7k/p1r2rp1/1p2p1Qp/1P1p1p1R/4qP2/4b2R/P1P3PP/7K b - -|e3c5 h5h6 g7h6 h3h6 f7h7 g6e8 h8g7 h6g6|2242|cmy
0wT9q|8/3R4/2p5/4k3/2r4P/3p4/P7/5K2 b - -|c4d4 d7d4 e5d4 f1e1 d3d2 e1d2|2242|A
0cHTR|8/8/2p1kpp1/2P1P2p/4KP1P/8/8/8 w - -|e4d4 f6e5 f4e5 e6f5|2243|z
03JWQ|2r3k1/4ppbp/6p1/2B1P3/3P4/6P1/4bqBP/Q3R2K w - -|c5e7 e2f3 e1g1 c8c2 a1f1 f2f1 g1f1 f3g2|2243|hu
1J12v|8/7p/2p5/2k2p2/P4P2/4K2P/8/8 w - -|e3d3 c5b4 h3h4 c6c5|2243|vz
0DmeC|4rr2/3q1kp1/pb1p1Np1/1p6/1PPp3Q/P7/8/5R1K b - -|g7f6 h4h7 f7e6 f1e1 e6f5 h7d7|2243|o
1gVD7|6K1/4kp2/6p1/6P1/5P2/8/8/8 b - -|e7e6 g8f8 f7f6 f8g7 f6g5 f4g5 e6f5 g7h6|2243|wz
0gKqm|Q7/pp1kP1pp/2pP1p2/8/8/4q1K1/PP5P/R7 w - -|g3g4 h7h5 g4f5 e3d3 f5f4 g7g5|2243|c
1mjIh|1Q4r1/1p1k1p1B/pq2r3/3p4/3P3P/1P6/P4KP1/1R6 w - -|h7g8 b6d4 f2g3 e6g6 g3h2 d4h4 h2g1 h4d4|2244|o
06AG5|8/8/PP1b3R/3k4/b7/6p1/6K1/8 b - -|a4b5 h6h5 d5c4 h5b5 c4b5 a6a7 b5a6 a7a8q|2244|mn
1EWie|r4rk1/pp1q1ppp/3p1b1B/2pP4/2n1NP2/6QP/PPP3P1/R3R1K1 b - -|f6b2 h6g7 b2g7 e4f6 g8h8 f6d7|2244|hmy
0oaSB|1k6/Rp5p/p3b1p1/P7/2N1p3/1P1rB3/6PP/2K5 w - -|e3b6 e6c4 b3c4 e4e3 c1c2 e3e2 c2d3 e2e1q|2244|n
0Yn8j|rnbk2nr/ppp2Qpp/8/4b3/2Bqp3/8/PPP2PPP/RNB2RK1 b - -|g8h6 c1g5 e5f6 f7g7|2244|h
0nMN4|r1b2r1k/ppp3pB/3b2Qp/2n5/8/5N2/PqPB1PPP/1R3RK1 b - -|b2a2 d2c3 a2f7 g6h6 d6f4 h6h4 f7f6 c3f6|2244|h
14OzI|6k1/pQr2ppp/6q1/3PP3/4pR2/2r5/P5PP/5RK1 w - -|f4f7 g6f7 f1f7 c3c1 g1f2 c7f7 b7f7 g8f7|2244|gmr
0OecO|8/5p2/4r3/2pk4/R4pp1/PpKP4/1P4PP/8 w - -|c3b3 e6f6 a4e4 f4f3 g2f3 g4f3|2244|uA
12uqp|4r1k1/1pp3pp/p3Pr2/3P1p2/5Qbq/2NB4/PPP5/4RRK1 w - -|e6e7 f6g6 e1e6 g4f3 e6g6 h4f4|2245|jsuy
13NJp|r3k2N/ppp3pp/2nb1n2/3p4/3qp3/6Pb/PPPNBP1P/R1BQ1RK1 w q -|f1e1 d4f2 g1f2 d6c5|2245|bmpy
0Bbjj|6k1/5p2/6pp/ppq1p3/2p1Q1PP/P1P2P1K/1P5B/1B1r1n2 b - -|c5f2 e4a8 d1d8 a8d8 g8h7 b1g6 h7g6 d8g8|2245|py
0GZ3L|3r2k1/r5b1/1R6/5R2/2p1p3/1pP1P3/1P3PP1/1NK5 w - -|b6b5 a7d7 b5d5 d7d5 f5d5 d8d5|2245|u
01JlU|4r2r/p4pk1/1pp3p1/6q1/2BP2P1/6Q1/PP2N1R1/6K1 w - -|g3c7 g5e3 g2f2 h8h1 g1h1 e3f2 c7f7 f2f7|2245|oy
0KIEt|3r3k/pB4rp/1p6/2P1Q3/2p5/4PP2/PP3q1P/R2K3R w - -|b7d5 f2f3 d1c2 d8d5 e5e8 g7g8|2245|h
0eluA|8/8/8/1B3R2/P2kp1PP/3p4/r4P2/3K4 w - -|f2f3 a2a1 d1d2 e4e3|2245|b
0Pfb0|4r3/1b2r1kp/p2p1pp1/1pp1q3/4P3/PP1B3P/2PQRPP1/4R1K1 w - -|f2f3 c5c4 b3c4 b5c4 d3c4 e5c5 g1h1 c5c4|2245|g
1TK02|8/8/3q1kNp/3p1ppP/3P4/2r3n1/4QP2/4R1K1 w - -|f2g3 d6g3 g1h1 g3h3 e2h2 h3f3 h1g1 f3g4 h2g2 c3g3 g2g3 g4g3|2245|hqy
1C4wG|2n2rk1/1pBqbpp1/p5b1/3P2Pp/7P/P7/1PP1N2Q/2KR3R w - -|e2f4 d7c7 f4g6 e7d6 h2e2 f7g6|2246|r
1eiCU|8/3k1p2/p5p1/8/2p3PP/8/P1pK2P1/8 b - -|d7d6 h4h5 c2c1q d2c1 g6h5 g4h5 d6e5 g2g4|2246|vz
1UvFe|8/2q2p1p/1p4pk/p3Qp2/2P2P1K/6PP/8/8 b - -|c7c4 g3g4 f5g4 h3g4 f7f6 e5f6 c4f4 f6f4|2247|C
1by6Z|rnb3r1/p4pk1/2pQ2p1/q5P1/3pP3/1PN2B2/PP6/R3K2R b KQ -|d4c3 h1h7 g7h7 d6h2 c8h3 h2h3 h7g7 h3h6|2248|cmp
0KJqo|6k1/ppp2ppp/1r3q1P/3p4/5P2/P3rBQ1/1PP3P1/2KRR3 w - -|c2c3 e3c3 c1b1 c3c1 b1c1 f6b2|2248|cjmp
0U2Qi|8/8/6p1/p4k1p/P4P2/5KP1/8/8 w - -|f3g2 f5g4 g2f2 h5h4 g3h4 g4f4 h4h5 g6h5|2248|owz
1hX7Y|5rk1/5p1p/1RP3pQ/4p3/6P1/4P3/6PK/3q4 b - -|d1g4 c6c7 g4d7 h6f8 g8f8 b6b8 f8e7 c7c8q d7c8 b8c8|2248|mnp
1LcIq|8/6pp/p1p2p2/1PP2k2/P1P2P1P/4K3/8/5b2 b - -|a6b5 a4a5 b5b4 a5a6 b4b3 e3d2 b3b2 d2c2|2248|uB
18cJo|3q4/7k/p3Qpp1/1pB4p/1P2p2P/P3PbP1/3r1P2/4R1K1 b - -|d2f2 e6f7 h7h8 c5d4 f2g2 g1f1 g2h2 d4f6 d8f6 f7f6|2249|g
1KSLC|8/5p1p/p5p1/P2k4/3Pp3/4KP1P/6P1/8 b - -|f7f5 f3e4 f5e4 h3h4 h7h6 g2g4|2250|uvwz
0Bnat|6k1/p7/1p1p3p/1p2p3/1P3rqp/2PPQbP1/P4PRK/R7 w - -|a1g1 h4h3 g3f4 h3g2 e3f3 g4f3|2250|ln
0hKsx|3r3r/p1k2pp1/2pb1n1p/n4q2/3P4/2P1B3/PP2BpPP/RN1Q1K1R w - -|b1d2 f6d5 e3f2 d5e3|2250|h
0UyLJ|6k1/1Q3p1p/p3p1p1/8/P2P3b/3NP3/1P4Pq/5K2 w - -|d3e5 h2h1 f1e2 h1e1 e2d3 e1d1 d3c4 d1c2 c4b4 c2b2|2251|s
0hAvt|8/4kpp1/7p/P7/2N2PK1/1P1r3P/6P1/8 b - -|d3b3 a5a6 b3b4 a6a7 b4a4 c4b6 a4a7 b6c8 e7f6 c8a7|2251|gn
1ZUWi|1r4k1/2n1qppp/pr2p3/Q3P3/8/3B4/5PPP/2R1R1K1 b - -|c7b5 a5b6 b8b6 c1c8 e7f8 d3h7 g8h7 c8f8|2251|hm
1lf5j|3r3k/Bp5p/8/1P6/P7/3np1P1/4r2P/3R1RK1 w - -|f1f3 e2d2 d1b1 e3e2|2251|n
1BI1J|8/5p2/6p1/8/7P/5kP1/2K2P2/8 w - -|c2d3 f7f5 d3d4 f3f2 d4e5 f2g3|2252|uz
066yl|r7/1p1kn1Q1/p2Np2p/3pP3/3P4/4q3/P5PP/5R1K b - -|e3d4 d6f5 d4c5 f5e7 c5e7 f1f7|2252|h
06cPX|5bk1/4rp1p/p2p1Qp1/1p1P4/8/2P1q3/PP4PP/1B3R1K w - -|f6d6 e3f2 b1d3 e7e1|2252|hq
0CMCY|2kr3r/1pp1q1b1/p2p1n1p/1N1Pp1p1/2B1PpbP/Q7/PPPB2P1/2K1R2R b - -|a6b5 a3a8 c8d7 c4b5 c7c6 b5c6 b7c6 a8c6|2253|crt
0g4xF|6k1/5pp1/7p/2r1p3/P1B5/q1PQP1P1/5P1P/6K1 b - -|a3a4 d3d8 g8h7 c4f7 a4d1 d8d1|2253|o
0fwC8|r5r1/1pp1nN1k/1p2pp1B/7Q/4P3/2Pq3P/PP4P1/R5K1 b - -|g8g2 g1g2 d3e4 g2h2|2254|v
1Z6Ry|3k2r1/2p5/1p4q1/3Q1prp/PP1p4/8/2P1R1P1/4R1K1 b - -|g6d6 e2e8 g8e8 d5a8 d8d7 a8e8|2254|chm
08FYT|1B6/8/8/1p1k4/6K1/8/2n3P1/8 w - -|g4f4 b5b4 b8e5 c2d4 f4e3 d5e5|2255|u
0k71V|2r3k1/5ppp/2K5/q2P4/2Q3P1/3P3P/2P5/4R2R w - -|c6d6 a5d8 d6e5 d8f6 e5e4 c8e8|2255|c
1KwpJ|8/pR3Qpk/2p1p2p/8/3q1n2/7P/5PP1/6K1 w - -|b7d7 d4a1 g1h2 f4e2 f7g7 a1g7 d7g7 h7g7|2255|u
0xwVa|5rk1/4q2p/8/2Pp2p1/3Pn3/p4QN1/P6P/3R2K1 w - -|f3g4 e4f2 g3f5 f8f5 g4f5 f2d1|2256|g
0ygrw|8/6k1/R4p1P/6r1/5KP1/8/8/8 b - -|g7h6 a6f6 g5g6 f4f5 g6f6 f5f6|2256|A
0V8Jc|r6r/3k1ppp/p3p3/3p4/1Q2P3/N1P4b/PP1K1P1P/R2R3q b - -|h1f3 b4b7 d7d6 a3c4 d5c4 e4e5 d6e5 b7f3|2256|jm
1Xj5T|2nrk3/p2bRr1p/1pp3q1/2Q5/5P2/B1P4P/P5P1/4R2K b - -|f7e7 e1e7 e8f8 e7e8 f8e8 c5f8|2256|cjpy
1mDxf|8/8/8/3k2pp/2p5/2K2PPP/8/8 w - -|f3f4 h5h4 g3g4 g5f4 g4g5 f4f3 g5g6 d5e6 g6g7 e6f7 g7g8q f7g8|2256|z
1RYqR|1rr4k/6p1/p4b1p/3R4/2B1n1q1/P2Q1NP1/KP5P/1R6 w - -|f3e5 f6e5 d5e5 e4f2 d3e2 g4c4 e2c4 c8c4|2257|j
1FeK4|7r/n6r/2Pk2p1/1P1N1pp1/3qp3/1Q3P2/P5P1/R4RK1 w - -|d5e3 h7h1 g1f2 d4d2 f2g3 h8h3 g2h3 d2h2|2257|cm
03uRJ|3r1r2/p5k1/2p4R/1pp2pK1/4N3/8/PPP5/7R b - -|f5e4 h6g6 g7f7 h1h7 f7e8 g6e6|2257|cyA
0HLAQ|3r1rk1/pbp1qppp/1p2p3/4b3/2PB2Q1/5P1N/PP2KP1P/3R2R1 b - -|e5f6 g4g7 f6g7 g1g7 g8h8 g7g8 h8g8 d1g1 e7g5 g1g5|2257|cjmpy
0Mwki|8/p1R2ppp/2p2r2/r7/3P4/P1Pk3P/R4KP1/8 w - -|f2e1 a5f5 a2d2 d3c3|2257|uA
0NrM2|8/p6k/1p2q3/7p/1P3Q1P/8/6P1/7K b - -|e6g4 f4g4 h5g4 b4b5|2257|vC
0K90R|q6r/5pkp/r3p1P1/1Q1p2P1/2nP4/PpN2P2/1P6/1K1R3R w - -|h1h7 h8h7 g6h7 a6a3 b2a3 c4a3 b1b2 a3b5|2258|gm
0MMzd|8/p3rk2/6p1/3p4/2PBpPq1/1Q3bPr/P4R1P/4R1K1 w - -|c4d5 h3g3 h2g3 g4g3 g1f1 g3h3 f2g2 h3g2|2258|cm
0Ngid|6k1/8/p3q3/1pQ1n1B1/2Pp4/PP1P2P1/5P2/6K1 w - -|f2f4 e5f3 g1f1 e6e1 f1g2 e1e2 g2h3 f3g1 h3h4 e2h2 h4g4 h2h3|2258|cy
0Hx2I|2r3k1/pp4p1/4pq1p/3pnr2/5P2/6P1/PP1NQ2P/R4R1K b - -|e5c4 g3g4 f5f4 f1f4 f6f4 e2e6 g8h7 e6c8|2258|g
0rtaZ|r4b1r/1p4pp/p1p3k1/4p3/2QnP3/6P1/PPPP4/R1B1K3 w Q -|d2d3 b7b5 c4c3 f8b4 c3b4 d4c2 e1d2 c2b4|2258|ghmopy
0Pliq|6r1/1p1R1QBk/p1q3pp/8/4p3/2P4P/PP3p2/6K1 w - -|g1g2 e4e3 g2h2 c6d7 f7d7 g8g7|2258|j
1OyzQ|2r4r/pBP2ppk/4pq2/3p3p/4b1nP/5N2/P2N1nP1/R1Q1R1K1 b - -|f2d3 d2e4 d5e4 b7e4 g7g6 e4d3|2259|gt
05iL1|2kr4/p1p2pQp/1pP1p3/PP4r1/7q/7P/5PP1/R4RK1 w - -|g7f7 h4h3 g2g3 g5h5 f7h5 h3h5 a5b6 c7b6|2259|h
0lgEc|8/4k2p/4p3/4K3/6P1/5P2/8/8 b - -|e7f7 g4g5 f7e7 f3f4 e7d7 e5f6 d7d6 f6g7|2260|uwz
026QC|2r5/R7/1p5p/1kq1pr2/1N1p4/P2P1p2/1PP4P/2K2Q2 b - -|c8c7 a3a4 b5b4 f1e1 c5c3 b2c3|2260|m
1QB0Z|8/p7/P7/7p/6kP/2K5/8/8 w - -|c3d2 g4h4 d2e2 h4g3 e2f1 g3f3|2260|vz
1lnNS|5k2/4pp2/8/1pp1PPp1/4P1P1/1P1K4/8/8 w - -|e5e6 f7e6 f5e6 f8e8 e4e5 e8d8|2260|vz
1UXGB|3rq3/3rN1kp/p3Q3/2P1B3/1P6/P3p3/6PP/6K1 b - -|g7f8 e6h6 f8e7 h6f6|2260|bm
0UpEI|r1b5/p1qp4/4n1kN/1p2PN1p/8/P2B1R2/1PP3P1/2K5 b - -|e6g5 f5d6 g6h6 f3f6 h6g7 d6e8|2261|jm
1lQz8|3k4/p2rb1q1/1pQ1R3/3p2r1/1P6/5PPp/P6P/4R2K b - -|d7c7 e6d6 e7d6 c6e8|2261|bm
1DKap|6qk/rb2r1pp/2Bp1pQ1/3PpP1R/2p1P1R1/7P/6P1/6K1 b - -|a7a8 g4h4 h7h6 h5h6 g7h6 g6f6 g8g7 h4h6 h8g8 h6g6|2261|ghmou
11XX4|rnbq1b1r/pkp3pp/1p2pn2/P7/3NpQ2/2P5/1P1P2PP/R1B1KB1R b KQ -|b8a6 f1a6 b7a6 f4f1 a6b7 a5a6 b7b8 d4c6|2261|cp
0oPkU|1r4k1/QPq3bp/6p1/4p3/6P1/4PK1P/7B/1R6 w - -|h2g1 b8f8 f3g3 e5e4 g3g2 c7c2 g2h1 c2b1|2261|gj
0Ioyv|8/4k3/1p2r1p1/1p4P1/1P6/P3p2R/4K3/8 w - -|h3e3 e7d6 e2f2 e6e3|2262|A
1Rtoz|r4knR/pp2pp2/2pr4/8/8/2P2B2/1P2KP2/6R1 b - -|d6e6 f3e4 e6g6 e4g6|2262|v
02ouU|2kr2nr/1pp1q2p/p2b2p1/1N1P1b2/2BPp3/Q7/PB3PPP/4R1K1 b - -|a6b5 a3a8 c8d7 c4b5 c7c6 b5c6 b7c6 a8c6|2263|crt
0PSj5|6k1/5p2/RP1pb2p/3r4/3b2p1/6Pn/4B1PP/1R2N1K1 w - -|g1h1 h3f2 h1g1 f2e4 g1h1 e4g3 h2g3 d5h5|2263|cjm
0M6Zo|r1b2rk1/pp1ppp2/3b2pp/8/3B4/2P1Q1Pq/P3BP1P/3RR1K1 b - -|b7b6 e3e4 a8b8 e2g4 c8b7 g4h3 b7e4 e1e4|2263|l
0V54m|rn3rk1/6pp/p3pN2/8/1b6/8/Pq1N1PPP/R2Q1RK1 b - -|f8f6 d2c4 b2c3 a1c1 c3c1 d1c1|2263|l
118Ro|8/3k4/pP4p1/2K1pp1p/8/7P/5PP1/8 b - -|a6a5 c5b5 a5a4 b5a4 e5e4 a4b5|2263|vz
1lVAr|r5k1/pp1q2pp/4b3/2b5/3nB3/3Q2P1/PPN4P/R1B3K1 w - -|e4h7 g8h8 c1e3 d4c2|2264|v
0V6jW|8/2R3KP/8/p2r4/8/k7/8/8 b - -|d5g5 g7h6 g5g3 c7c5 g3h3 c5h5 h3h5 h6h5|2264|vA
0B5xF|8/8/3k4/1pp2Kp1/6P1/PP6/8/8 b - -|c5c4 b3c4 b5c4 f5e4 d6c5 e4e3|2265|vz
1h2iX|r2r4/4R2k/6q1/6p1/1n6/p2Q4/Rb4PP/7K b - -|h7h6 d3h3 g6h5 e7e6 h6g7 h3h5 d8d1 h5d1|2265|o
1HPgG|rn3rk1/pbp1qppp/1p6/4N3/3Pp3/P3P3/1P3PPP/2RQKB1R b K -|f7f6 f1c4 g8h8 e5g6 h7g6 d1g4 f8f7 g4g6|2265|my
1SdiK|4R3/p2r1pb1/2p3p1/3n2k1/6P1/2P3K1/PP3R2/8 b - -|d5f6 e8e5 g5h6 g4g5 h6h7 g5f6|2266|g
0hTxl|r1bqr1n1/ppp1nQbk/6pp/4N1P1/5p2/2P1P2P/PPBN1P2/R3K2R b KQ -|f4e3 f7g6 e7g6 c2g6 h7h8 e5f7|2266|cgm
0O3GZ|4Q3/k1p3r1/p1R5/1p3p1p/1P4r1/1P4P1/1P2pq1P/6RK b - -|g4e4 c6a6 a7a6 e8c6 a6a7 g1a1 a7b8 a1a8|2267|cmp
0pOyt|2rr4/4k3/p3pQ2/1p1bP3/8/P6P/1q3PP1/3RR1K1 b - -|e7d7 d1d5 e6d5 e5e6 d7d6 f6b2|2267|jm
1f8Ce|2r2b1r/2k2pp1/1q1p3p/3n1N2/pP1P1nQ1/P7/5PPP/2R1R1K1 b - -|c7b8 c1c8 b8c8 f5e7 c8b7 g4c8 b7a7 e7c6 b6c6 c8c6|2267|jpy
1XUmB|5rk1/1p3P2/2p5/p1n4P/P1q5/8/1B2r3/1K1Q3R b - -|f8f7 d1d8 f7f8 h1g1 g8f7 g1g7|2267|y
1GJRX|r6N/pppkqBpp/3p1n2/2b5/3nP1b1/8/PPP2PPP/RNBQ1RK1 w - -|f2f3 d4f3 g1h1 f3h2|2267|jy
10FxS|3r2k1/pQ3pp1/4n3/1B6/3PP2p/2P2q1P/P4P2/5RRK w - -|g1g2 e6f4 f1g1 f3h3 g2h2 h3f3|2268|y
0kT08|4Q3/r1q1bRpk/2p4p/1pPp4/1P1PpN1P/4PnP1/5K2/2B5 b - -|c7d7 f7g7 h7g7 f4h5 g7h7 e8f7 h7h8 f7g7|2268|cmp
1UEhj|r1b4k/pp3q1p/2p5/3pNnQ1/7p/6P1/PPP4P/4R2K b - -|f7g7 g5d8 g7g8 d8f6 f5g7 e5f7 g8f7 f6f7|2268|y
0LNXg|8/1p5k/1p4p1/1Pp2pP1/2P2P1P/7K/8/8 b - -|h7h8 h4h5 h8h7 h5g6 h7g7 h3g3|2269|vyz
09m48|rn2k2r/1p2ppb1/p1p4p/4P2P/2P1Nqp1/P7/1P2Q1P1/1K1R2NR b kq -|g7e5 d1f1 f4f1 e2f1|2269|l
0nK6N|2r4k/5P2/6K1/8/p7/7P/2p5/2R5 w - -|h3h4 c8c6 g6f5 h8g7 f5e4 a4a3|2269|A
0yyEO|8/6p1/1p1kp1p1/1pp5/1P1PpP1P/1P1rP3/2K1R1P1/8 w - -|e2d2 c5c4 b3c4 b5c4|2270|A
1ETI8|8/8/2k4p/p7/P2K3P/8/8/8 b - -|c6d6 h4h5 d6c6 d4c4|2271|uvwz
1OtL7|8/8/6R1/4k1P1/5r1P/5r2/6K1/8 b - -|f4g4 g2f3 g4h4 g6f6 h4h3 f3g4|2271|uA
07iyz|8/p4k2/N6p/8/1P3pp1/2R5/P1P2rP1/7K w - -|a6c5 f2f1 h1h2 g4g3 h2h3 h6h5 h3h4 f7g6 c3g3 f4g3|2271|u
1IcuC|r4n2/2p1rk2/bp1p2p1/p2P1p2/2PN1P1Q/8/PPB3q1/1K1RR3 b - -|a8e8 e1g1 g2g1 d1g1|2272|l
11WvJ|2R5/1p3kpp/p2p2r1/1b1Pnp1q/1P1Qp3/P3P1PP/1B3PB1/6K1 w - -|d4b6 h5d1 g1h2 e5g4 h3g4 g6h6 g2h3 h6h3 h2h3 d1h1|2272|cmpy
17Fl4|2R2r1k/6np/1P4p1/3P4/8/6PP/2Q4K/5q2 b - -|g7e6 d5e6 f8c8 c2c8|2273|f
1BCxC|1Q3bk1/4R3/p1b3p1/6N1/8/8/P1q3PP/7K w - -|g5f3 c6f3 g2f3 c2c1 h1g2 c1g5 g2f1 g5e7|2273|g
1Npwu|8/5pk1/7p/3pP3/p1p2K2/2P2P1P/PP6/8 w - -|f4f5 d5d4 c3d4 a4a3 b2a3 c4c3 f5e4 c3c2|2273|mnz
0gGN8|r1bq1rk1/pppp1pp1/1n5p/2b1P3/2Bp2Q1/1P6/PBPP1PPP/RN3RK1 w - -|b2d4 d7d5 e5e6 c5d4|2273|r
0VcWh|1b1rr3/1p3kpp/p3pnb1/8/2PB2P1/2N2P2/PP2BK1P/3R3R w - -|h2h4 d8d4 h4h5 g6c2 d1d4 b8a7 f2e1 a7d4 e1d2 d4c3|2273|hm
0sQZg|2Rr1k2/pp1P2pp/8/1P1Q4/P3p1qr/5pP1/5P2/5RK1 b - -|f8e7 d5e5 e7f7 e5e8 d8e8 d7e8q|2273|ny
0sz6L|6k1/7p/8/2p2p2/3b1Q2/1P1P1KPq/6N1/8 w - -|b3b4 h3h5 g3g4 h5h3 f3e2 h3g2|2274|o
1BBJR|3r3k/p5p1/1pR3Bp/8/1P1B4/5NbP/r5P1/6K1 w - -|g6f7 a2a1 d4a1 d8d1 f3e1 d1e1|2274|cm
1kIJH|2r3k1/pb3pp1/3N1n1p/1pq1p3/5Q2/P2BPP2/1P4PP/3R2K1 w - -|d6b7 c5c1 d1c1 c8c1 g1f2 e5f4|2274|m
0ZT7w|7r/p2nbk1p/1r6/3p4/Q2PqP2/2P3B1/PP4PP/2KR3R w - -|a4d7 b6b2 c1b2 h8b8 b2a1 e4c2 d7d5 f7f8 d5f5 c2f5|2275|mp
0k8xC|r3qrk1/1p3pB1/p2p4/b2N1Q1p/4P1nP/8/PPP3P1/2KR4 b - -|e8e6 f5g5 e6g6 d5e7 g8g7 e7g6 f7g6 g5a5|2275|g
0Ra0S|8/8/p1p1p3/P1P1Pk2/3P1P2/1p2K3/8/8 w - -|e3d2 f5e4 d2c3 b3b2 c3b2 e4d4|2276|noz
03Qjb|4r2k/1R3pp1/1p1p1n1p/1P1P1Pn1/P4Q2/1B5r/2P3P1/6K1 w - -|b7b6 e8e1 g1f2 h3h1 b6b8 h8h7|2276|uv
01A5W|4r1k1/pp3p2/3p1Ppq/5P2/4r3/6RP/PP3Q2/6RK b - -|e4e2 g3g6 f7g6 f6f7 g8f7 f5g6 f7e7 f2e2|2278|jmnprs
0KReq|8/6p1/5p1p/8/4kPK1/8/6PP/8 w - -|g2g3 g7g6 f4f5 h6h5 g4h4 e4f5|2278|ouz
1LmHK|rnbq1bnr/pppk2p1/3p3p/3Q4/P1BpP3/3P4/1PP2PPP/RNB1K2R b KQ -|a7a5 d5f5 d7c6 f5b5|2278|b
1D7uY|8/p4r1k/1p6/2p3Q1/7K/2P3Rp/PP3q2/8 b - -|f7f4 h4h3 f2f1 g3g2 f1h1 h3g3 f4f7 g2h2 h1h2 g3h2|2278|gy
16jgc|3Q4/p7/P7/6p1/7P/8/4kPK1/5q2 w - -|g2g3 f1g1 g3h3 g5g4|2278|bC
1PHKx|8/1p6/p3N2p/7R/3pk3/3rp3/6PK/8 b - -|e3e2 e6c5 e4e3 h5h3 e3d2 c5d3|2279|g
0qccl|1qr1r1k1/pb3pp1/1p2pnp1/4N3/2PP4/7Q/PB3PPP/1BR3K1 b - -|b8d6 h3h8 g8h8 e5f7 h8h7 f7d6|2279|gmop
141jt|8/5K2/6pk/5p2/4p2p/4P2P/5PP1/8 w - -|g2g3 h4g3 f2g3 g6g5 f7e6 f5f4|2279|uz
1R06V|r3r1k1/pnp2p2/1b4p1/8/8/2BB1P2/P1P2P2/5K1R b - -|f7f5 d3c4 g8f8 c3f6 e8e1 f1e1|2279|u
04T3f|2Q5/pp6/5K2/1P6/7q/4k3/P7/8 w - -|f6e5 h4f4 e5d5 f4d4 d5e6 d4g4 e6e7 g4c8|2280|iC
0u4wI|8/8/4k3/p1p3p1/2P1p3/PPK5/6P1/8 w - -|b3b4 c5b4 a3b4 a5a4|2280|vz
1iuoF|8/4pk2/7P/3p1PK1/6R1/8/8/7r w - -|g4h4 h1h4 g5h4 f7g8 h4g5 g8h7 g5f4 h7h6|2280|A
0qPNj|8/8/pp2pkp1/2p4p/PPP2P1P/3K4/8/8 b - -|f6f5 a4a5 b6a5 b4b5 a6b5 c4b5|2280|z
1VpJJ|8/8/3P1k2/4p1p1/1r4P1/5K2/3R4/8 b - -|b4f4 f3e3 f4d4 d2d4 e5d4 e3d4|2280|vA
1aKKB|8/8/8/5kp1/4p3/7P/2P5/2K5 w - -|c2c3 f5f4 c1d2 f4f3 d2e1 f3e3 c3c4 e3d4 e1d2 d4c4 d2e3 c4d5|2281|vz
1VBui|8/1p2k3/2p5/p1PpK3/PP1P4/3r4/1R6/8 b - -|d3a3 b4a5 a3e3 e5f5|2281|A
0lpRI|4rrk1/p4R2/1b4pp/4B3/1P1pP1Q1/P7/2q3PP/R6K b - -|f8f7 g4g6 g8f8 g6h6 f8e7 h6d6|2283|cy
1WXSk|r3r2k/1R4Rp/8/p2n4/2pP4/8/2q3PP/5Q1K b - -|d5e3 g7g8 e8g8 f1f6 g8g7 f6g7|2283|cm
0TuFv|8/p1RPk3/7P/8/1p4P1/2prpK2/8/8 b - -|d3d7 c7d7 e7d7 f3e3 b4b3 e3d3 c3c2 d3d2|2283|A
0AGXK|6k1/1b3pp1/p2Q1q1p/1p1ppN2/2r1P3/P4P1P/1P4P1/3R2K1 b - -|d5e4 f5e7 g8h7 d6d8 c4c8 e7c8|2283|u
1A0j0|4Rk2/ppR5/3P2pp/q7/8/PQ2PrPb/1P5P/6K1 b - -|f8e8 b3g8 f3f8 c7e7 e8d8 g8f8|2284|coy
0q8TO|6k1/pp3pbp/6p1/2nN2P1/5Q1P/4P3/1PPK1P2/q6R b - -|a1h1 f4b8 g7f8 d5e7 g8g7 b8e5 f7f6 e5f6|2284|cgh
0bVpz|2r2b1k/5p1p/2q2p2/p2bp3/6Q1/2P1N1PB/P4P1P/R5K1 b - -|c6c3 g4c8 c3a1 h3f1|2285|hv
0LWV1|5r2/pp5R/8/2p2p2/P1Ppp1n1/1P2PkP1/3PN3/5K2 b - -|d4e3 e2g1 f3g3 g1e2 g3f3 h7h3|2285|c
00P81|6k1/5p2/4p2p/3pPP2/1R5P/7r/2B5/2b2K2 b - -|h3c3 b4b8 g8h7 f5e6 c3c2 e6e7|2285|jmn
1jkAh|2rq1rk1/pp1bbppp/1n2pn2/4N1B1/3P4/1BN5/PP2QPPP/R3R1K1 b - -|d7c6 e5f7 f8f7 e2e6 c6e8 e6e7 d8e7 e1e7|2286|hjk
00lex|8/8/1p6/p1p2kPp/P6P/5K2/8/8 b - -|b6b5 a4b5 a5a4 b5b6 a4a3 b6b7 a3a2 b7b8q a2a1q b8c8 f5g6 c8g8|2286|nz
1jyw2|rn2k1nr/p1pp1ppp/1p2p3/5q2/2BPb2N/P1P1B3/3Q1PPP/R3K2R b KQkq -|f5g4 c4e2 g4h4 e3g5 h4g5 d2g5|2287|lm
0ucRB|7k/Q3p2p/p2p1p2/1p1P1Pn1/1q4B1/1P4KP/P1P5/8 w - -|a7e7 g5e4 g3f4 b4d2 f4e4 d2e1 e4d3 e1e7|2288|im
0qQAP|6k1/pp3pp1/1qp1pn1p/4Qb2/7r/P2P1B1P/1PP2PP1/1R2R1K1 w - -|g1h2 b6f2 e5g3 h4h3 g3h3 f5h3|2288|h
0blkl|8/2Q2ppk/4p3/p6q/1bNPp2p/1P2P1P1/5P1P/6K1 w - -|c7f4 h5d1 g1g2 h4h3 g2h3 d1f1|2288|p
19Yn5|r1b5/ppp1k1Qp/3pr3/2P4q/8/2N3P1/PP4KP/4R3 b - -|h5f7 c3d5 e7e8 d5c7 f7c7 e1e6 c8e6 g7c7|2288|go
0UTcr|8/8/2p1k1p1/8/p2P1BP1/b1PK4/8/8 b - -|a3d6 f4d6 e6d6 c3c4 d6c7 d3c3|2288|uvB
0rlfe|r1b1B2k/pp2q2p/2pbn2P/3p1P2/3p4/2N1P2P/PP4Q1/R4RK1 b - -|d4c3 f5e6 c8e6 f1f7 e7f8 f7f8|2289|qy
1kVN3|4r1k1/R2b1pbp/1p1Pp1p1/2qp2P1/3p1Q2/3P1P2/5N1P/4B1K1 b - -|e8d8 f2g4 e6e5 g4f6 g7f6 f4f6|2289|uy
19QId|r6r/2pb1pk1/p1np4/1p1N1Pp1/3PP3/PB5R/1P4P1/3R2K1 b - -|c6a5 f5f6 g7g6 d5e7 g6f6 d1f1 f6e7 f1f7 e7d8 h3h8|2290|ms
1HliJ|5rk1/p5pp/1p1npr2/3b2q1/2p5/2P2P1P/PPB1N1PK/2RQR3 w - -|e2g3 f6f3 g2f3 f8f3 d1f3 d5f3|2290|m
1QeWC|8/6p1/7k/1pK5/1P4R1/p1P3P1/4r3/8 w - -|c5b5 e2e5 b5c6 a3a2 g4h4 e5h5|2290|nA
1KgBi|8/5p2/3b1K2/1k3P2/6P1/8/8/8 b - -|b5c6 f6f7 d6f4 f7e6 c6c5 f5f6|2290|B
114dd|3N2k1/6p1/1Pp2p2/2P5/p2P4/7P/r4PPK/8 b - -|a2b2 d4d5 a4a3 d5c6 a3a2 c6c7|2290|n
0soor|2k5/n1p1n2p/p2r4/P2p1p2/3P4/1QPB1p1b/5Pr1/4R1RK w - -|g1g2 h3g2 h1h2 f5f4|2291|vy
0AbZT|5k2/8/4K3/p3PPp1/P7/2b4P/8/8 b - -|f8e8 f5f6 c3b4 e6f5 e8d7 e5e6|2291|B
0EaPE|2rqk2r/p2n1ppp/1p2p3/2b1N3/2Q2B2/8/PP3PPP/2KR3R w k -|d1d7 d8d7 e5d7 c5e3 f4e3 c8c4|2292|hjm
12kUF|8/6pp/8/p5PP/2k1K3/Pp6/1P6/8 w - -|h5h6 g7h6 g5h6 a5a4|2293|vwz
1T3Iw|r1b1k2r/pp1q1pp1/5b1p/4B3/8/5Q2/PPP3PP/4RRK1 b kq -|f6e5 e1e5 e8f8 e5d5 d7e8 d5d8|2294|h
0Nf9S|6k1/5p2/2b1pP1p/1pP3pP/3KP3/1R4PB/2P5/4r3 w - -|e4e5 g5g4 h3g4 e1e4 d4d3 e4g4|2294|g
1IW0I|5qk1/3r1p2/b3pQpP/P5R1/4P3/1N3P2/r5P1/2R4K w - -|b3c5 f8h6 h1g1 a2g2 g5g2 h6c1 g1h2 c1c5|2294|g
1ITJL|6Q1/8/4kp2/p3p3/8/2p3P1/5PK1/2q5 b - -|e6f5 g3g4 f5f4 g8g6 c1c2 g6c2|2294|C
0nPE6|5rk1/pp3r2/4Q3/6p1/3P4/P3B3/1Pq3PP/4R1K1 w - -|e1f1 c2e4 f1f7 e4e6 f7f8 g8f8|2295|g
11zbL|7r/7P/8/1p3p2/2k5/p7/3K1PP1/1R6 w - -|b1h1 a3a2 d2c2 h8h7|2295|nA
1XnQ0|r1b2rk1/ppp2ppp/2pb2n1/4P3/N4P1q/3B4/PPP3PP/R1BQ1RK1 b - -|g6e5 g2g3 h4h3 f4e5|2296|r
0Di7Q|8/8/5p2/p1r3k1/1p2Rp2/1P3P1P/1P3KP1/8 w - -|e4c4 c5c4 b3c4 a5a4 h3h4 g5f5 f2e2 a4a3 b2a3 b4a3|2296|uA
1FWXX|8/k1q2p1p/pp2p1p1/4P3/1PPQ4/P6P/6P1/1K6 b - -|a6a5 b4a5 c7c5 a5b6 a7b6 d4d6 c5d6 e5d6 b6c6 c4c5|2297|hpvC
0epXI|5r1k/p2n2p1/4Q3/1q6/1B1P4/P1P5/1K3r1P/3R3R w - -|b2b3 d7b6 e6h3 h8g8|2297|hu
0wMnF|r5k1/1p3pp1/7p/1B1p4/3N1R2/3Qr2q/8/1R4K1 w - -|d3f1 e3g3 g1f2 h3h2 f2e1 g3g1|2297|hy
0ENcl|8/7p/8/3k1bPP/8/2p1K3/4B3/8 w - -|e2d3 c3c2 d3c2 f5c2 g5g6 h7h6|2299|ntvB
1R1Ho|6k1/6p1/3K4/3pR1pP/p3p3/Pb6/8/8 w - -|e5g5 d5d4 d6e5 d4d3|2299|u
0zNQF|4r1k1/p1p2ppp/2p2q2/2b5/8/2nN4/PPQ2PPP/R1B1N1K1 w - -|c2c3 c5f2 g1h1 f2d4|2299|y
1S8DS|6R1/3k3p/8/8/8/3p3P/P4PPK/2r5 w - -|g8g4 c1c6 g4d4 c6d6 d4d3 d6d3|2300|uvA
0cA4n|rnb1r1k1/pp1p1ppp/3b1qn1/2pP3Q/4N3/3B4/PPP2PPP/R1B1K1NR w KQ -|c1e3 e8e4 d3e4 f6b2 a1d1 b2b4 c2c3 b4e4|2300|g
1dhI6|5R2/p1R1Q1pk/1p2b2p/4q3/4P3/P2rB3/6PP/6K1 w - -|e3h6 e5d4 g1f1 d3d1 f1e2 d4d3 e2f2 d1f1|2301|c
13QwE|7k/1pp1q1pP/p1b5/8/1P2p3/P5Q1/8/K5R1 b - -|h8h7 g1h1 h7g8 g3b3 e7f7 h1h8 g8h8 b3f7|2301|o
0BE7Y|3Q1Bk1/1p6/p2p2b1/3P1p2/2P5/1PR2r1P/1P4PK/4q3 b - -|f3c3 f8d6 e1e8 d8e8 g6e8 b2c3|2301|jy
1YGTZ|2kr1b1r/2p2p2/2P1pn1p/p5p1/Np6/1P1P2BP/1P1K1PP1/R6R b - -|f8d6 a4c5 d6c5 a1a5 f6d7 c6d7|2301|jmn
0TWnc|5rk1/pp6/6Rp/q3B1p1/4n3/2P5/P4PPP/3R2K1 b - -|g8h7 g6g7 h7h8 g7g5 a5e5 g5e5|2302|j
1Z8fW|8/5Rpp/2pkr3/8/1P1p4/6P1/P4PP1/5K2 w - -|f7f8 d6d5 f8d8 d5c4|2302|vA
1S6ZG|2kr4/ppqbb2p/2p1P3/6r1/2NPQ3/2P4P/PP4P1/R1B3K1 b - -|d7e8 c1f4 e8g6 e4e3 c7f4 e3f4|2303|glu
0vsAX|2k4r/pp3Pp1/8/8/2NN1bp1/2P5/PP3P1r/R4RK1 w - -|f2f3 h2h1 g1f2 h8h2 f2e1 f4g3 e1d1 h1f1|2303|coy
0BsKy|6r1/2P5/p7/1p6/1P6/P1KR2p1/7k/8 w - -|d3d2 g3g2 c3d4 g8c8 d4c5 c8c7|2303|nvA
0W8iZ|1k6/8/P7/3K4/7p/4B1p1/6Pb/8 b - -|h4h3 e3f4 b8a7 g2h3|2303|B
0jbFz|8/pBP3q1/1pRkb3/3N1p2/3P2p1/P2KP1P1/r7/8 b - -|d6d5 c6b6|2304|aj
1lAbr|r3k3/pp4p1/4p3/4n3/3q4/5p2/PPPPB1RK/R1B1Q3 w q -|e2b5 e8f7 e1f2 e5g4 h2g3 g4f2|2304|gvy
0DVty|8/8/8/p1k3pp/3p4/P2K1PPP/8/8 w - -|h3h4 g5h4 g3h4 a5a4 f3f4 c5d5|2304|uvwz
1OGJ9|r4rk1/ppp4p/2n5/2p1p3/2P4q/1P1P1Pp1/PB1QP3/5KRB b - -|h4h2 d2g5 g8f7 h1g2 f8g8 g5f5|2304|u
1WQe4|r5k1/pR3bpp/4p3/3pP3/2pP4/4q1PB/7P/5Q1K b - -|a8f8 f1f7 f8f7 b7b8 f7f8 h3e6 g8h8 b8f8|2305|cdmo
1KIRW|2r3k1/1p2Qpbp/pq4p1/5p2/3P4/1PP5/P5PP/2B1R1K1 b - -|c8c3 e7e8 g7f8 e8f8 g8f8 c1h6 f8g8 e1e8|2305|cmp
0jZ8Z|8/2pk1p2/2Rp4/P1pP2P1/2n3K1/8/8/8 w - -|a5a6 c4e5 g4f5 e5c6 f5f6 c5c4 d5c6 d7c6 a6a7 c6b7|2305|gu
0KeNi|rn1qr1k1/pp3ppp/8/3nN3/5P2/2P5/P3Q1PP/R1B2RK1 w - -|f1d1 d5c3 d1d8 c3e2 g1f2 e8d8|2305|g
1EzC2|1r6/5q1R/p4k1Q/2pP4/3nPp2/5P2/1p5P/3K4 b - -|f7g6 h6f4 g6f5 e4e5 f6g6 f4h6|2305|cghy
0cSR3|8/8/8/P7/5k2/2R2pp1/1PP1r2P/6K1 w - -|h2g3 f4g3 g1f1 e2h2 f1e1 g3g2 e1d2 f3f2|2305|nA
1Ou2X|r1bqk2r/1p2bp2/1nn1p3/3pP1N1/5PRp/p7/3PB1PP/BN1Q1RK1 b kq -|c8d7 g5f7 e8f7 d1c2|2306|mx
0f9O8|r2qk1nr/pbp2ppp/1pnbp3/6N1/5P2/2NBB3/PPP3PP/R2Q1RK1 b kq -|h7h6 d1h5 d8e7 g5f7 g8f6 f7d6|2306|jx
11XNh|8/5k2/p6p/1p1P1pp1/3KpP2/6P1/PP4P1/8 b - -|f7e7 f4g5 h6g5 g3g4 e4e3 d4e3|2306|z
0BGXb|3r4/1pp3Q1/2qkpr2/7P/3p1P2/2P1P1P1/3K4/R6R w - -|g7f6 c6c3 d2e2 d4d3 e2f3 c3f6|2306|j
0qzI4|8/2p3pp/2p5/2k5/ppP4P/1PnK1P2/P5P1/2N5 b - -|c3a2 c1a2 a4b3 a2c1 b3b2 c1b3|2306|B
14WgF|2r1k1r1/3pnp2/p2RpQp1/1p2P2p/4BP2/8/PqP3PP/4R2K b - -|e7f5 d6d7 e8d7 f6f7 f5e7 e1d1|2306|mop
0N5vw|3r2k1/1p2qppp/4p1b1/p1R1Q3/Pb1N4/1P2P2P/1B3PP1/3R2K1 b - -|e7c5 e5g7 g8g7 d4f5 g7g8 d1d8 c5f8 f5h6|2306|chjmpy
0FKdx|8/6p1/p4k1p/2P1np2/P1N5/7P/5KP1/8 w - -|c4e5 f6e5 f2e3 g7g5 c5c6 e5d6 h3h4 d6c6|2306|u
0A13C|4r1k1/pp3ppp/8/3B4/8/Q1Pn2P1/P3qP1P/5RK1 b - -|d3f2 d5f7 g8h8 f1f2|2306|r
1Ds8H|2r4k/6p1/1p5p/3R4/P3q3/Q6P/6P1/6K1 w - -|a3d3 c8c1 g1f2 c1c2 d3c2 e4c2|2307|t
1K0p0|1r3rk1/8/1q2pn1R/3pp1B1/4P3/b4P2/PN1Q3R/1K6 b - -|a3b2 h6g6 g8f7 g6f6 f7e8 f6f8 e8f8 h2h8 f8f7 h8b8|2307|py
1DaXS|8/5p1p/1Bnk2p1/1p6/P1p1K3/1P3P2/6PP/8 w - -|a4b5 c4b3 e4d3 c6b4 d3c3 b4d5 c3b3 d5b6|2307|g
1AI2w|rn3rk1/p1p1nppp/1p1p1q2/4P3/2B2P2/1P1Q4/P5PP/R4RK1 b - -|d6e5 f4e5 f6e5 f1f7 e5a1 f7f1 g8h8 f1a1|2308|jm
0TBF1|1r3rk1/p4ppp/b1p1p3/3pP3/3P2R1/6R1/q1PB2PP/3Q2K1 b - -|b8b1 g4g7 g8h8 d2c1 a6e2 d1d2 b1c1 d2c1|2308|qu
1Oluv|8/1p3pp1/pn1kb2p/3p3P/3P2P1/PP1B1P2/5K2/2B5 b - -|d6c6 c1h6 g7h6 g4g5 h6g5 h5h6|2308|m
1AuCB|2k4r/2q5/1p1bP1p1/pP1p1pPr/2pP1B1P/2P3K1/5Q2/6RR b - -|h5h4 h1h4 h8h4 g3h4 d6f4 e6e7|2308|n
0B1lF|r5k1/pbR3pp/q2r4/3pN3/3Q4/1P3BP1/5P1P/6K1 b - -|a6b6 d4b6 d6b6 c7b7 b6b7 f3d5 g8f8 d5b7|2309|gkp
1A65G|r3q2k/6p1/5P2/1p1Q4/p1pP3p/2P2R2/7P/7K b - -|g7g6 f6f7 e8e1 h1g2 e1d2 f3f2|2309|n
1dl72|r1bq3r/1ppp1pk1/p1n2Pn1/2b1P1pQ/4P3/2N5/PPP3P1/R1B1KB1R b KQ -|g7g8 h5g6 f7g6 f1c4 d7d5 e5d6 c8e6 c4e6 g8f8 h1h8|2309|cjmy
0b4tG|8/5p2/4k3/ppp1P1p1/4K1Pp/PPP4P/8/8 w - -|c3c4 b5c4 b3c4 a5a4 e4d3 e6e5|2309|uwz
10wbo|5k2/2P1b2p/3p4/1Q2q2p/1P2PP2/6K1/6PP/8 b - -|e7h4 g3h3 e5b5 c7c8q h4d8 c8d8|2309|nvy
0jJ0t|8/5p1B/5p1P/2bk4/6P1/1r4B1/6K1/8 b - -|c5e3 h7e4 d5e4 h6h7|2309|mn
0bpcj|4r1k1/p2R4/1p2r1p1/2p4p/8/1q4P1/3R2KP/5Q2 b - -|e6e1 f1f6 e8e2 d2e2 e1e2 g2f1 b3b1 f1e2 b1b5 d7d3|2309|pv
0bD74|5k2/pq3p2/1p2p1p1/2p1P3/5PP1/2PQ3P/1P5K/8 b - -|b7c6 d3d6 c6d6 e5d6 f8e8 h3h4 e8d7 h4h5 d7d6 h5h6|2309|uC
0t6A7|r4rk1/pp2nppp/2nqp3/1B1pN2P/3P2P1/2N2b2/PPP5/R2QK2R w KQ -|d1f3 c6d4 f3f4 d6e5 f4e5 d4f3 e1f2 f3e5|2309|gmpy
1gMTV|5r2/pR3pk1/5qp1/2bB4/2P1Qp2/7P/P4PP1/6K1 w - -|e4e6 f6a1 g1h2 c5f2 b7f7 g7h6 f7h7 h6h7 e6e7 a1g7|2310|o
1LD6L|8/5np1/3N1pk1/6Pp/5K1P/8/8/8 w - -|d6f7 g6f7 f4f5 g7g6 f5f4 f6f5|2311|v
0Z08E|2kr3r/bppq1pp1/p1n5/3N2p1/6P1/2PQ3P/PP3PB1/2KRR3 b - -|h8e8 d5b6 c7b6 d3d7 d8d7 e1e8|2311|j
12RNF|5rk1/2p2pp1/2Np3p/1P1Pp3/2P1Pb2/5P2/6KP/5R2 b - -|f8a8 c4c5 f4e3 b5b6 c7b6 c5d6|2311|o
18iqs|6k1/Q4p1p/6p1/2pq4/3b4/P7/1r3PPP/R3R1K1 w - -|a1d1 b2f2 a7b8 g8g7 b8e5 d5e5 e1e5 f2d2 g1f1 d2d1|2312|j
0xub8|8/8/3k4/1pp2bp1/8/1P2K1P1/3N3P/8 w - -|d2e4 f5e4 e3e4 g5g4|2312|v
1MwRY|8/1p2n3/4K1k1/1PP5/8/8/8/8 b - -|e7c8 b5b6 c8b6 c5b6|2312|B
11bE9|8/1R6/2P5/1P6/5pp1/5k2/7r/4K3 w - -|c6c7 f3e3 e1d1 e3d3 d1c1 h2c2|2312|A
0ls0G|r2q1b1r/pp1k2p1/n3p1P1/1Q1pPn1p/5N1P/5P2/PPP5/R1B1K2R b KQ -|d7e7 f4d5 e6d5 c1g5 e7e6 g5d8|2313|imq
0VgzM|8/8/5k2/4p3/7K/6P1/8/8 w - -|h4h5 e5e4 h5g4 f6e5 g4h3 e5d4|2313|uvz
0hI7L|7k/2p1r2b/p1Qp1R1p/1p1Br3/Pq6/6NP/6PK/8 b - -|b4d4 c6a8 e7e8 f6f8 h7g8 f8g8|2313|y
1HAct|8/1p3k2/2P2p2/P1Q2np1/1P6/3N1KqP/8/8 w - -|f3e4 g3g2 e4f5 g2f3 d3f4 f3f4|2313|cm
0F3PE|8/kp1RQ3/pr1p1P2/2q5/2P5/1P1p4/1P3P2/1K6 w - -|e7e3 d3d2 b1c2 c5f5 c2d2 f5d7|2313|gn
1Pmk9|8/2p5/p5p1/1p1k3p/1P4PP/P1PK4/8/8 w - -|g4h5 g6h5 d3e3 d5e5|2313|vz
0taCe|3r1r1k/1p3Pp1/p6p/7Q/7R/6RP/q5PK/8 b - -|f8f7 g3g7 f7g7 h5h6 h8g8 h6h8 g8f7 h4f4|2314|km
0yLvo|2kr3r/ppp2pp1/2n3qp/1B2p3/4n2B/2P2N1b/PPQ3P1/R4RK1 w - -|b5c6 d8d2 c6d7 c8b8 c2d2 e4d2|2314|hv
1W1Hk|2r2rk1/ppq2p1p/4p1p1/1P1p1P2/2nN3Q/P7/2P3PP/4RR1K b - -|e6f5 d4f5 g6f5 h4g5 g8h8 g5f6|2314|my
1Fa2b|7k/5p2/5NpP/1pb1p1P1/p1p1P1q1/P1P3K1/1P3P2/8 w - -|g3g4 c5a3 b2a3 b5b4 a3b4 a4a3 f6d7 a3a2|2315|mn
101sZ|Q7/1p1k4/2pn4/8/3q1P2/7P/P1p1KP2/R1B2B2 w - -|a8a3 d4d1 e2e3 d6f5 e3e4 d1d5|2315|c
1Cgzk|2rR4/1p4kp/p4ppq/1bP5/1P1Q1P2/P4pP1/5P1P/3R3K w - -|d8c8 h6h3 d1g1 b5f1 d4d7 h3d7 g1f1 d7c8|2315|u
1YG19|8/7k/2p1p3/p2P1pKP/P1P5/8/8/8 b - -|c6d5 c4c5 d5d4 g5f4|2316|uz
0B04i|rn1q1rk1/4bppp/4p3/pN1nR3/P2N4/5Q2/1P1B1PPP/4R1K1 b - -|b8d7 e5d5 e6d5 d4c6|2316|m
1lr0m|2kr4/pb1r3p/1pp3p1/4q3/4N3/P6Q/1PP3PP/3R1RK1 b - -|e5e4 d1d7 d8d7 f1f8 c8c7 h3g3 d7d6 f8f7 c7c8 g3d6 e4e3 f7f2|2316|ovy
18GOP|8/5p1k/R1p1rBp1/1r4P1/8/P6P/b1P5/2KR4 w - -|c2c3 e6e2 d1d2 e2e1|2317|u
1c9wd|r3k2r/pp2ppbp/2n1bnp1/q1Pp4/5B2/2N2N2/PPPQPPPP/1K1R1B1R w kq -|f3g5 d5d4 g5e6 f7e6 c3b5 a5b5|2317|l
16TjP|8/8/8/5k2/4p1R1/4Kp1P/1r3P2/8 w - -|g4g8 b2e2 e3d4 e2d2|2317|A
0Ksjw|6k1/8/6pp/6rP/2R1K1P1/2p5/2P5/8 w - -|h5g6 g5g4 e4d5 g4c4 d5c4 h6h5 c4d4 g8g7|2317|uA
1kNF2|2k5/pp6/3p2n1/2pPp3/2P1P1p1/2P2rPq/P2KQ1R1/3B4 b - -|f3g3 e2g4 g3g4 d1g4 h3g4 g2g4|2318|gm
07Oac|8/1r6/p1PBPk2/8/4p3/8/1P5P/7K b - -|b7b2 d6e5 f6e5 c6c7 b2c2 e6e7 c2c7 e7e8q|2318|mn
121AS|8/8/8/5p2/4kP2/6Kp/7P/8 w - -|g3h3 e4f3 h3h4 f3f4 h2h3 f4e3 h4g3 f5f4 g3g2 e3e2 h3h4 f4f3|2318|wyz
1bEYu|8/8/5kb1/7p/1p1K3P/1B6/1P6/8 b - -|f6f5 b3c2 f5f6 c2g6 f6g6 d4e5|2318|vB
0auss|8/5p2/2k1p2p/P5p1/1K6/6P1/5P2/8 b - -|e6e5 g3g4 e5e4 b4c4 e4e3 f2e3|2318|uz
1kehB|2r2r2/p4pk1/4qNp1/1p6/1n1Q4/1P4P1/P6P/2R2R1K b - -|c8c1 f6e8 g7h6 d4h4|2319|bj
0g35P|3r1k2/pp3p2/1n3B1N/8/2P3q1/1P4P1/P1Q1r2P/5RK1 w - -|f6d8 g4d4 g1h1 e2c2 d8e7 f8e8|2319|g
1avqw|r3k2r/pp2b1p1/2p1Q1p1/8/5B2/8/P1P3PP/qN3R1K b kq -|h8f8 e6g6 f8f7 g6f7 e8f7 f4e5 f7g8 e5a1|2320|jmxy
0Ctco|8/2Bk4/3p2b1/P1pPp3/1pP2pP1/1P5P/4K3/8 w - -|c7b8 g6c2 a5a6 c2b3 e2f3 b3c4 a6a7 c4d5|2320|B
0ARqh|8/1pr2p1k/2b2p2/p2n4/2R3R1/P6P/5PP1/7K b - -|c7e7 g4g3 d5f4 c4f4|2320|u
0Qrg1|r1b1k2r/1p1nb1pp/1qn1p3/p2pP1N1/1P1P4/P7/2B3PP/RNBQK2R b KQkq -|b6d4 d1h5 g7g6 c2g6 h7g6 h5g6 e8d8 g5e6|2320|cy
0B2Dr|8/8/2pR4/1p6/4pk2/2P2rp1/1P4K1/8 b - -|e4e3 d6d4 f4f5 g2f3|2320|oA
0c22f|8/2r2p1k/5R1P/6PK/8/p7/8/8 w - -|f6f3 c7a7 f3f1 a3a2 f1a1 a7a4|2321|nuvA
19N3m|8/5b2/B7/2k5/8/2p5/5PP1/5K2 w - -|a6d3 f7c4 f1e2 c3c2 d3c4 c2c1q|2321|hnB
11o4N|1r3k2/pp1R1pp1/7r/4qp2/5n1p/PQ5P/5PP1/2R2BK1 b - -|e5e6 b3b4 f8g8 b4f4 e6d7 f4b8|2321|g
1NqXe|1r2k2r/2p2ppp/p3pn2/1p6/1b5P/1PNP4/P1bK1PP1/R1B2B1R b k -|f6d5 c1b2 b8b6 a1c1 c2b3 a2b3|2321|lqu
0XHd1|8/6p1/p5kp/1p3p1P/1Pqp1Q2/P4P2/6P1/7K b - -|g6h5 g2g4 h5h4 g4f5 h4h5 f4g4|2322|cjC
1LDJJ|8/2p2p1p/1p2k3/5P2/1P2K2P/4P3/8/8 b - -|e6f6 b4b5 h7h6 e4f4 f6e7 f4e5 c7c6 b5c6|2322|uz
0zvss|5rk1/3R3p/p5b1/1p3qP1/2p1p3/2P1Q3/PP1KR1P1/8 w - -|e3a7 e4e3 a7e3 f5d7|2322|o
1mnCE|8/8/6p1/R7/P5kp/1rp5/6KB/8 w - -|h2e5 b3b2 g2f1 b2b1 f1e2 c3c2|2322|ny
041Ts|8/p7/2p2ppk/1q6/2nP2P1/2pR4/PP2Q3/1K6 w - -|d3h3 h6g5 b1c2 c4a3 b2a3 b5e2|2322|hjv
0PhM8|2r4k/1n2q1pp/p2pN3/5Q2/pPr2P2/2P1p2P/6P1/2R2RK1 b - -|c4c3 e6g5 g7g6 f5c8 c3c8 c1c8|2323|jt
0jzVX|8/8/2k5/2p1P3/p1K5/P7/8/8 b - -|c6b6 c4d5 c5c4 d5c4 b6c6 c4b4|2323|z
17ajk|8/6pk/2Q1p2p/8/P2p1P1P/3Pq1K1/1PP3P1/8 w - -|g3g4 h6h5 g4h5 e3g3 c6e6 g7g6 e6g6 g3g6|2324|cmC
0r8FD|3r4/p2B2r1/bp3R1p/3R4/6k1/6P1/PP3P1P/4K3 b - -|d8d7 f2f3 g4h3 e1f2 d7d5 f6h6 d5h5 h6h5|2324|cm
16F68|8/8/8/pppp1k1p/8/PPP1K1PP/8/8 b - -|a5a4 b3b4 c5c4 e3d4 f5e6 g3g4|2324|z
0sGau|r2qkr2/1Qp1bp1p/p3bp2/1p2n3/4N3/1BP4P/PP3PP1/R3R1K1 b q -|e6b3 b7c6 d8d7 c6a8|2324|o
0AXlA|8/8/6k1/pp1p4/2p2P1p/P1P2K1P/1P6/8 w - -|f3g4 d5d4 c3d4 b5b4|2324|z
1Y4TE|2R3k1/r4pp1/3bp3/p2q2P1/1p1p4/1P1Pn2P/4PQ2/5RK1 b - -|g8h7 f2h4 h7g6 f1f6 g7f6 h4h6 g6f5 h6f6|2325|cm
0KFi8|8/1pp5/4k3/PP6/4P2N/6p1/2K4b/8 b - -|e6e5 a5a6 b7a6 b5a6 g3g2 a6a7|2325|n
1OUY7|2r3k1/2r2p2/1q2p1p1/3pP3/3Nn1P1/2pQ3R/1P4PK/5R2 b - -|g8g7 d3e3 c8h8 d4f5 g6f5 e3b6|2325|j
0JGLw|5rrk/2p2pp1/2p4p/3pPQ2/2qP2R1/p1P2R2/PP4PP/1K6 w - -|g4h4 c4e2 f5c2 e2e1 c2c1 e1h4|2326|g
05Zte|6k1/6p1/7p/R6Q/4p3/q5PP/P4r2/6K1 b - -|a3b2 h5d5 f2f7 a5a8 g8h7 d5f7|2327|o
1aHfU|8/p7/4k3/2P2ppp/1P1K4/P5P1/5P2/8 w - -|b4b5 h5h4 g3h4 g5h4 d4e3 h4h3 e3f3 f5f4|2327|vz
12Bz1|5B2/3k4/2p3p1/P7/4P2p/1PPK2n1/8/8 w - -|d3e3 h4h3 a5a6 d7c8 f8d6 h3h2 d6g3 h2h1q|2327|n
0yzdv|r7/pp3p1k/5p2/5P1p/3pp3/PB1P1q2/1PP5/R2KQ3 w - -|e1e2 a8g8 e2f3 e4f3 d1d2 g8g2|2327|u
1adhU|r1b2rk1/ppp2p1p/3b4/3P4/3B3R/1QN2qP1/PP3P2/R5K1 b - -|d6g3 c3e4 f3b3 e4f6 g8g7 h4h7 g7g6 a2b3|2327|my
0xV1B|2r3k1/pbR1r3/1p4p1/3qp1Qp/1B1pRn2/P2P4/1P3PPP/6K1 w - -|c7e7 c8c1 b4e1 c1e1 e4e1 f4h3 g1f1 h3g5|2327|my
01JEA|5rkr/1QN5/4R3/p7/P1Pp4/1B1q3P/1P4P1/6K1 w - -|c4c5 f8f1 g1h2 h8h3 g2h3 f1f2 b7g2 f2g2 h2g2 d3b3|2328|m
02prq|5r2/1bq1k2Q/p3pr2/1p1n1pN1/5Pn1/8/PP4PP/3RRBK1 b - -|e7d6 e1e6 f6e6 h7c7 d6c7 g5e6 c7d7 e6f8|2328|ghp
1RUJJ|8/8/8/7k/6p1/P6p/5P1r/1R3K2 b - -|h2g2 b1b3 h5g5 a3a4 g5f4 a4a5|2328|uvA
0cUtJ|r5k1/5p1p/3pnQPP/2p1pP2/8/1p2Bq2/5P1K/8 b - -|h7g6 h6h7 g8h7 f5g6 f7g6 f6f3|2328|jnpr
1hoFG|2r2rk1/1R3pp1/p2bp1p1/6N1/2nPQ3/2q4P/5P2/2B1R1K1 b - -|c4d2 c1d2 c3d2 e4h4 d2g5 h4g5|2328|u
1T6Kk|8/r7/P6R/8/8/5K2/6p1/6k1 w - -|h6g6 g1f1 g6g2 a7f7 f3e4 f1g2|2328|oyA
1V6NX|8/8/8/6K1/7P/8/4n3/6k1 b - -|e2d4 g5f6 d4b3 h4h5 b3c5 h5h6|2329|uB
0Le3t|5rk1/5ppp/p1pb4/1p6/3Pr3/1BP1NbPq/PP1Q1P1P/R3R1K1 w - -|b3d1 h3h2 g1h2 e4h4 h2g1 h4h1|2329|chmpy
1mQj0|8/1b4pk/1n2Br1p/4RP2/1q1p4/6Q1/P1p3PP/4R2K w - -|e6g8 h7g8 e5e8 g8h7|2329|fv
0tJDp|5rr1/7k/p3p3/2PpN2b/3Ppq2/1QR3R1/5P2/6K1 w - -|g3g8 f4f2 g1h1 f8g8|2330|r
0tLC5|r1brq1k1/2p2pbp/5np1/p1B1p3/2Q1P3/1NP2N1P/PP3PP1/R4RK1 w - -|f1d1 d8d1 a1d1 c8a6 c4a6 a8a6|2330|l
1dhKy|2r3rk/ppp2QpB/3p4/4p3/1P4R1/P6P/6PK/2q5 b - -|h8h7 f7g6 h7h8 g4h4 c1h6 h4h6 g7h6 g6h6|2330|c
1fDAM|4kr2/p4p1p/n1N1p3/3p4/3P1Q2/2PRK3/2r2PPP/1q3B1R w - -|f4h4 b1e1 e3f4 c2f2 f4g4 f2f4 g4f4 e1h4|2330|jop
0grqH|r2qk2r/pb2ppbp/1p1p2p1/2n5/4N3/3BBN2/PPPQ1PPP/R3R1K1 b kq -|c5e4 d3e4 b7e4 e3d4 e7e5 e1e4|2330|hj
01YvD|3rr1k1/p4p2/2BBb1p1/4b2p/4P1qP/6P1/P2Q1P2/3R1RK1 w - -|f2f3 g4g3 d2g2 e5d6 g2g3 d6g3 c6e8 d8e8|2330|o
0IiwK|1k3b2/p7/3ppN2/PPp1pq2/2P2n2/4Q2P/5Pr1/R4R1K w - -|f6g4 g2g4 h3g4 f5g4 e3g3 g4h5|2330|y
1X7hx|r1b2rk1/pp6/2p1p1p1/5pR1/5qn1/1B3N2/PP2Q1PP/5RK1 b - -|g4h2 g5g6 g8h7 f3g5 h7g6 f1f4|2330|jy
0EXVS|6k1/1R6/8/5Bp1/8/5p1P/1p1r2PK/8 w - -|f5e4 f3f2 e4h7 g8f8|2330|n
1gDpz|4r1k1/p2r2pp/b4p2/B3n3/P7/2R5/1PP3PP/1NK1R3 w - -|c3c7 d7c7 a5c7 e5d3 c2d3 e8e1|2330|j
0n8xj|8/8/p7/Pk1p4/1p1K4/1P6/2P5/8 b - -|b5a5 d4c5 d5d4 c5c4 a5b6 c4b4 d4d3 c2d3|2330|wz
1Kfva|7k/6pp/8/8/2K5/p1P4P/P7/8 b - -|g7g5 c4d5 h8g7 d5e6|2331|vz
05cEL|3r2k1/5p1p/2q2bp1/2Npp3/pPn5/1Q2PB1P/5PP1/3R2K1 w - -|b3c4 d5c4 d1d8 f6d8 f3c6 a4a3 c6b5 a3a2|2331|fn
0gP2J|r1b3k1/ppp2p1p/2p5/8/3q2p1/2PPr1KP/PP4P1/RNBQ1B1R w - -|g3h2 e3h3 g2h3 d4f2 f1g2 g4g3|2331|cmq
0sIUG|r4rk1/p1p1ppb1/np4pp/1N1bP3/3N1P2/4B3/PPP3PP/3R1RK1 w - -|d4f5 g6f5 d1d5 c7c6 d5d7 c6b5|2331|g
18SBf|rn1Rn2r/1p2k1pp/p7/2N1pQ2/q3P3/8/PPP3PP/6K1 b - -|a4c2 d8d7 b8d7 f5e6 e7f8 c5d7|2332|cmoy
1aJeT|8/7p/pp1k2p1/2p1p1P1/1PP1K2P/P1P5/8/8 w - -|b4b5 a6a5 e4e3 d6e6 a3a4 e6f5 e3f3 e5e4|2332|uwz
1isKm|rnb2rk1/1p1p1ppp/pq2p3/4P1Q1/3N3P/1BP5/P4PP1/1R2K2R b K -|b8c6 d4f5 e6f5 b3f7 f8f7 b1b6|2332|jm
1d1bE|r2q1rk1/5ppp/p3pn2/1pp1B3/3P4/P1PBP3/5P1P/2KQ3R b - -|f6d5 d3h7 g8h7 d1h5 h7g8 e5g7 d8h4 h5h4|2332|mpy
0VD5d|r4rk1/3bppbp/pq3np1/1p1Pp3/4P3/1P6/PB3PPP/RN1QRBK1 w - -|b2e5 f6g4 e5g7 b6f2 g1h1 f2h4|2332|my
1gDvj|8/7p/4p1p1/p1k5/P4P2/2K3P1/7P/8 w - -|h2h3 h7h6 c3d3 c5b4 g3g4 b4a4|2332|uwz
0WRBf|1k1rRb1r/1b4q1/1p1p1p2/pQ1P1p1p/5P1P/2N3P1/PP3P2/R5K1 b - -|f8e7 b5b6 d8e8 c3b5 e7d8 b6a7|2332|hm
0K80V|8/1K5k/2B1n3/P7/6pp/8/1P6/8 w - -|a5a6 e6d8 b7b6 d8c6 b6c6 h4h3 a6a7 h3h2|2333|n
0EJgJ|8/8/1p6/4p3/P2b1p1p/3R1P1P/2k1K1P1/8 w - -|d3a3 d4c3 a3a2 c2b3 e2d3 b3a2 d3c3 a2a3 a4a5 b6a5|2333|luv
0vpeP|8/p7/3k3p/3p2p1/3Pp1P1/PP2K2P/8/8 w - -|b3b4 a7a5 b4b5 a5a4|2333|vz
1d7PW|2k5/2p5/8/1p5P/p1r5/7R/6P1/7K b - -|b5b4 h5h6 c4c1 h1h2 c1e1 h6h7 e1e8 h3g3|2333|nvA
0HZsL|r1b2rk1/ppp4p/2n1pq2/3n2N1/2BP3P/8/PP3PP1/R1BQR1K1 w - -|d1h5 f6f2 g1h2 d5f6 g5e4 f6h5 e4f2 f8f2|2333|g
0M3P5|8/k1p5/1p2p3/pP2P3/6p1/P5P1/5PK1/8 b - -|a7b8 f2f3 c7c5 b5c6 b8c7 f3g4|2334|z
1FTyd|4r3/2p2kp1/p6p/5b2/1B1R4/1P6/P1r2PPP/R5K1 w - -|a1e1 c7c5 d4f4 c5b4|2334|g
0TDcA|3rr1k1/1b3p2/5P1p/1p2qNp1/p1p1p3/P3QP1B/1P5P/6RK b - -|e4f3 g1g5 g8f8 g5g8 f8g8 e3g1 e5g3 g1g3 g8h8 g3g7|2334|cmpy
11ea6|7r/1p4Rp/r2nk3/p1q1pp2/8/7Q/PPP3PP/3R3K b - -|h7h5 h3b3 c5c4 d1d6 e6d6 b3c4|2335|o
0jT2C|1r3k2/2R5/2KP3p/1p6/2p5/5p1P/PPP5/8 w - -|d6d7 b8d8 c6d6 d8d7 d6d7 f3f2|2335|mnA
0mboi|8/8/1ppK4/p6p/P1P3k1/8/2P3P1/8 b - -|b6b5 a4b5 c6b5 c4c5 a5a4 c5c6 a4a3 c6c7|2336|nuz
0KjzK|1r4k1/2r2pp1/4p3/2P5/2RP4/pp2R1P1/N4P1P/6K1 w - -|c4b4 b8b4 a2b4 b3b2 e3b3 c7b7|2336|n
0VrLq|2r5/6p1/2P2k2/1P1p1p2/1K1P1P2/8/8/8 b - -|f6e6 b4c5 c8a8 b5b6 a8a5 c5b4 a5a1 b6b7 e6d6 b7b8q|2336|nA
0H1aa|8/8/P6p/6p1/5n1k/5P2/4q1PK/6Q1 b - -|e2a6 g1e1 h4h5 e1e8 f4g6 g2g4 h5h4 e8e1|2337|c
1Mygj|8/8/6k1/p1K3p1/P1P3B1/2b5/8/8 b - -|c3b4 c5b6 g6f6 c4c5 f6e5 c5c6|2337|uvB
0mJaQ|1kr5/4q3/1n2P3/4Q3/3P2p1/8/Pr4B1/2R3K1 b - -|c8c7 c1c7 e7c7 e6e7 c7e5 d4e5|2338|n
05Pl3|8/3k1r2/p6P/3p1PQ1/6P1/1r2RK2/6R1/5q2 w - -|g2f2 f1h3 f3e2 b3e3 g5e3 f7e7|2338|h
0MzuM|1n4k1/r1q1bpp1/p3p2p/4P3/1p1N4/2N1Q3/PP3PPP/3R2K1 w - -|d4b5 a6b5 c3b5 c7c2 d1c1 a7d7|2338|qv
0vif7|8/8/6k1/8/p1p2K2/8/PP6/8 b - -|g6f6 a2a3 f6e6 f4e4 c4c3 b2c3|2339|uz
1MQl6|8/5p2/6p1/2K4p/2p4P/1k4P1/1P3P2/8 b - -|c4c3 b2c3 b3c3 c5d6 c3d2 d6e7|2339|z
0SZPj|5k2/3b4/5K1N/pp6/8/P7/6P1/8 w - -|h6f7 b5b4 a3b4 a5a4 f7e5 d7b5|2339|uv
0NH8A|4r3/pQ1Rr1k1/2p1q1p1/7p/7P/1P2p1P1/P1P2P2/3R2K1 w - -|b7a7 e3f2 g1f2 e6e2 f2g1 e2d1 d7d1 e7a7|2340|np
0mJLA|5k2/5p1p/3P3P/5PP1/8/p2N4/np1K4/8 w - -|d2c2 a2c3 d3b2 a3a2 g5g6 f7g6 d6d7 f8e7 f5g6 a2a1q|2340|nuB
0D7gl|r7/3q1kp1/3bRBp1/6Q1/6P1/p2P3P/KrP2P2/4R3 w - -|f6b2 a3b2 a2b1 a8a1 b1b2 d6a3|2340|jny
0jlig|2rnk3/pp1b3p/3qpB2/5B2/4Qn2/PP3N2/2P2PrP/R3R1K1 w - -|g1f1 c8c2 e4c2 d7b5 e1e2 b5e2|2341|m
0Bi6w|2r3k1/1b2r2p/p2qp2N/1p2Rppn/2pP4/P1P2P1P/1PQ3PK/1B1R4 b - -|g8g7 c2f5 e6f5 h6f5 g7f8 f5d6 e7e5 d4e5|2341|gm
0PAuU|r1b2rk1/ppppnppp/8/q3P3/1bB2P2/2N5/PPPB2PP/R2Q1RK1 w - -|a2a3 a5c5 g1h1 b4c3 d2c3 c5c4|2341|g
1LPRi|8/5p2/8/p2p1k2/Pp1P2pp/4Pp1P/1P3KP1/8 w - -|g2f3 g4f3 f2f3 b4b3 e3e4 d5e4|2341|z
1V3G4|8/5pk1/Q5p1/7P/P2q1KP1/1P6/8/8 w - -|f4g5 d4e3 g5h4 g6g5|2341|bC
0Lbq0|2kr3r/pp2bpp1/2R1p2p/1B1qPb2/Q2P4/5N2/PP3PPP/4K2R b K -|b7c6 a4a6 c8d7 a6b7 d7e8 b5c6 d5c6 b7c6|2341|goy
0vLbj|6k1/p4pp1/7p/2p4N/6Q1/5P1P/qr1p4/5BK1 b - -|g7g6 g4c8 g8h7 c8f8 g6h5 f1d3 f7f5 d3f5|2341|cm
0HAi2|8/5p2/6k1/5p2/1p3PP1/1P1K4/8/8 w - -|g4g5 g6h5 d3d4 h5h4|2341|z
0VqTM|2rr1k2/Q7/p3p1p1/4Pb2/1p2qPR1/1P6/PBP5/1KR5 w - -|g4h4 e4c2 c1c2 f5c2 b1a1 d8d1 b2c1 d1c1 a1b2 c1b1|2342|cm
1kjIx|r6r/2Qbk1p1/p5qp/1p1PB3/8/8/PP4PP/5R1K b - -|a8c8 e5d6 g6d6 f1e1 d6e6 e1e6|2342|hmy
0hEXo|8/2p5/1p2k2p/pPp5/2P2Kp1/1P1P3P/8/8 w - -|f4g4 e6e5 g4h5 e5d4 h5h6 d4c3|2342|z
0YMIh|1k5r/pp6/1p6/3pN3/2nP4/P1P3p1/KP2QqP1/4R3 b - -|h8h2 e5c6 b7c6 e2e8 b8b7 e1e7 b7a6 e8c8 a6b5 a3a4|2342|mq
0MhtH|8/p1k5/4p3/1p1p4/3P1K2/4PP2/P7/8 b - -|a7a6 f4e5 c7d7 f3f4 b5b4 f4f5 e6f5 e5d5|2343|ouz
1f958|4r1k1/pQ1N1ppp/8/3p4/1P1P4/3B1n2/P2q1PPP/R6K w - -|b7d5 d2e1 d3f1 e1a1|2343|h
172kv|5rk1/p5pp/1p6/4p2P/4q3/4P3/PP2Q3/3RKB2 w - -|f1g2 e4h4 e1d2 f8f2 g2d5 g8h8|2343|hv
0rLdo|3rr3/pp6/6k1/2P2p1p/5pp1/1PB2P2/P3BK1P/R7 w - -|a1d1 e8e2 f2e2 g4f3 e2f3 d8d1|2343|p
0YS0f|4r1k1/4bppp/2P1p3/1P1p4/2b5/4Bq2/1RQ2P1P/4K1R1 w - -|b5b6 e8a8 c2d1 a8a1 e1d2 a1d1|2343|hu
07KPd|Q7/1rr2qpk/2P1pp2/3p4/3P2P1/p2R1P1p/P6P/2R3K1 w - -|c6b7 c7c1 g1f2 f7c7 b7b8q c7c2 f2g3 c1g1 g3h4 c2f2|2344|fg
0XsOZ|r5k1/1p1qRp2/p2n2pP/3p4/7B/2p2P2/6Q1/6K1 b - -|d7c6 g2g6 f7g6 h6h7 g8h8 h4f6|2344|cmn
1iaoa|2k5/1pp5/P2q1p1r/1P2p3/P2pP2p/3P1p1P/2Q2Pr1/R1R4K b - -|d6d7 c2c7 d7c7 a6a7|2344|hmn
0DM9X|r1bq2k1/ppp2pb1/3p2Q1/2n5/2BN1P2/4r3/PPPK2P1/R6R b - -|d8e7 c4f7 e7f7 h1h8 g8h8 g6f7|2344|hmoy
0sbXH|r3r1k1/1bp2pp1/p2n2qp/1pQ3B1/1P6/N1PP1N1P/P4KP1/3R3R w - -|g5f4 e8e2 f2e2 g6g2 e2e1 b7f3|2345|mop
192tE|8/1pp3Q1/3bp2r/1pkpn3/3NPq2/2P2B1p/P3PP2/R5RK w - -|e2e3 f4h2 h1h2 e5g4 h2h1 g4f2|2345|cjmpy
0D5Ot|4b3/4P3/p7/8/1K6/1P1k4/P7/8 b - -|d3c2 b4a5 c2c3 a5a6|2345|B
1BRgP|5rqk/pp5p/3p2p1/4n1R1/4PN1Q/8/PPr3PP/5RK1 b - -|f8f6 g5e5 d6e5 h4f6|2345|jy
0WKUR|8/1p1b3p/pPp1p1k1/P1Pp4/3PpPK1/4P1N1/7P/8 w - -|h2h4 e6e5 f4f5 d7f5 g3f5 h7h5 g4h3 g6f5|2345|jmo
0wkKW|r2q1rk1/5pNp/p1n3pQ/1pp5/8/1PB4b/P1B2P1P/4R1K1 b - -|d8d7 g7f5 f7f6 e1e7 d7e7 f5e7|2345|uy
19PJv|8/1R5R/1r2b3/2k1p3/p3Pp2/3B1P2/2PK4/r7 b - -|a4a3 b7b6 c5b6 h7h6 b6c5 h6e6|2346|h
13igs|1k6/1pp3p1/4p3/pr2P1PP/4BK2/3P4/8/8 b - -|b5b1 h5h6 b1f1 e4f3 g7h6 g5h6 f1f2 f4g3|2346|v
09rQA|8/1r6/2PK4/3Pp3/4k3/8/8/8 b - -|b7b4 d6c5 b4d4 c6c7|2346|nA
1EBtQ|8/8/4p3/4k3/2R5/6K1/4p3/2R2r2 w - -|c4c6 f1d1 c1d1 e2d1q|2346|nA
0jYKD|8/4p3/3p4/3P1ppp/5k2/3K1P2/p5PP/N7 w - -|d3d4 h5h4 a1c2 h4h3 g2h3 f4f3|2346|ouB
0Intz|r2qkr2/1pp3p1/p1np1nb1/2bNp1B1/2B5/P2P1N1P/1PP2P2/R2QK2R w KQq -|f3h4 c5f2 e1f2 f6d5|2347|jx
03IAN|1r3r2/5p2/p3pQbk/n2pP3/3q4/6P1/P1B2PP1/2R1R1K1 b - -|a5c4 g1h2 d4g4 e1h1 g4h5 h2g1|2347|hqu
18EK7|2r1kb1r/3n1p2/p1b3pp/q2np3/NpB1N1PP/1P2BP2/P1PQ4/2KR3R b k -|d5e3 d2d7 c6d7 e4f6 e8e7 d1d7 e7f6 d7f7|2347|cm
10etW|8/8/4kp2/4p3/P2rP2R/1K6/8/8 b - -|f6f5 e4f5 e6f5 h4d4 e5d4 a4a5 d4d3 a5a6 d3d2 b3c2 d2d1r c2d1|2348|juA
1eFKW|8/8/p5k1/1pRPK2p/1P4r1/8/8/8 b - -|g4b4 d5d6 g6f7 c5c8 b4b1 d6d7|2348|nuA
1LjHh|8/2P4p/3K1kp1/5p2/4p3/8/2r3PP/R7 b - -|f6g5 a1a8 c2c7 d6c7|2349|uA
1OaR3|6k1/p4p2/5PpQ/3p1P2/q2P3p/P5rP/8/3RR1K1 w - -|g1f2 a4c2 e1e2 g3g2 f2g2 c2e2 g2g1 e2d1|2349|gopy
12Y1C|2r1k2r/pp3ppp/1q2p3/1P1p1b2/3n1B2/4PN2/1Q1NBPPP/4K2R b Kk -|c8c2 b2d4 c2c1 e2d1 f5c2 d4b6 a7b6 e1e2|2349|v
0ndX0|r3r3/1pp2p1k/7p/p4P2/1b2P2R/1P1p2Q1/1qP3PP/5R1K b - -|d3c2 h4h6 h7h6 g3h4 h6g7 f5f6 b2f6 h4f6|2350|mp
0Cv0D|6k1/pp1r1p1p/3P2p1/2R2q2/2Q5/7P/5PP1/6K1 b - -|f5e6 c5c8 g8g7 c4e6 f7e6 c8c7 d7c7 d6c7|2350|hn
1b9oF|8/8/2pk2K1/1p3P2/3P4/1P3R1p/8/7r w - -|f5f6 h1g1 g6f5 h3h2 f6f7 d6e7|2350|nvA
0k0GJ|8/8/3k4/1Bp1p1p1/1p4P1/p2K4/P7/8 w - -|b5a4 e5e4 d3e4 c5c4 a4b5 d6c5|2350|uB
1Ivus|8/8/1p2p1p1/p3K3/P3P2k/1P5P/8/8 b - -|g6g5 e5f6 e6e5 f6f5|2350|z
1fqlN|8/p1r2pk1/2P1pqp1/7p/5P1P/3Q1KP1/P1R5/8 b - -|f6f5 d3f5 g6f5 f3e3 g7f8 e3d4 f8e7 d4c5|2351|v
0Oggd|r5k1/pp4p1/2p4p/2PpR2n/7q/3B1Pp1/PP4Q1/3R2K1 w - -|d1e1 h5f4 g2c2 f4d3 e5e8 a8e8 e1e8 g8f7|2351|g
0cNN3|r3r1k1/2R2ppp/p1n3q1/1p2p1N1/4Nn2/2P4P/PP3PP1/R2Q2K1 b - -|f7f5 d1b3 e8e6 c7c6|2351|h
0zqlJ|5k2/8/7K/1p3P2/8/6P1/8/8 w - -|g3g4 f8g8 h6g6 b5b4 g4g5 b4b3|2352|uz
1HDDe|4r2k/2p2q1p/p1p2PpQ/3br1B1/4p2P/2P5/P1P1B1P1/5R1K b - -|f7f8 f6f7 d5f7 h6f8 e8f8 g5f6 h8g8 f6e5|2352|gn
04g9x|3r3k/ppr3pp/8/1Q1pN3/P2P1PPq/7P/4R1K1/8 b - -|c7c3 e5f3 h4f6 e2e8 f6f8 e8f8|2352|q
1S2O0|8/8/p2p2k1/1p1p4/1P3P1p/2P2K1P/P7/8 b - -|g6h5 a2a3 h5g6 f3g4|2353|uwz
19gpG|r4r1k/pp4pp/1bnq4/4p1B1/1PP5/P2p1N1P/5PP1/2RQR1K1 w - -|c1c3 b6f2 g1f2 d6d4|2353|hmpy
0D5s3|1N4k1/5pbp/3p2p1/2pP4/2P3n1/2N1PpP1/P1Q2P1r/6K1 w - -|c2e4 h2g2 g1f1 g2f2|2354|y
15dK0|8/1k6/pppp4/3P1p1p/P1P2Pp1/1KP3P1/7P/8 b - -|b6b5 d5c6 b7c6 c4b5 a6b5 a4a5|2354|pvz
019vo|8/5ppp/8/5KPP/5P2/4k3/8/8 b - -|e3f3 h5h6 g7h6 g5h6 f3g3 f5g5|2354|vwz
0IMuN|6bk/pp2Q1p1/2p1B2p/2P5/1P1r4/4RKbP/P5Pq/2B2R2 w - -|e7f8 d4f4 f8f4 g3f4 e6g8 h2g3 f3e2 f4e3|2354|gy
1mLmi|8/8/5K1k/4P3/5P2/7P/8/1r6 b - -|b1b6 e5e6 h6h7 f6f7 b6b5 e6e7 b5f5 f7e6 f5f4 e6d5|2355|nvA
1QEHf|8/8/1R5P/7r/8/1p1K4/1k6/8 w - -|d3c4 b2c2 c4d4 b3b2|2356|nA
1UZuY|4r1k1/2p2pp1/p2p3p/3P2q1/P1Q5/1P5P/4rPP1/3R1RK1 b - -|e2d2 h3h4 g5d5 c4d5 d2d5 d1d5|2357|t
1HfLL|3qr1k1/1b4pn/2nbp3/3pN2Q/1ppP1P2/2P5/1PB3PP/r1B2RK1 b - -|h7f6 c2h7 f6h7 h5f7 g8h8 e5g6|2357|cgm
1Pv1q|8/5p2/4p1k1/1p1p4/pP1P1PK1/P3P3/8/8 w - -|g4f3 g6f5 f3f2 f5e4 f2e2 f7f6 e2f2 e4d3|2357|uwz
0tDxZ|6k1/2r5/6pp/p1N2p2/1pK5/2p3P1/7P/2R5 b - -|c7c5 c4c5 b4b3 c1c3 a5a4 c5d4 b3b2 c3c8|2357|fqA
1TEa2|8/7R/1k5p/5K2/6P1/8/7r/8 b - -|b6c6 f5g6 h2g2 h7h6|2357|A
09AAa|4rrk1/1npb2bp/pp1p1q2/3P1p1n/PPP2p2/2NBB3/3QN1PP/1RR3K1 w - -|e2f4 e8e3 d2e3 f6d4 e3d4 g7d4 g1h1 h5f4|2357|my
07OUg|1k3rr1/2p5/1p5b/1P1NPBqp/2bP4/5Q1K/2P2R2/R7 b - -|f8f5 a1a8 b8a8 d5b6 a8a7 f3a3 a7b7 a3a6 b7b8 a6a8|2358|cjmp
0pP6U|5q2/1pk2p1r/p2n1N1b/2p4p/P4P2/6RP/1PPQ4/2K5 b - -|f8d8 f6h7 d8h4 g3f3|2358|fv
1QZY9|1bR2B1k/8/3PB3/1P4p1/4p1P1/4Pq1p/5P2/5RK1 w - -|f8e7 h8h7 e6f5 h7g7 f5e4 f3e4 f2f3 e4e3|2358|v
1PnmD|5rk1/1p3pp1/p1p1p1q1/7p/P1PP2rP/4Q1P1/1P3P1K/R2R4 b - -|f8d8 f2f3 g4g3 e3f2 g3f3 f2f3|2358|q
1fHOA|8/1p1n4/3N1Pk1/3K2P1/p1P5/8/8/8 w - -|d5e6 d7f8 e6e7 a4a3 e7f8 a3a2 f8e7 a2a1q|2359|mnB
0oZTd|r3r1k1/1ppqppbp/p1np2pB/8/3P4/P1P2N1P/RP1Q1PP1/5RK1 b - -|d7e6 d4d5 g7h6 d2h6 e6d5 f3g5|2359|g
0nRCv|Q4rk1/2pnppbp/p4np1/1p2q3/8/1B1P4/PPP3PP/RNB2R1K w - -|a8a6 f6g4 c1f4 g4f2 h1g1 e5f4|2360|sy
0sJIA|7Q/6p1/5pk1/6q1/7p/6P1/6KP/8 w - -|h8h4 g5h4 g3h4 g6f5|2360|vC
1Ty7l|r2q1k2/pppnb2r/2b1Q3/3pPP2/2PP3P/N2n4/PP4P1/R1B2K1R b - -|d5c4 c1h6 f8e8 e6g6 h7f7 e5e6|2361|gy
1QgX7|r5k1/1q3rp1/3p3p/1pn5/3Q4/1P4P1/PB4P1/R1R3K1 w - -|d4d6 f7f2 g1f2 c5e4 f2g1 e4d6|2361|gmp
1L0BS|8/1p6/p7/2P3k1/1PP1K1p1/8/8/8 b - -|g5h4 b4b5 g4g3 e4f3 h4h3 c5c6 g3g2 c6c7 g2g1q c7c8q|2361|nz
1Pg7T|3R4/1p1P3p/p3q1k1/P1p2p2/3b1P2/4n1B1/4Q3/3K4 w - -|d1c1 e6b3 d8g8 b3g8|2361|u
0skjV|8/8/6pk/p3p3/P3Q3/8/1qP3PK/8 b - -|b2d4 e4d4 e5d4 g2g4 h6g5 h2g3 d4d3 c2d3|2362|uwC
0R6ZR|1B6/1p6/pK2k3/3p1ppp/3P4/7P/6P1/8 w - -|b6b7 a6a5 b7c6 a5a4 b8d6 f5f4|2362|uvB
1Hqa9|1r1r4/1b3pkp/3Q1Np1/p7/Pp2P3/1q6/5PPP/3RR1K1 w - -|f6h5 g6h5 d6e5 f7f6 e5c7 b3f7|2362|f
0Wmy3|5rk1/pp2Q1p1/4p1Pp/3pPr2/2q2P2/2P4R/1P3R2/6K1 b - -|f5f4 e7e6 g8h8 h3h6 g7h6 g6g7 h8g7 f2g2 f4g4 g2g4 c4g4 e6g4|2363|gmnp
1POzs|r2qr1k1/2p2pbp/p2p2pB/2p5/2P1P1bP/2N5/PP1Q4/2K1RB1R w - -|h4h5 g7h6 d2h6 g6g5 f1h3 e8e6 h6e6 g4e6 h3e6 f7e6|2364|lu
0Dy6Q|5rk1/1bppn3/ppn1p1PR/8/4P3/1Pq5/P1P5/2K4Q b - -|c6d4 h6h8 g8g7 h1h6 g7f6 h8f8 f6e5 h6f4|2364|coy
1G3ar|r2qk2r/ppp2pp1/3b1n2/6B1/3nP2p/2N2BP1/PPP4P/R2QK2R b KQkq -|h4g3 d1d4 g3g2 d4a4|2364|f
0ItS3|8/5p2/p3k3/P3P3/5K1p/8/7P/8 w - -|f4g4 e6e5 g4h4 e5f4 h4h5 f7f5 h5g6 f4e4 g6f6 f5f4|2365|uvz
1c2DB|8/pp6/4k3/4p1pp/1PP1K3/5PPP/8/8 b - -|a7a6 c4c5 e6f6 e4d5 f6f5 d5d6|2365|uz
01zXC|8/8/4kpp1/8/5PP1/5K2/8/8 w - -|f3g3 e6d5 f4f5 g6g5 g3f3 d5d4|2365|uvz
02Lda|2k1r3/pp3p1p/2p5/q1b1B3/3nP3/2N3QP/PP3PP1/5K1R w - -|f1g1 e8e5 g3e5 d4f3 g2f3 c5f2 g1f2 a5e5|2366|jmy
0IuWe|r1k2b1r/1ppb2p1/p2q3p/3N4/2P5/1P3Q2/P4PPP/3R1RK1 b - -|d7e6 d5f4 d6c6 f3c6 b7c6 f4e6|2367|k
0VkzC|8/q3ppkp/1R1p2p1/P1rP4/1Q6/1P5P/5PP1/6K1 w - -|b6b7 c5c1 g1h2 a7f2 b7e7 f2g1 h2g3 c1c2 e7f7 g7f7|2367|jo
0PV2L|8/1pp5/3p4/p2P4/P1P2k2/2PK4/8/8 w - -|d3d4 b7b6 d4d3 f4f3 d3d2 f3f2|2368|uvwz
1c41N|r4rk1/3p1ppp/8/n1q1P3/3R1P2/1Pp2N2/P5PP/1KQR4 w - -|d4d7 a5b3 a2b3 c3c2 c1c2 a8a1 b1a1 c5c2|2369|gmno
1Fn5z|8/p5k1/6P1/1pp1K3/8/P7/1P6/8 b - -|g7g6 e5d5 b5b4 a3a4 g6f5 d5c5|2369|uz
1Pr6d|7Q/8/8/2k2q2/6pK/6P1/8/8 b - -|c5d5 h8h5 d5e6 h5g4 e6f6 g4f5 f6f5 h4h5|2370|vC
1IaRt|8/7p/pp1k1pp1/2p5/1PP1KPP1/P7/7P/8 w - -|h2h3 c5b4 a3b4 a6a5 c4c5 d6c6|2370|z
1LKZP|8/8/8/1p1k4/p4p2/P1K2P2/1P6/8 w - -|c3b4 d5d4 b4b5 d4e3 b5a4 e3f3 b2b4 f3e4|2371|vz
0M3v7|8/8/k7/P7/K1np1P2/8/4p3/4N3 w - -|f4f5 d4d3 e1d3 c4b2 d3b2 e2e1q|2371|noB
1ELER|8/1pp3kp/p5p1/4pq1n/8/3P1rPP/PPP1QP2/R4RK1 w - -|g1g2 h5f4 g2f3 f5h5 g3g4 h5h3 f3e4 f4e2|2371|m
0UAY4|r4rk1/p1pp2pp/1pn1p1q1/4P3/5P2/5NP1/PPPQ3P/R3K2R w KQ -|d2d7 g6e4 e1f2 e4f3 f2f3 c6e5 f3g2 e5d7|2371|ghmpy
1Zrry|8/p7/1pp1k3/6pp/PPP1K3/6P1/7P/8 b - -|c6c5 b4c5 b6c5 a4a5|2371|vwz
024nn|2k5/1bp3pp/1p2p3/2n1b3/2P5/Q4rqP/PP1rB1P1/4RRBK w - -|e2f3 g3g2 f3g2 b7g2|2372|bmty
1Kchr|3r2k1/pp3pbp/4b1p1/q2Pp3/3n4/1B1Q1NBP/PP3PP1/2R3K1 b - -|e6d5 f3d4 e5d4 g3c7 d8c8 c7a5 c8c1 b3d1|2372|gv
04LMD|4RN2/2R3k1/1r4pp/2p3q1/2P5/2r3PP/7K/8 b - -|g7f6 f8h7 f6f5 c7c5|2373|bgs
1dfTa|8/pp2R3/6pk/3p1b2/3P2Q1/2P3PK/PP3q2/4R3 w - -|e1h1 f2f3 g4f5 f3h1 h3g4 g6f5|2373|h
1YXmC|6k1/8/7p/p2pP3/P2n4/1Pp5/6P1/2R3K1 w - -|c1c3 d4e2 g1f2 e2c3 f2e3 c3a2|2373|gv
1EKhz|8/7p/4k3/2p3p1/4K3/7P/1P4P1/8 b - -|h7h5 g2g4 h5h4 b2b3 e6d6 e4f5|2373|wz
0SoGw|8/8/5k2/1pp4p/4KPpP/pP4P1/P7/8 w - -|e4d5 c5c4 b3c4 b5b4 c4c5 b4b3 c5c6 f6e7 c6c7 e7d7|2373|uz
1Pehy|4br1k/p3r3/2p1pq2/3p3P/1Q1P2P1/2P5/PP2nP2/1K1RR3 b - -|f6f2 b4e7 e2c3 b2c3 e8g6 b1a1 f8b8 e7a3|2374|f
1EGvn|k4r2/1p6/2n1p1Q1/1q1p2p1/8/4R3/4NP2/5K2 b - -|c6d4 g6g7 b5b1 f1g2 b1f5 e3a3 a8b8 g7d4|2374|g
0ubM7|4kr2/pp3pQp/8/3Pp3/bP1B4/P2P3P/4KPP1/3q1B1R w - -|e2e3 d1c1 e3f3 a4d1 f1e2 c1f4|2375|c
1F2iT|r2q1rk1/p4ppp/1pnbp3/2PbP3/8/P4N2/5PPP/RBBQR1K1 b - -|d6c5 b1h7 g8h7 f3g5 h7g6 d1g4 c5f2 g1f2|2375|mpqy
0iyhE|q7/p5k1/1pn1b1p1/6P1/2p4Q/2P5/PP6/3R2K1 b - -|c6e5 h4d4 a8d5 d4d5 e6d5 d1d5|2375|h
02u8i|5r2/4Qpk1/6p1/qp1p1bNn/3P3P/pPr2P2/P3N3/K2R2R1 b - -|a5c7 g5e6 f5e6 g1g6 g7h7 g6h6 h7h6 e7g5 h6h7 g5h5|2375|hjmop
0Rd40|8/p7/1p5p/6p1/2kPpbP1/2P1B2P/P4K2/8 w - -|h3h4 c4d3 e3f4 g5f4|2375|B
13VYN|8/8/1p6/2p1k1p1/P2p4/1P1K1PP1/8/8 w - -|d3c4 g5g4 f3g4 e5e4 a4a5 b6a5 g4g5 e4f5|2376|z
0lW6X|4R3/8/6K1/4pr2/5k1P/8/8/8 w - -|h4h5 f5g5 g6h6 f4g4 e8d8 g5h5|2376|A
0IHO2|r3kbQ1/p1p1q3/1p6/4P3/2p2rP1/2N4P/1P6/2KR4 b q -|a8d8 g8g6 f4f7 g6c6 e7d7 d1d7|2376|y
0R2Wk|1k3r2/ppp3pp/5q2/3Pp3/3n4/1B1PQ3/PPP3PP/RNB3KR w - -|b1d2 d4e2 e3e2 f6b6 d3d4 b6d4 e2e3 d4e3|2376|cmy
1BNnp|6k1/p4ppp/5b2/1PP5/2R5/3r3P/5PP1/4K3 b - -|f6c3 e1e2 d3d2 e2e3 c3a5 c4a4 d2d5 a4a5|2376|v
1feeP|8/6k1/8/p3p3/1p1pP3/1P1P2P1/P1b2K1P/5B2 w - -|g3g4 c2b3 a2b3 a5a4 b3a4 b4b3 f2e1 b3b2|2377|mnB
0dttO|5rk1/pp3r1p/1qn5/3Q1R2/8/2P5/P1P1N1PP/R3K3 w Q -|e2g3 b6e3 g3e2 c6e7 d5f7 f8f7 f5f7 g8f7|2377|g
0olNL|8/pp5p/1q2rp1k/3R2p1/4n3/1P6/P3QPPP/R5K1 w - -|e2d1 b6f2 g1h1 e4c3 d1g1 f2g1 h1g1 c3d5|2377|g
1b2BV|4q1k1/pbr2p1p/1pn1r1p1/2p5/P7/1BP3Q1/1P3RPP/5RK1 b - -|e6e7 f2f7 e7f7 g3c7 c6e5 b3f7 e5f7 c7b7|2377|ghpr
1aWEZ|8/5pkp/p3pNp1/1p2Bn2/8/2P1bP2/Pn2B1KP/8 b - -|g7h6 f6g8 h6g5 f3f4 g5h4 e5f6 g6g5 f6g5|2378|c
0FUL2|5r1k/R1Q5/1p1N2p1/1P2p1np/4P3/6PK/5qP1/8 w - -|h3h4 f8f4 h4g5 f4g4 g5h6 f2d2|2378|chm
00DZe|8/5k2/7p/p1P1bPpP/Pp2P3/1P1pBK2/8/8 w - -|e3f2 g5g4 f3e3 e5d4 e3d3 d4f2|2378|ioB
1dK7g|1q4k1/p3Qpbp/1p4p1/4pb2/8/P4BB1/1Pr2PPP/3R2K1 b - -|g7f8 e7f6 f8g7 d1d8 b8d8 f6d8|2378|g
1I3as|8/1p5k/2qPQ1np/p5p1/5r2/2B4P/5P2/4R1K1 b - -|g6h4 e6e7 h7g6 e1e6 g6h5 e6h6 h5h6 e7g7 h6h5 g7h7|2379|cmp
0UFQL|7r/4bk2/p1p2pp1/2p4p/4N1nB/3r4/PP4PP/4RR1K b - -|f6f5 h4e7 f7e7 e4f2 d3e3 f2g4 e3e1 f1e1|2379|hj
06LQW|r4Bk1/pp3p2/7p/3N2p1/2BpPbbq/2P5/PPQ2KP1/R3R3 w - -|f2g1 h4h2 g1f1 h2h1 f1f2 f4g3 f2g3 h1h4|2379|cmpy
0KjXE|b4nk1/5pqp/1Q6/P1p5/3p1r1P/3P4/BPP2RP1/R5K1 w - -|f2d2 f4g4 a2f7 g8h8 f7g6 g4g6|2379|v
17RI3|3r2k1/5pp1/rpp4p/8/P7/n1N2P2/1RP2KPP/7R w - -|f2e2 a3c4 b2b4 d8d2 e2e1 d2c2 b4c4 c2c1 e1f2 c1h1|2379|im
1M3zc|8/8/B5p1/7p/1K3k2/8/8/8 w - -|b4c3 f4e3 c3c2 g6g5 c2d1 e3f2 d1d2 g5g4|2380|uvB
1FAfb|3r4/7p/p2b1Q2/3P2pk/2B2p1q/1P3P2/P5PP/1RB3K1 w - -|f6d8 h4e1 c4f1 d6c5 c1e3 e1e3 g1h1 e3g1|2380|ch
0iJa6|2q1r1k1/5pb1/p5pp/8/Ppn5/2P1BP2/1PQ1B1PP/3R2K1 w - -|e3d4 b4b3 c2b3 e8e2|2381|o
1A9mJ|6k1/p5b1/1pNP2p1/1Pn2r1p/2P1p3/7q/4QP2/3R1RK1 w - -|f2f4 e4f3 e2h2 f5g5 g1h1 h3g2 h2g2 f3g2|2381|ny
0BTnP|r4r2/pp2ppk1/3p2p1/2pPb2P/2P1P1Q1/4q3/P3N3/3R1R1K b - -|f8h8 f1f7 g7f7 g4g6 f7f8 d1f1 e5f6 e2f4 e3e4 g6e4|2381|mpu
0FMIf|8/8/3p2k1/B3b1pp/2P1P3/5K1P/8/8 b - -|g6h6 a5c7 e5f4 h3h4|2382|B
0gfBl|8/8/5pkp/4p3/2p1PPP1/2P3K1/8/8 b - -|h6h5 f4e5 f6e5 g3h4 h5g4 h4g4|2382|wz
16UIM|4r2k/pp2P1bp/2q3p1/2p5/5BQ1/6P1/PP3K1n/R3R3 w - -|g4e2 g7d4 f4e3 d4e3 e2e3 h2g4 f2g1 g4e3|2382|gp
1UvdH|r4rk1/7p/2R1Q1p1/pp2p3/4P3/1P1P4/1q3P1P/5KR1 b - -|g8g7 c6c7 g7h8 c7h7 h8h7 e6g6 h7h8 g6h6|2383|cmp
0VsQ3|3r2k1/pp1P1p2/4r3/2p1p2R/8/8/PP3PK1/3R4 b - -|f7f6 d1h1 g8f7 h5h8 d8d7 h1h7 f7g6 h7d7|2383|iquyA
0nOXt|8/7p/5p2/2b1p1pP/k1p1P1P1/2P2P2/2K5/B7 w - -|a1b2 c5e3 b2a1 a4a3|2384|uvB
0bkDF|8/1k4P1/pp2p3/2n5/P1q5/2N2r2/1PP5/1K5Q b - -|c4g4 h1h7 f3f7 g7g8q g4g8 h7g8|2385|nu
1LXGV|8/8/5kp1/p7/Pp1K2P1/1P6/8/8 w - -|d4e4 f6g5 e4f3 g5h4 f3f4 h4h3 g4g5 h3h4|2385|z
0r6TN|3r4/3r4/pp2p3/4Pk2/2P1R1R1/1P2K3/P2p4/8 w - -|g4f4 f5g6 f4g4 g6h7 g4h4 h7g8 e4g4 d7g7|2386|A
0LhMl|8/8/2p3k1/Rp1r2Pp/6KP/5P2/8/8 w - h6|g5h6 d5d4 g4g3 d4a4 a5a4 b5a4|2386|A
0tW6P|2r3k1/5pp1/2p1r2p/1pRnN3/3P2Pq/1Q2P3/1P5P/5RK1 b - -|f7f6 b3d5 c6d5 c5c8 g8h7 c8h8 h7h8 e5g6 h8h7 g6h4|2386|ghmp
1DwPa|6k1/5pbp/Bn4p1/1p6/6q1/1Q4P1/PP1rNP1P/4R1K1 w - -|a6b5 d2b2 b3e3 g4b4 e1d1 b4b5 d1d8 g7f8|2387|g
1HG4u|1k1n2qr/ppp5/3b4/7p/3P2p1/2PQ1p1P/PP3PP1/R1B2RK1 w - -|g2g3 h5h4 d3e4 h4g3 f2g3 h8h3|2388|j
1B3P6|7k/1pp1pQ1p/3p1p1B/3P4/r2KP2R/p1P2q2/P1P5/8 w - -|c3c4 e7e5 d5e6 c7c5 d4d5 f3d1 h6d2 d1d2|2388|c
0TeyF|8/p5pk/5bRp/1p5P/P1p3R1/3p4/8/7K w - -|a4b5 d3d2 g4g1 c4c3 g1d1 c3c2 g6g1 f6g5|2389|nv
0nzW8|r4b1r/p1qp3p/1p3Q2/1PpkP3/8/8/6PP/2R3K1 b - -|c5c4 f6f7 d5e5 c1e1 e5d6 f7f4 d6c5 f4c7|2390|io
127cA|5Q2/p6p/6p1/3R4/4Prkq/2P5/PP3r1P/R6K w - -|f8c8 g4f3 c8h3 h4h3 d5d3 f3g4 a1g1 g4h4|2390|v
0T2bA|8/8/1p6/p6p/PkP4P/1P1K4/8/8 w - -|d3e4 b4b3 e4d5 b3b4 c4c5 b6c5|2390|wz
10ZGs|8/2k5/1b1p4/1bpPp1p1/4PpP1/r1BP1P2/4B3/2R2K2 w - -|f1e1 a3c3 c1c3 b6a5 e1d2 b5a4|2390|hmv
1Wu2p|1r1qr1k1/2pn1p2/1b1p2p1/pP4PQ/2PP4/P5PP/6B1/R1B2RK1 w - -|h5h6 b6d4 g1h1 d4g7 h6h4 g7a1|2390|g
1HurW|2kr3r/2p2ppp/p3pn2/P7/1QNP4/1R2P1P1/1P2KPP1/7q b - -|h1g2 b4b8 c8d7 c4e5 d7e7 b8c7|2390|o
1NJKd|8/1p6/6p1/5p1p/1kPK1P2/6PP/8/8 b - -|b7b6 h3h4 b4b3 c4c5 b6c5 d4c5|2391|uwz
1d4HD|6RQ/3r3p/4pP1k/6p1/p7/7P/q4rP1/6RK b - -|a2d5 g8g7 d5d3 h8f8 d7d8 g7h7|2391|jqu
0npfZ|8/7B/1p6/p7/1k5P/4K3/b1P5/8 w - -|h4h5 b4c3 h5h6 a5a4 h7e4 a2g8 e4d5 g8h7|2391|uB
1ODv9|8/8/7p/6p1/3nkNP1/6K1/5P2/8 w - -|f4h3 d4e2 g3g2 e2f4 h3f4 g5f4 g2h2 e4f3 h2g1 f3g4|2391|wB
0ny3H|8/1R6/8/p3KP2/k1r5/8/8/8 b - -|c4b4 b7b4 a5b4 e5d4 b4b3 d4c3 a4a3 f5f6 b3b2 f6f7 b2b1r f7f8q|2391|nA
02nDq|r3k2r/ppnqn1pp/2pb1p2/3p4/3P4/P2Q1N2/1PPBNPPP/R3R1K1 b kq -|e7f5 e2g3 f5e7 g3f5 e8g8 f5d6|2392|j
16Mhb|4r1k1/1p1N1R1p/p7/2p5/3b3P/r5P1/6K1/5R2 b - -|e8e3 f7f8 g8g7 f1f7 g7g6 h4h5 g6h5 f8g8 e3g3 g8g3 a3g3 g2g3|2393|u
1bzs6|8/8/R3rk2/1P2p1pp/2Kp4/6PP/8/8 b - -|g5g4 h3g4 h5g4 b5b6 f6f5 b6b7 e6a6 b7b8q|2393|nA
0GJwI|1rk4r/p4p2/2p1p3/2N4q/3Pp1p1/2P1P1Q1/PP3P2/R3RK2 w - -|g3d6 h5h1 f1e2 b8b2 e2d1 h1e1 d1e1 h8h1|2393|cmp
0dF7N|r4r2/p1q2p1k/5Qp1/2ppRp1p/3P3P/8/PPP3PK/5R2 w - -|d4c5 a8e8 f1f5 e8e6 f6e6 f7e6|2393|h
10bVz|r2r1qb1/1p4k1/1Pp1p1p1/2Pp2N1/3PpPP1/4P1K1/7R/7Q b - -|a8a3 h2h7 g8h7 h1h7 g7f6 g5e4 d5e4 g4g5 f6f5 h7h3|2394|cm
0ywsg|1k5r/3qb3/3PQ3/3PpN1P/1p4r1/pP6/P4PK1/3RR3 w - -|g2f1 d7b5 e1e2 h8h5 f5g3 g4g3 f2g3 h5h1|2394|h
1Y0Jl|8/8/8/PN1p4/5pp1/3pk3/6P1/4K3 w - -|a5a6 d3d2 e1d1 f4f3 g2f3 g4f3 b5d6 f3f2|2395|nB
05Jhz|8/4p3/8/k1K1Pn2/p7/2P5/8/3B4 w - -|d1a4 a5a4 c5d5 f5g7 c3c4 a4b4|2395|fu
0Hrcm|8/2R4p/1pQ4k/5ppP/3qp3/6P1/5P1K/3r4 b - -|h6h5 c7h7 h5g4 h2g2 d1g1 g2g1 g4f3 c6c2 d4a1 g1h2|2395|v
092Dc|2r2r1k/8/7p/4Q3/5p2/4pP2/P2b2q1/1R1K1R2 b - -|h8h7 b1b7 f8f7 e5f5 h7h8 f5c8|2395|h
1E1iw|6K1/4k3/6P1/8/8/2R5/2p5/2r5 b - -|e7e8 g6g7 e8e7 c3e3 e7d6 e3e2|2396|nyA
0XtQB|2r2rk1/1p2b1pp/p2p4/3Ppp2/4P3/3QBN1q/PP2KP2/R3R3 w - -|e1h1 h3g4 a1g1 f5e4 g1g4 e4d3 e2d3 f8f3|2397|g
10JxA|3r1r1k/pbq2pp1/1p2p2p/2b1N2n/2P4Q/1PB3RP/P4PP1/1B2R1K1 b - -|h5g3 h4h6 g7h6 e5f7 h8g8 f7h6|2398|cjmy
1T2Z9|r1r5/1bqn2bp/4kn2/5NB1/1pp1PP2/pP3Q2/P1P5/1K1RR3 b - -|c4b3 f3b3 c7c4 d1d6 e6f7 d6d7 f6d7 f5d6 f7g8 d6c4|2398|goy
0toch|8/5p1k/p2B1nnp/5Qp1/7R/1B4KP/1PP2PP1/4r1q1 w - -|b3f7 e1e3 f2e3 g5h4 g3f3 g1f1|2399|c
1VoBR|8/6R1/4k3/4p3/5rpK/8/6P1/8 w - -|g7g4 e6f5 g4f4 f5f4 h4h3 e5e4 h3h2 f4e3 g2g4 e3f2|2399|uvA
1PepP|4k3/R7/5K2/5P1P/8/2P5/p6r/8 w - -|a7a2 h2a2 h5h6 e8f8 h6h7 a2a6 f6g5 f8g7|2399|fA
0tbPe|7r/1q1k1b2/p2p1P2/1p2R3/3N3b/6R1/PPPQ3P/5K2 b - -|d6e5 d4f5 b7d5 g3d3|2400|hj
1AQZU|8/8/6P1/8/p2nN3/3k1K2/8/8 w - -|f3g4 d3e4 g6g7 d4f5|2400|fB
0WyNr|3Q4/6pk/2p4p/B2p4/5nq1/2P2N2/1P4PP/6K1 w - -|f3e1 f4h3 g1f1 g4c4|2400|h
0Y6zh|2b3k1/p6r/1p1P4/4qNb1/PP3PQ1/4N1K1/3R2P1/2r5 b - -|c8f5 g4g5 h7g7 f4e5 g7g5 g3f4|2400|f
1ewZ4|4B3/8/8/pPb4P/P4p1k/5Kp1/8/8 w - -|h5h6 h4h3 f3e4 g3g2 h6h7 c5d4 e4d4 g2g1q|2400|npuB
15mkS|r1kq3r/1p6/p3p1Q1/b2bPPB1/7p/P7/1P4PP/3R1R1K b - -|d8e8 d1d5 e8g6 d5c5 c8b8 f5g6|2401|gmr
0jP38|8/4kp2/7p/4K3/3P3P/8/8/8 b - -|h6h5 e5f5 e7d6 f5g5 d6e6 g5h5 f7f5 h5g5|2401|z
0XIhm|8/8/8/1kp2R2/pp1p4/3K4/8/8 w - -|f5g5 b4b3 g5g8 b5b4 g8g7 b4a3|2401|vA
01FAd|8/8/8/8/3R1pkP/1r6/6K1/8 w - -|h4h5 b3b2 g2f1 g4g3 d4d6 b2b1 f1e2 f4f3 e2e3 b1e1|2401|yA
17tAw|5rk1/pp2b1pp/8/2ppn3/8/1NN1q1PQ/PPP4P/5R1K b - -|f8f2 h3e6 g8f8 e6e7 f8e7 c3d5 e7d7 d5e3|2401|ghmp
0G361|3r1bk1/5p1p/4p1p1/2p5/2Q2B2/1RP2P1P/P4PK1/4q3 w - -|b3b8 d8d1 b8f8 g8f8 c4c5 f8g8|2401|uv
0NUvs|r2r2k1/pb2b1pp/1p2p3/1N2qp2/2P1n3/P3B1Q1/1PB2PPP/2R2RK1 b - -|e5b2 g3c7 e7c5 c7b7 c5e3 f2e3|2401|g
1dbTB|r4qk1/p4pb1/4r3/2p1B3/2p3QP/4P3/PP4P1/1K1R3R w - -|d1d5 e6e5 d5e5 f8b8|2401|m
14mEl|3n1k2/1p1P1Rpp/p7/1p6/8/P1P1r3/BPK3PP/4r3 b - -|f8g8 f7f1 e3e6 f1e1|2403|hj
16JJO|1r4r1/R2nk1N1/2p1Q2p/3p4/8/2q1P2P/6PK/8 b - -|e7f8 e6d6 f8g7 a7d7 g7h8 d6h6|2403|cgoy
12xjo|8/1k6/3r3p/4Rp2/P7/5r2/2R5/2K5 b - -|d6c6 e5e7 b7b6 a4a5 b6b5 e7e5 b5b4 c2c6|2403|oyA
1XeOL|5r1k/8/3Q3p/4P3/3R4/1r4KP/4RPP1/6q1 w - -|f2f3 f8f3 g3g4 f3g3 g4h5 g3h3|2403|ho
01ANO|5Nk1/2q3p1/2p1Pp2/1p3P2/1PpP4/2P1n3/3b2Q1/5R1K w - -|g2h3 e3f1 f8g6 c7h2 h3h2 f1h2 h1h2 d2c3 g6e7 g8f8|2403|y
1LAEe|8/6p1/3k1pKp/4p3/8/5PPP/8/8 w - -|g6g7 f6f5 g3g4 f5f4 g7f6 e5e4|2403|uz
17ktz|8/r5pp/8/P3R3/8/2kp3P/5KP1/8 w - -|f2e3 a7d7 e5c5 c3b4 c5c1 d3d2 c1d1 b4c3|2403|nuvA
0JRhY|r2r2k1/p4pp1/B1p1nn2/2P5/1P2P2p/P3R1Pq/1Q1p1P1P/R4NK1 w - -|a1d1 e6f4 g3f4 h3g4|2404|mu
1dLBs|r1bq3r/pppp2pp/8/4RkN1/3P4/8/PP1b1PPP/R5K1 b - -|f5f4 g5h3 f4g4 f2f3 g4h4 g2g3 h4h3 e5h5 d8h4 h5h4|2404|cm
0X9aq|1k3r2/1p4p1/P6p/8/4n3/3B3Q/5qPP/R6K w - -|a6a7 f2a7 a1a7 e4f2 h1g1 f2h3 g2h3 b8a7|2404|gm
0HE1I|8/RP6/4k3/8/8/7p/Pr4r1/K2R4 w - -|d1b1 b2b1 a1b1 h3h2 a7a6 e6d7 a6h6 d7c7 h6h7 c7b8|2405|nA
0YgB2|8/8/2k1p3/1p3Pp1/1P2K3/8/8/8 w - -|f5e6 c6d6 e4f5 d6e7|2405|z
12MQf|3r1rk1/p4pp1/Q6p/1p3R2/4P1N1/1P1p3P/P5PK/2q5 b - -|h6h5 g4f6 g7f6 a6f6 d8d6 f6d6|2405|m
0zAve|6k1/1R3ppp/4pn2/P1Pp4/3r4/r4PP1/7P/2R3K1 b - -|g8f8 c5c6 f6e8 c6c7 d4d1 c1d1|2405|n
16uUz|r1b1r1k1/pp3pp1/3q4/b6Q/3PB2R/2P3P1/PP1K1PP1/R7 b - -|d6d4 d2c1 g7g6 h5h7 g8f8 c3d4|2405|v
06QwF|4kb2/8/4PP2/6N1/1pp4p/2P2K2/P7/8 w - -|c3b4 c4c3 e6e7 c3c2 e7f8r e8f8|2405|n
14pNI|8/8/8/8/7n/5Nkp/K6N/8 w - -|f3h4 g3h2 h4f5 h2g1|2406|fvB
1NHnC|1k1r1b1r/p1pqn1pp/Qp1p1p2/8/2RNP3/8/PB3PPP/2R3K1 b - -|d8c8 c4c6 e7c6 d4c6 d7c6 c1c6|2406|m
03nTL|8/8/8/5p2/8/3k1K2/3np3/R7 w - -|f3f4 d2b3 a1b1 b3d4|2406|v
1h7Gk|8/4r1kp/4qpp1/4n3/3R2N1/6PP/3Q1P1K/8 w - -|h2g2 e6c6 d4d5 e5g4|2406|o
0sTna|r3kb1r/ppp2ppp/2n5/3q1b2/4p3/3B1N2/PPPPQPPP/R1B2RK1 w kq -|d3e4 d5e4 e2e4 f5e4 f1e1 f7f5 d2d3 c6b4|2406|u
0EzQ2|5k1r/4bP2/p1n5/6p1/3qBnN1/P7/2p3QP/4RR1K w - -|g2f3 h8h3 f3f2 c2c1q f2d4 c1e1 d4h8 h3h8|2407|n
0rp94|3r2k1/1p1q2rp/p7/1bp1pP2/4P2Q/1PN1nN1R/1PP5/4K2R w - -|e1f2 g7g2 f2e3 d7d3 c2d3 d8d3|2407|cmy
0iPPK|r1b2k1r/3pb1pn/1pq1p2p/pN2Pp1B/5P2/6Q1/PPP3PP/R1B2RK1 b - -|c6b5 g3g6 e7c5 c1e3 c5e3 g1h1|2407|mv
0hGv4|8/p7/1p3k1p/1P2pPp1/P3PP2/2p4P/4K3/8 b - -|c3c2 f4g5 f6g5 e2d2 c2c1q d2c1|2408|z
1J0oG|8/2p5/2K2k2/1P1P2p1/P5b1/8/8/8 b - -|g4d1 c6c7 d1a4 b5b6|2409|B
0jX6s|5rk1/pq4b1/8/2p3nB/2P2pn1/PN2P1K1/1PQ5/R1B2R2 w - -|g3g4 b7d7 g4g5 g7f6 g5f4 f6h4 f4e4 d7h7|2409|jm
16Hsv|5rk1/1pb3p1/3q2p1/3r4/1P1R1P2/PQ5R/6PP/7K b - -|f8d8 h3d3 d6e6 d3d1|2409|uv
02Ht4|r1b2rk1/1pR3b1/3q2p1/1Q1Pp2p/4P2P/5p2/B4PP1/R4NK1 w - -|g2g3 d6c7 d5d6 a8a2 d6c7 a2a1|2409|f
14ovU|2rq1rk1/5p2/p5Pp/1p1p2bN/4p1Q1/2P5/PP2R1P1/5RK1 b - -|f7g6 g4e6 g8h8 e6e5|2410|y
11fTg|8/1pr1pk2/p2P3R/P1p5/4KP2/8/8/8 b - -|c7d7 h6h7 f7f6 d6e7 d7d1 e7e8n|2411|nA
1AePi|4r1k1/pp3pp1/7p/3p2b1/3P4/PB1Q1Nnq/1P3P2/4R1K1 w - -|f2g3 h3g3 g1f1 g3h3 f1f2 g5h4|2411|y
135Vd|8/7r/1r4k1/pB1R2p1/P1Pp1pP1/1P1PpK2/7P/4R3 w - -|e1e2 h7h3 f3e4 f4f3 e2e3 d4e3 e4e3 b6e6|2411|p
18D6D|3r1r2/2p2p1p/p4P2/1p3p1k/2p2P2/P2bR1R1/1P1N3P/2K5 b - -|f8g8 g3g8 d8g8 e3h3 h5g4 h3g3 g4f4 g3g8|2411|iq
0m0zC|5rk1/pp4b1/4pq2/2Pp1b1Q/7R/2N3P1/PPP5/2KR4 w - -|g3g4 f5g6 g4g5 f6f5|2411|q
1eFT7|8/8/r1p3R1/P1P1kr1p/1P1Rp2P/2P2p2/5K2/8 w - -|g6g5 f5g5 h4g5 e5f4|2411|A
1gaWe|3r4/5N1k/p5pb/3n4/8/7Q/3q1PPP/5RK1 b - -|d5f4 h3h6 h7g8 f7g5|2412|v
0MmfL|3rr3/pbp1q1kp/1p4p1/4b3/2Q5/8/PBB2PPP/4RRK1 b - -|e7g5 b2e5 e8e5 c4c7 g7h6 c7b7 e5e1 f1e1|2412|g
0UVqH|8/5p1k/2NQ3p/R3pq1r/6nP/6P1/1n3PK1/5R2 w - -|c6e7 f5e4 g2g1 h5h4 g3h4 e4f4 g1g2 f4h2|2412|m
1kabK|4rrk1/ppq1bppp/2p1p1b1/3n4/3PN3/1BP5/PP1BQPPP/R3R1K1 w - -|e2g4 f7f5 g4g3 f5e4 b3d5 e7d6|2412|g
1hent|r1bq2k1/pp5R/3p2p1/2pPp1N1/3nP1n1/8/PPPQNrP1/2KR1B2 b - -|d4e2 f1e2 f2e2 d1h1 e2d2 h7h8|2412|mu
16zXU|5r2/pp5k/4q1pb/2p4p/2P1p2P/4NrP1/P3RPQ1/R3N1K1 w - -|g2h2 f3f2 h2f2 f8f2 g1f2 e6f6|2412|py
0Awhu|8/5p2/8/8/K2bk1P1/8/6N1/8 w - -|a4b3 d4f2 g4g5 e4f3 b3c4 f3g2|2413|lu
1D4hb|r5k1/3RNRpp/4pb2/1qP1Np2/8/7P/p4PP1/6K1 b - -|g8h8 f7f8 a8f8 e5f7 f8f7 d7d8 b5e8 d8e8 f7f8 e8f8|2413|cdm
1hMfu|r1bqkr2/pppp2Qp/3n4/3P1p2/4n3/2P5/P2N1PPP/R1B1R1K1 b q -|d8h4 d2e4 d6e4 c1g5|2413|q
0AF6G|8/4k3/pp4p1/2p1Kp1p/P1P2P1P/1P6/8/8 b - -|e7f7 a4a5 b6a5 e5d5 g6g5 f4g5 f5f4 d5e4|2413|z
0EIOk|1rr5/3nppkp/1qnpb1p1/1p6/1P2P3/P4NPP/2RN1PB1/3QR1K1 b - -|c6d4 d1a1 c8c2 f3d4 b6d4 a1d4|2413|hm
0jFaU|8/7p/5k2/2p1r1p1/1pP3RP/6P1/2P5/2K5 w - -|c1d2 h7h6 h4g5 h6g5|2413|uA
1Q9z3|4r1k1/p5p1/1pr1p2p/5pq1/2nP4/2PQ1P1P/P3RBP1/4R1K1 b - -|g5g6 d4d5 e8d8 d5c6 d8d3 c6c7 c4d6 e2e6 g6e6 e1e6|2413|mn
0UsiU|8/6p1/7p/2pN4/k7/1p3P2/6PP/5K2 w - -|d5c3 a4b4 c3b1 c5c4 f1e2 c4c3|2414|uvB
1YQHf|4r1k1/4n1p1/1q6/pP3p1P/P4NnP/3p1Q2/3N4/2R1KR2 w - -|e1d1 g4e3 d1e1 e7d5 f4d5 e3d5|2414|gj
1JsK9|r3kb1r/p5pp/1p2B2n/2n1q3/8/1QN2P2/PP4PP/R1BK3R w kq -|b3d5 a8d8 h1e1 e5e6 d5d8 e8d8 e1e6 c5e6|2415|h
0hVkn|3r4/3b2r1/2BRpp1p/1p2kp2/8/4P3/P4PPP/3R2K1 b - -|d7c6 f2f4 e5e4 d6e6|2415|bo
0uNsl|1K6/R1P5/6pp/8/5p2/6kP/2r5/8 w - -|c7c8q c2c8 b8c8 g3h3 a7a6 g6g5|2415|v
17xk8|4r1k1/pp3rp1/8/6q1/2Q3P1/2P1R3/PP6/2K1R3 w - -|c4e2 f7e7 e2c4 g8h7 e1h1 h7g6 c4d3 e7e4 h1e1 g6f7 e1f1 f7g8|2415|hv
0yLTD|2R5/6pk/p5np/8/q2NB3/1R2n2P/P5P1/6K1 w - -|b3b6 a4d1 g1f2 e3g4 h3g4 d1d4|2415|g
0cfMM|r2q1rk1/pp5p/3p2p1/2pP1p2/3bPB2/3P3Q/P5PP/1R3R1K b - -|f5e4 b1b7 d4g7 b7g7 g8g7 f4h6|2416|py
1WLgE|3q1rk1/1p2Rpp1/2b5/p5R1/5Q2/PB1r3P/5PP1/6K1 b - -|d3b3 f4f6 d8d1 g1h2 b3h3 g2h3 d1h1 h2g3 h1f3 f6f3|2417|h
0a8cv|8/p4p2/7p/1P2k3/P1P1p3/8/4KP2/8 b - -|e5d6 e2e3 f7f5 e3f4|2417|z
0AeID|r1b1r1k1/p1pq1p1p/2pb1p1B/4p3/3N4/5Q2/PP3PPP/R3R1K1 b - -|e5d4 f3g4 d7g4 e1e8 d6f8 e8f8|2418|cmoy
0mYb0|4r3/p2k3q/1p1BpQpP/3pP1P1/3P4/1P1b4/P7/6K1 b - -|d3b1 d6f8 d7c6 f6g7 h7g7 h6g7|2418|nu
0hncd|1R6/5p2/p2N1P2/P3nk2/2r5/6K1/8/8 b - -|f5e6 d6c4 e5c4 b8a8 e6f6 a8a6 f6e7 a6a7|2418|y
0K45A|4r1k1/1p1R1pp1/p5p1/7q/2Q4n/1B6/PPP2PK1/5R2 w - -|g2g3 h5f3 g3h4 g6g5 h4g5 e8e5 g5h4 g7g5|2418|cmpy
0kZIS|8/pp6/2p1k2p/2Pp1ppP/PP1P2P1/5K2/8/8 b - -|b7b6 g4f5 e6f5 c5b6 a7b6 a4a5 b6a5 b4a5|2418|z
0DGKy|5r1k/1p5p/1bp1B1pP/3p1PP1/3Pp3/q3P2Q/6K1/5R2 b - -|g6f5 h3g3 b6d4 e3d4 a3g3 g2g3|2418|u
1b44c|8/4Qp1p/2pB2p1/1pPp3n/4k1P1/2b4P/5P2/4qBK1 b - -|e4f3 e7e2 e1e2 f1g2|2419|bm
0QZR9|3r1k2/p5p1/1p1PB2p/2p1p3/2P5/1Pr5/P2R2PP/4K3 b - -|g7g5 d2f2 f8g7 e1d2 d8d6 e6d5 c3c4 b3c4|2419|l
0pa7q|8/2p5/1p6/pPPPppk1/P4pb1/8/2B3K1/8 b - -|g4h5 d5d6 c7d6 c5b6 h5f7 c2e4 f5e4 b6b7 f7d5 b7b8q|2419|mnoB
1bJVT|5r1k/p3q1p1/5r1p/2b5/8/1Q4B1/PPP2PPP/R4RK1 w - -|a1e1 f6f2 g3f2 c5f2 g1h1 f2e1 f1f8 e7f8|2419|g
0n1pl|5r1k/8/1R2QRp1/7p/4P1q1/1p1r2P1/6KP/8 b - -|f8f6 b6b8 h8g7 e6g8 g7h6 g8h8|2419|y
1JZ9s|r1bq1rk1/4bp2/p4n1p/2pp2N1/5Q1B/2N5/PPP1RPPP/R5K1 b - -|h6g5 f4g5 g8h7 e2e7 d8e7 c3d5 f6d5 g5h5 h7g8 h4e7|2420|gjmo
0sN8l|2k2r2/Qpp3pp/4b1P1/4p3/1P2P3/3P2q1/P1P3P1/R1B1KR2 w - -|e1e2 g3g2 f1f2 e6g4 e2e1 g2g1 e1d2 f8f2|2420|ho
05XCO|8/8/2k5/2P2ppp/2K1p3/6PP/5P2/8 b - -|g5g4 h3g4 f5g4 c4d4 e4e3 d4e3|2420|z
0r8TS|8/8/8/5K1P/3k1p2/1P3P2/3b4/8 b - -|d4e3 f5g4 d2c3 h5h6|2420|B
1AA5B|rn3rk1/p4ppp/1p1Q1n2/8/P4P2/B3qNP1/6KP/R1R5 b - -|f8e8 c1e1 f6e4 e1e3 e4d6 a1e1 b8d7 a3d6|2421|su
0hfF8|6k1/6p1/p1p3q1/1pPp4/4b2p/2P1BBPr/PP3Q1P/R5K1 w - -|g1g2 h4g3 h2g3 g6h5 f3e4 h3h2 g2g1 h2f2 e3f2 d5e4|2421|him
1lWwx|8/2r3k1/3pq1p1/4p1Pn/4P3/P5Q1/KP5R/7R w - -|a2a1 h5g3 h2h7 g7f8 h7h8 e6g8 h8g8 f8g8|2421|f
1IlUd|8/7p/6p1/5pK1/3k4/5P1P/5P2/8 b - -|d4e5 h3h4 e5e6 g5h6 e6f7 h6h7|2421|uz
1ZXbh|r1bq1rk1/pp1n1pbp/3Np1p1/n3P3/3P4/1B3N2/PP4PP/R1BQ1RK1 w - -|d6f7 f8f7 b3e6 d7e5 e6f7 e5f7|2421|f
12RNB|7k/pb2r1n1/3q3p/1P2rpp1/P7/1BR1P2P/4QPP1/2R3K1 b - -|f5f4 c3c6 b7c6 c1c6 d6c6 b5c6|2421|m
1UDWa|6k1/5pp1/QpP2np1/2p5/8/6P1/1P3PP1/3r2K1 w - -|g1h2 f6g4 h2h3 g4f2 h3h4 d1d4 g3g4 d4g4|2422|c
0COZ0|Rnk4r/1p1q4/1Pp2p2/3p1Q2/3P4/1NP3K1/3BB3/5n2 w - -|g3g4 f1h2 g4f4 h8h4 f4g3 d7f5|2422|ho
1f7ja|r7/1B5k/p3P1r1/1p3Q2/PPp4q/2P3b1/8/R1B2RK1 w - -|f1f3 h4h2 g1f1 h2h1 f1e2 h1e1|2422|cy
0bCgb|8/7p/p5p1/1p2k2P/6P1/2b2K2/PPP5/8 w - -|b2c3 g6h5 g4h5 e5f5|2422|vz
08qS1|5k2/p7/1p3pBP/4n1p1/6K1/PP2P3/2P5/8 w - -|g4f5 g5g4 f5f4 e5g6|2422|u
1EEge|1n4k1/4bN1p/2p3pP/q2p4/1p1PnB2/8/1PP1Q1P1/rNKR3R w - -|f7g5 e7g5 f4g5 a5a2|2423|h
15R72|6Q1/2r5/2r3kP/3p1pp1/3Pq1N1/4P1K1/5P2/R7 b - -|g6h5 a1h1 e4h1 g8e8 c6g6 g4f6 h5h6 e8h8 c7h7 h8h7|2423|chm
1lisI|r4rk1/pp3ppp/8/3pP3/1b4bq/1P1B4/2PN2PP/R1BQR1K1 w - -|d3e2 g4e2 d1e2 h4d4 g1h1 d4a1|2423|gq
13rw7|4K3/2k1P3/8/8/8/R7/p7/r7 b - -|c7b7 a3b3 b7c6 b3b2|2423|A
1ELAm|r1bq1r2/1p2pp1k/3p2P1/8/p1PbP3/P1N1B3/1PKnB3/3R3R b - -|h7g6 h1h6 g6g7 d1g1 c8g4 g1g4|2423|cy
0MJU7|3k4/8/2PP2p1/3K1pP1/8/p7/8/8 w - -|d6d7 d8e7 c6c7 e7d7 c7c8q d7c8|2424|z
0I95t|4r2k/5Rp1/p6p/1pp1p3/3P2bq/P1P3r1/1PB3P1/R4QK1 b - -|e5e4 f7f8 h8h7 f8e8 g4f3 f1f3 g3f3 c2e4|2424|hy
04JfE|r2qr1k1/5pb1/1p1p1n2/p2P1QBp/7R/P1N4P/1PP3PN/6K1 w - -|h4h5 f6h5 g5d8 g7d4|2424|m
0c2yC|1b2r1k1/1p2r1p1/2p1Ppnp/8/1P6/2PN1QPq/3B3P/4RR1K b - -|e7e6 d3f2 g6e5 f2h3 e5f3 e1e6 e8e6 f1f3|2424|l
16wER|3Rrk2/2P2p2/p5pN/4nP2/P1p5/4R3/6qP/3K4 b - -|g2b7 c7c8q b7c8 d8c8 e8c8 e3e5|2424|n
0QU25|1k3r2/1pp1r2p/8/1n2Npp1/3P4/3R1P2/6PP/R5K1 b - -|b5d4 d3d4 e7e5 d4a4 b7b5 a4a8 b8b7 a8f8|2425|iu
02yrs|2kr1bnr/ppq2ppp/2p1p3/3pP1N1/8/1P1QB3/P1P2PPP/RN2K2R w KQ -|e3a7 c7e5 d3e3 e5a1 e1g1 a1f6|2425|gh
0mLPn|2r2rk1/1p3p1p/p1b2Pp1/3p2Q1/7P/2P2N2/qP3P2/2KR3R b - -|g8h8 g5h6 f8g8 f3g5 a2a1 c1c2 c6a4 c2d3|2426|v
0PFzE|8/R7/4N1p1/5n2/3p2k1/3Kp2p/8/8 w - -|e6d4 f5d4 d3e3 h3h2|2426|n
0I9GF|r2q1rk1/1b3ppp/1p2p3/p2pN1P1/1b1PnP2/1P1BP3/7P/1RBQ1RK1 b - -|e4c3 d3h7 g8h7 d1h5 h7g8 f1f3|2427|mpvy
1JP9D|8/6k1/8/PK6/2P2p1p/2r3p1/2PR2P1/8 w - -|d2d4 h4h3 g2h3 g3g2 d4f4 c3g3|2427|mnqA
111Pi|rnb5/ppp1Qp2/3p1nk1/8/3P4/2N2Pp1/PPP1P2q/2KR1BN1 w - -|e2e3 b8c6 e7c7 f6e8 c7c6 b7c6|2427|l
1cx96|8/6bk/6pp/8/4q3/4R3/r5PP/5QBK b - -|e4a4 e3e7 a4g4 h2h3 g4f5 f1f5 g6f5 g1d4|2427|h
0GXKl|r4r1k/2p1NRpp/p7/1p1Q4/4n3/1P4PP/4q1PK/3R4 b - -|e4c3 f7f8 a8f8 d5f7 e2e7 f7e7|2427|q
1eZaj|r2q2k1/pp2prbp/2p1Qnp1/3p4/3P1R2/B1PB4/P1P3PP/4R1K1 b - -|d8d7 e6d7 f6d7 f4f7 g8f7 e1e7|2427|py
1T6An|r2qr1k1/pp3pp1/3p1n1p/5N2/2PQnP2/P7/1B4PP/4RR1K b - -|a8c8 f5g7 g8g7 e1e4 e8e4 d4e4|2427|h
1FzSQ|R7/1p3p1k/1qp3pp/8/1P1PQb2/6rP/5K2/8 b - -|b6c7 e4e8 f4e3 f2e2 g3g2 e2d3 g2d2 d3e3 d2e2 e3e2|2428|v
1fmCB|8/5p2/5kp1/7p/7P/6P1/5P2/6K1 w - -|f2f4 f6f5 g1f2 f5g4 f2g2 f7f6 g2h2 g4f3|2428|uwz
1XhP8|8/8/6r1/1p5R/1kp5/7P/PP5K/8 w - -|h5h8 g6a6 a2a3 b4b3 h8b8 a6a5|2428|vA
09P7R|3q2k1/b4pp1/p3bn1p/1p2Q3/1P2N3/P5P1/4PPBP/2B3K1 w - -|e4f6 g7f6 e5a1 d8d1 g2f1 a7d4 c1b2 d1a1 b2a1 d4a1|2429|t
0TZnQ|8/3k4/6p1/2P1K2p/pn3B1P/8/P4P2/8 b - -|b4a2 f4d2 d7c6 e5d4|2429|uv
0aBKA|2R5/5k2/2P4p/2r3p1/6P1/p2K3P/8/8 w - -|d3d4 c5a5 c6c7 a3a2 c8f8 f7e7 f8e8 e7d6|2430|nuvA
1dT13|2kr4/1pp5/p1n2pq1/3np3/P1B3b1/N1PP1N2/1PKB1bQ1/R7 w - -|c4d5 d8d5 f3e1 d5d3 e1d3 g4d1 a1d1 g6g2|2430|hj
1eZXB|6k1/b4p2/p1pP2p1/7q/2B1PPb1/P5Qp/1r5P/R4R1K w - -|f4f5 b2g2 d6d7 g2g1 f1g1 g4f3|2430|gm
0AxN9|5R2/r5pk/4R3/6P1/p1p4p/8/r4PK1/8 b - -|c4c3 g5g6 h7h6 g2h3 a2f2 f8f2|2430|A
0VtXT|8/5p2/p5p1/1p2k2p/2p1P3/2P1K2P/PP4P1/8 w - -|h3h4 f7f6 e3f3 g6g5 h4g5 f6g5|2431|uwz
0L9qK|2r1kb1r/5p2/p2p1p2/qp1R4/2n1P3/P1N2P1P/1PP1Q3/2K2B1R w k -|h3h4 f8h6 c1b1 c4a3 b2a3 c8c3|2431|jo
16ltK|4r1k1/ppB3pp/2n5/6r1/1b2p3/2N4P/PPP1QqP1/R3R2K b - -|g5g2 e2c4 g8h8 e1e2|2432|q
1dMpC|2r5/5pkp/5p2/8/1p6/R1PP4/5PPP/6K1 w - -|a3b3 b4c3 b3b1 c3c2 b1c1 c8b8 g1f1 b8b1|2432|hnuA
0YUI9|2r5/pp4kp/8/4p3/8/P2p4/1PN2PPP/2R3K1 w - -|c1d1 d3c2 d1c1 c8d8 g1f1 d8d1 f1e2 d1c1|2432|fnu
1Im1c|r7/p1b2rk1/2p3p1/6B1/1qpP1P2/7P/6Q1/2R1R1K1 b - -|c7f4 g5f4 f7f4 e1e6 f4f6 e6f6 g7f6 g2c6 f6g7 c6a8|2432|gp
1Zzrc|rn2k2r/pb3pb1/2NPpnpp/1B6/3P1B2/5Q2/qpP2PPP/1R2R1K1 b kq -|a7a6 c6b4 a6b5 f3b7 e8g8 b4a2|2433|j
05VnQ|8/8/pp1p1k1p/2pP2p1/2P1K1P1/1P5P/P7/8 w - -|e4e3 f6e5 a2a3 b6b5 e3d3 b5c4|2433|wz
1MBZU|8/p6p/1p6/5k2/4pP2/2P1K3/PP3P2/8 w - -|b2b4 b6b5 c3c4 b5c4 b4b5 h7h5 a2a4 h5h4 a4a5 h4h3|2433|uz
0SPK2|8/1p6/4k2p/P2p2p1/1P6/2P4P/6K1/8 w - -|b4b5 e6d6 g2g3 h6h5 g3f3 d6c5|2433|uz
0cIXH|8/6k1/7p/3N1ppK/3P4/4P2P/5nP1/8 w - -|g2g4 f5g4 h3h4 g4g3 d5c3 f2e4|2433|B
0qVji|8/p2Q4/1p4R1/4pp2/1P2q2P/2P3Pk/P1n1PK2/4R3 w - -|d7c6 e4e3 f2f1 e5e4 c6d6 h3h2 g3g4 f5f4|2433|uv
0hYuy|2Q5/1Q2p1bk/3p3p/5p2/3q4/7n/6P1/6K1 w - -|g1h2 g7e5 g2g3 d4g1 h2h3 g1g3|2433|cm
0UHgS|2R5/5pk1/6pp/Q3pq2/8/p2P3P/2p3PK/4R3 w - -|e1e5 f5c8 e5c5 c8b8 a5c7 b8c7 c5c7 a3a2 c7c2 a2a1q|2433|fn
0VTdE|7r/8/4k1P1/5PK1/8/8/8/8 b - -|e6e7 f5f6 e7e6 g6g7 h8c8 g5g6 c8c1 g7g8q|2434|nA
0hn84|8/8/4p3/2p2p2/P3nP2/1K3k2/2P1N3/8 w - -|e2c3 e4d2 b3a2 d2c4 a4a5 c4a5|2434|uB
0Dwup|3r1r1k/pRb3pp/2p2q2/2P1n3/3Npn2/7P/P1Q2PPB/3R1BK1 b - -|f4d5 b7c7 e4e3 h2e5 e3f2 g1h1|2434|v
1I76T|8/Rr1b3k/2p4p/2BpPpp1/3P1P2/2Q4P/5P1K/1q6 w - -|c3a5 b7b2 a5a1 b2f2 h2g3 b1c2|2434|h
1D9gu|8/1N6/3p4/3Pp1k1/Pp2P3/1b3KP1/8/8 w - -|a4a5 b3d1 f3e3 b4b3 b7d6 b3b2|2435|n
14nO2|r4rk1/ppp1b1pp/b3p3/4N3/PnpqPBQ1/6P1/1P4BP/R3R2K b - -|b4d3 g4e6 g8h8 e5d3 c4d3 e6e7|2435|g
1cho3|3k4/2p2p2/p4K2/1p1P4/8/1P5Q/3q4/5B2 b - -|d2d5 h3h8 d8d7 f1h3 d7d6 h8f8 d6c6 h3g2 d5g2 f8a8|2436|hm
0LZhu|4r1k1/pp2q1pp/2nbp1r1/3p1pN1/2PP4/7P/PPQBRPP1/4R1K1 b - -|g6g5 e2e6 e7e6 e1e6 e8e6 c4d5|2436|k
1gnXa|2N5/8/5p1p/1p1p4/2p2P2/1k2K3/1P3P1P/8 w - -|c8d6 b5b4 e3d4 b3b2 d4d5 c4c3|2436|uB
0NYvL|4R3/1p4kp/2p2p2/p4q2/6n1/2P5/PP4Q1/5K2 w - -|f1g1 f5b1 g2f1 b1g6 e8e1 g4e3|2436|j
0qvtG|2k3r1/p4p2/1pp1b2p/8/2P1Ppr1/1P3Q2/P3N1Bq/R4KR1 w - -|a1d1 g4g2 g1g2 g8g2 f3g2 e6h3 g2h3 h2h3|2436|hm
09psW|1k1r4/pp3pp1/1b6/5Q2/3P1P2/1PB1r1q1/PKR5/7R w - -|f5f7 e3c3 c2c3 g3g2 b2a3 g2h1|2437|gm
1Jq6l|7n/7P/2p2K2/8/3k4/8/8/8 b - -|c6c5 f6g7 c5c4 g7h8 c4c3 h8g8 d4d3 h7h8q c3c2 h8h6 d3c3 h6c1|2437|lnquB
1ZTiS|4rkr1/pp6/5pPb/2pb1P2/Q3B2p/2BP2q1/PP6/4RR1K w - -|f1f3 e8e4 d3e4 g3f3|2437|ky
17Cjx|8/8/4p3/4Pk2/3p4/1p1P1K2/1P6/8 w - -|f3e2 f5g4 e2f2 g4f4|2437|wz
0rohp|5rk1/2Q3p1/p3p1rp/5pq1/2PP2b1/3BR1P1/P4P1P/4R1K1 w - -|e3e6 g6e6 e1e6 g5c1 g1g2 f5f4 g3f4 g4e6|2438|j
0L9pX|8/5p1p/5Kp1/1k3p2/1P6/8/6PP/8 b - -|b5b4 f6f7 b4c5 f7g7 g6g5 g7f6|2438|z
0fKEl|8/pppk4/3p4/8/3P4/2PB2np/PP3K2/8 b - -|g3h1 f2f3 d7c6 d3f1 h3h2 f1g2|2438|v
0EuPC|4r3/2qn1k1r/2bpnp2/p1p2N2/4P3/2PP2QP/P4RB1/5RK1 b - -|e8g8 f5d6 f7f8 f2f6 d7f6 f1f6 h7f7 g3e5 e6d8 d6f7 c7e5 f7e5|2438|gjo
0qKVj|rn1r2k1/pb3ppp/4p3/1pP5/1P3P2/8/1q1NQPPP/2RR2K1 b - -|a7a6 d2e4 b2c1 d1c1|2438|u
191v4|2kr4/ppp2p1p/5q2/3P1b2/1n6/P1N1p3/1PP2PPP/R2QKB1R w KQ -|d1f3 b4c2 e1d1 f6d4 d1c1 d4d2 c1b1 c2d4 f3f5 d4f5|2438|gj
16gQb|8/8/8/2p2p2/1p1p1k1P/P2K4/2P5/8 w - -|a3b4 c5b4 d3d4 f4g4 d4e3 f5f4 e3e2 g4h4 e2f3 h4g5|2438|vyz
0ws9f|r2kr3/pp1b1ppp/8/1B1Q4/6n1/8/PP1N1P1q/R2K1R2 b - -|h2c7 a1c1 e8e5 d5d4 e5b5 c1c7|2438|h
1R7do|rnb3k1/pp2Q1pp/2pP1r2/3qN3/8/8/2P2PPP/2K2B1R b - -|d5d6 f1c4 c8e6 e7d6|2439|rs
1cLoc|8/8/3k1p2/3P1p2/p1KN1p2/8/8/8 b - -|a4a3 d4b5 d6e5 b5a3 f4f3 a3b1 f3f2 b1d2|2439|uvB
0HsUY|8/R7/P4k2/5p2/4r1p1/3K2P1/8/8 b - -|f6g5 a7a8 e4e7 a6a7|2439|nuA
0lqxZ|5r1r/2p3k1/2p1R3/p5p1/6Qq/2NB3P/PP3bP1/5RK1 w - -|g1h1 h4g4 e6g6 g7f7 f1f2 f7e8 f2f8 e8f8|2439|h
1XmGQ|3r1rk1/p5p1/4p3/4qp1Q/1pppB2R/8/PP5P/5RK1 b - -|e5f6 e4f5 e6f5 h5h7 g8f7 f1f5|2439|hmr
1D7TB|2br1r1k/p1p1q1pp/1pPp3n/1P1Pp2B/P3P2P/6P1/1BQ2R2/5RK1 b - -|c8g4 b2c1 g4h5 c1g5 f8f6 f2f6|2439|m
1QNOm|8/7q/5rk1/5pp1/5Q2/5PR1/5PK1/8 b - -|h7h5 f4b8 h5h7 g3h3 h7g7 h3h8|2439|uv
0NG4f|r4rk1/1bq2pbp/2n1p3/1BN2p2/3p4/P4N2/4QPPP/2R1R1K1 b - -|a8c8 c5b7 c7b7 b5a6 b7a8 a6c8|2439|i
0YyCO|8/6k1/1pp2p1p/2q1p1p1/2P3P1/P2Q1P2/1P4P1/5K2 b - -|c5d4 d3d4 e5d4 c4c5 b6c5 a3a4|2440|vC
1UCjS|8/1p6/p7/6k1/P1PK4/8/8/8 b - -|g5f6 d4c5 a6a5 c5b6 f6e5 b6a5|2440|z
1DeU0|r1bqr1k1/pp3ppp/2n2n2/3p4/3N4/2PQBP2/P1P1B1PP/R3K2R w KQ -|e1g1 d8e7 g1f2 c6e5 d3d2 e5g4 f3g4 f6e4 f2g1 e4d2|2440|gm
1V4Nb|8/1P3p2/4p3/P2k2p1/RR1P1p2/7K/2r3r1/8 b - -|f7f5 b4b5 d5c6 a4c4 c6b5 c4c2|2441|A
0R3rg|8/2R3pk/7p/4p3/3p4/3bP1KP/2p3P1/8 w - -|g3f3 d3c4 c7c4 d4d3 f3f2 d3d2 c4c2 d2d1q|2441|mnu
1kjmg|rn4k1/pb1p2pp/1p2p3/4Npq1/2PPn3/B1PB4/P1Q2PKP/3R1R2 w - -|g2f3 e4c3 d4d5 e6d5 c2c3 d5d4|2441|j
185Zy|r2r2k1/p3pp1p/2p3p1/q1Nn4/2BQ2P1/1P3P2/PKb4P/4R2R b - -|d5b4 c4f7 g8f7 e1e7 f7e7 d4g7 e7d6 c5b7|2441|mpy
1UwIe|8/8/6p1/7p/8/pK1k4/N4PP1/8 w - -|b3a3 d3e2 a2c1 e2f2 c1d3 f2g3 d3e5 g6g5|2441|vB
1ZQJr|8/8/5k1P/2p2b2/2P5/pB2K3/8/8 w - -|e3f4 f5b1 h6h7 b1h7|2442|uwB
0jN2L|8/6pp/4p3/1k3p2/2bP1K2/5P2/3N2PP/8 b - -|h7h6 d2c4 b5c4 f4e5 f5f4 h2h4|2442|v
114wt|6k1/5pp1/2pBP1bp/8/2BP1q2/1Q2n2P/6P1/7K b - -|f4f2 e6f7 g6f7 c4f7 g8h7 b3b1|2443|n
1jhhM|8/8/8/7p/4kp1P/2K2pP1/5P2/8 w - -|c3d2 f4g3 f2g3 e4d4 g3g4 h5g4 h4h5 d4e5 h5h6 e5f6|2443|vz
0SmPb|8/8/2p1r3/R7/1P4pk/1KP5/P7/8 w - -|b3c4 g4g3 a5a8 g3g2 a8g8 e6e4 c4d3 e4g4 g8g4 h4g4|2443|nA
0uIWr|r1b2rk1/pp4pp/5n2/2pP4/2P2P2/P1N1q2P/4NnBK/R2Q1R2 w - -|d1e1 f6g4 h3g4 f2g4 h2h1 f8f6 e1h4 f6h6|2444|hm
063S6|r4rk1/pbpn2p1/1p1b1p1p/3P3q/4Q3/1P1B1N2/PB3PPP/R3R1K1 b - -|b7d5 e4h7 g8f7 f3h4|2444|v
0jNxl|1r4k1/R2Q1p2/6p1/4p2p/7P/1q1P2P1/5PK1/8 b - -|b8b6 d7d8 g8g7 a7a8|2444|v
0hoJZ|8/8/8/PR6/5pk1/r7/6K1/8 w - -|b5b4 a3a2 g2f1 g4g3 b4b6 a2a1|2444|A
0e6ks|3n4/3P4/p4P2/4N2p/4K1k1/1p6/8/8 b - -|g4g3 e4d3 b3b2 d3c2 h5h4 f6f7 b2b1q c2b1 d8f7 e5f7 h4h3 d7d8q|2444|nB
0O3ew|2bqr1k1/1p2bppp/6r1/3pR3/p2B1n2/P4Q2/BPPN1PP1/R4K2 b - -|f4g2 e5d5 g2f4 d5d8 e7d8 a2f7 g8f7 f3f4|2446|jpy
0AW6o|8/1p2r1k1/1R6/p4Rp1/K7/P1P4P/1P2rp2/8 w - -|b6f6 e2e4 b2b4 e4f4 f5f4 g5f4 f6f4 e7f7 f4f2 f7f2|2447|hA
1brS5|3r4/k7/6Rp/2R1Pp2/2p2P1P/6K1/r7/8 w - -|g6d6 d8b8 c5a5 a2a5|2447|uA
1FspE|3r1rk1/ppqb2pp/2pb4/5p2/2P1n3/1P1QBNP1/P1B2P1P/2KR3R w - -|f3g5 d6a3 c1b1 d7c8|2447|v
07WfL|1q3k2/8/3pRPp1/p1pP1P1p/1rP5/4Q3/7P/6K1 b - -|g6g5 e3g5 b4b1 g1g2 b8b2 g2h3|2447|v
0Eu7s|8/8/1p5K/1PP5/4pk2/6p1/4B3/8 w - -|e2f1 f4e5 c5b6 e5d6 b6b7 d6c7 h6g5 e4e3|2448|B
0LVDb|8/5k2/8/5p1p/6p1/1P1p1PP1/1r1p2P1/3RK3 w - -|d1d2 b2d2 e1d2 g4f3 g2f3 f5f4 d2d3 f4g3 d3e2 h5h4|2448|vA
06gR1|8/8/5pp1/1k1K4/7p/8/6PP/8 b - -|b5b4 d5e6 f6f5 e6f6 f5f4 h2h3|2449|vz
0iETr|2kr2r1/ppq1npB1/2p5/7p/2P1Nbn1/1P3N1P/P1Q2PP1/R4RK1 w - -|g7d4 g4h2 f3h2 f4h2 g1h1 d8d4|2450|y
0HY7v|8/8/3p2pk/qKp4p/1b3P1P/1Q3N2/6PB/8 w - -|b5c4 a5a6 c4d5 a6a8 d5d6 c5c4 b3b4 a8f8 d6e5 f8b4|2450|ijm
0CcQp|8/p5p1/PkP3P1/1P6/2KP1b2/8/8/8 b - -|f4d6 c4d5 d6h2 d5e6 b6b5 e6d7|2450|vB
0l43U|4r2k/1pq3p1/p6p/3p4/P2P3R/3Q3P/1P4P1/4rR1K w - -|d3f3 c7c1 h4f4 e1f1 f3f1 e8e1 f1e1 c1e1|2450|gh
13ltY|8/1p6/p7/3pk1p1/P5Pp/2P2K2/1P5P/8 w - -|b2b4 d5d4 c3c4 d4d3 f3e3 d3d2 e3d2 e5d4 c4c5 d4c4 b4b5 a6b5|2450|nz
0V22H|6k1/4r1bR/4p3/pB1pP3/1q3P2/1P3p2/PQ6/1K4R1 b - -|g8h7 b2c2 h7g8 c2c8 g8f7 b5d3|2450|vy
0L7pm|3r4/pp2rpk1/2n3pp/1B1b4/3pN3/P4PPq/1PPQ1K1P/4R2R b - -|d8e8 b5c6 d5c6 d2d4 e7e5 e4d6|2451|k
0qNmn|3nr2k/1pp2ppp/p4q2/3P4/1P3n2/PB3N2/3Q1PP1/2R2K2 w - -|c1c7 f6h6 f1g1 f4e2 d2e2 e8e2|2451|u
1dzxC|6k1/5pp1/BN1p3p/1P1P4/P3r3/2b4P/4pPP1/2R3K1 w - -|b6c8 e4d4 b5b6 d4d1 c1d1 e2d1q|2451|n
0HRyR|r3k2r/pp1qbp2/3p3p/2pPn1pQ/2P1Np2/1P6/P5PP/R1B1R1K1 b kq -|d7g4 e4f6 e7f6 h5g4|2452|h
0Ihc5|4qr2/Q1Rb2pk/3P2n1/1p2p3/1P2p3/PB3PP1/1B5K/8 w - -|f3e4 g6f4 b3d1 e8e6|2452|u
0Ah8l|8/6pk/8/5Pp1/p7/3R3P/1b4K1/8 w - -|d3d2 a4a3 f5f6 b2f6 d2a2 f6b2|2453|v
179g1|8/1p2k3/p2P2p1/4K2p/P5p1/8/5P1P/8 b - -|e7d7 a4a5 g6g5 e5d5 h5h4 d5e5 d7c6 e5e6|2453|uvz
1gf9u|8/RP3p1k/6p1/3Kb3/1N2P2p/P7/1r6/8 b - -|e5g3 e4e5 b2d2 d5e4 d2e2 e4d3|2453|uv
0Z6T4|8/5k2/3Kp3/3pPP2/2pP4/2P5/8/4n3 b - -|e1c2 d6d7 e6f5 e5e6|2454|B
0sqEQ|8/PP6/2K5/4k3/1r6/8/6p1/8 b - -|b4c4 c6b5 c4c5 b5b4 g2g1q b7b8q e5f5 b8f8 f5g4 f8c5|2455|nvA
0iw7a|b1r3k1/p1r2ppp/2Pqp3/1Q2N3/P4P2/5RP1/4P1KP/2R5 b - -|a8c6 c1c6 c7c6 f3d3|2455|m
0CNk0|2r2rk1/4Rpp1/pQp3qp/1p2R2n/7P/1BP2bP1/P1P2P1K/8 b - -|c8d8 b3f7 g6f7 e7f7 g8f7 e5f5 f7g6 f5f3 f8f3 b6d8|2456|ghop
0epRX|3r3k/p1p3p1/7p/7P/1PQ2R2/8/P5q1/2RK4 w - -|f4d4 g2g4 d1c2 d8d4|2456|h
0jDRt|8/8/7p/2K3p1/2p5/2k3P1/2P4P/8 w - -|c5d5 g5g4 d5c5 h6h5 c5d5 c3c2|2456|uz
0MYLA|3r2k1/1b3p2/pb2Np1p/1p6/1P6/r3P3/B4PPP/R4RK1 b - -|a3a2 e6d8 a2a1 f1a1 b6d8 a1d1 d8e7 d1d7 e7b4 d7b7|2456|g
0mHd9|2r1r3/4p1k1/p2p1pp1/3P2P1/q1PQ4/5R1P/P7/4R1K1 b - -|c8c4 e1e7 g7g8 e7e8 a4e8 d4c4|2457|h
1FUEc|8/6p1/8/1p1pk1p1/p7/P1P1K2P/1P3P2/8 w - -|e3f3 d5d4 c3d4 e5d4 f3e2 d4e4|2457|vz
0ybNa|8/8/6kp/8/pp1p2PP/4pK2/PPP5/8 b - -|h6h5 g4g5 g6f5 a2a3 b4a3 b2a3|2457|uz
0wWKR|r7/pp3Nk1/2p2p1P/4nP2/2B5/8/P1P2P2/4K3 b - -|g7f8 f7e5 a8e8 c4e6 f6e5 f5f6 e8e6 h6h7 e6f6 h7h8q|2458|mnu
1Mlss|8/8/p6p/1P4p1/1k4P1/1P6/1K5P/8 b - -|a6b5 b2c2 b4c5 c2c3 b5b4 c3d3|2458|vwz
16h41|r7/1b3pkp/p3p3/1p2P3/1bp1P1Q1/4q1P1/P1P3BP/5R1K b - -|g7f8 g4e6 f8g8 f1f7 a8f8 f7f3|2458|hj
0MHxO|8/6pp/p4p2/P1k5/2Pp4/3K1P1P/6P1/8 b - -|f6f5 f3f4 h7h6 g2g4 g7g6 g4g5 h6g5 f4g5 f5f4 h3h4 f4f3 h4h5|2458|uz
1lEeE|8/8/p1pk2p1/Pp3p1p/2PP1P2/2K3PP/8/8 b - -|d6e6 d4d5 e6d6 d5c6 d6c6 c3b4 b5c4 b4c4 c6d6 c4d4|2458|vz
0troa|r2q2k1/3p2pp/p7/1p2B3/1Qp5/5r2/PPP2P1P/2K2B1R w - -|f1g2 d8g5 b4d2 g5d2 c1d2 f3f2|2459|gp
0y5YS|8/5p2/1b3P2/pP1K1Bk1/8/8/8/8 w - -|d5e5 b6c7 e5e4 a5a4 e4d5 g5f5|2459|uB
02YEp|r1b5/7p/pp4pk/2qpQn1r/8/PBN2P1P/1PP3P1/3RR2K w - -|e5d5 f5g3 h1h2 h5h3 g2h3 c5f2|2459|cmy
1Fzd1|r1b1kr2/ppp2Np1/6q1/2bB2B1/3nP1p1/2NP4/PPP2PP1/R2Q1RK1 w q -|g5e3 d4f3 g2f3 g4f3 e3g5 g6h5 d1f3 h5f3|2459|jmy
005ws|8/8/5pp1/3K3p/3N2kP/8/8/8 w - -|d5e6 g6g5 h4g5 f6g5 e6d5 h5h4 d5e4 h4h3 d4f3 g4g3|2459|uB
09NOE|8/4p2p/3k2p1/p7/1pK5/1P4PP/P1P5/8 w - -|c4b5 d6d5 b5a5 d5c5|2460|vz
1KyGW|r2r2k1/1p3pp1/4pn1p/2q1N1PP/1b1p4/pP1Q4/P1P1RP2/1KBR4 b - -|f6d5 g5h6 d5c3 b1a1 c5c7 d1g1 c3e2 g1g7|2461|m
1YmJo|8/7k/5rp1/1P2p3/4P1KP/4bB1P/1R6/8 w - -|b2b3 e3f2 g4g5 f6f4 f3g4 f2c5 h4h5 c5e7|2461|cu
16aJt|6k1/3Q1p1p/pp2p3/2r2n2/P3P1p1/1P3bPq/5K1P/2B2B1R b - -|h3h5 d7e8 g8g7 c1b2 e6e5 b2e5 c5e5 e8e5|2461|y
04IsZ|5k2/2rR1pp1/5b1p/1P5P/P1B5/1K2r3/8/3R4 w - -|b3b4 f6c3 b4b3 c3d4 b3a2 c7d7|2461|js
0bZUG|8/2k3p1/2N1p2p/1P2P2P/8/3K2b1/8/8 b - -|c7b6 d3e4 b6b5 c6d4 b5b4 d4e6|2461|y
0wuAB|4r1k1/pb3ppp/8/8/2q5/5P2/PPPQNKnP/R6R w - -|h1g1 c4h4 f2g2 h4g4 g2f2 g4f3|2463|hm
0QiQF|rnb1kb1r/pp1ppppp/5n2/8/3P1B2/5N2/PqPN1PPP/R2QKB1R b KQkq -|d7d6 d2c4 b2b4 c2c3 b4c3 f4d2|2463|v
0Nk6p|5b1r/1B2kbp1/5p2/3ppP1p/8/r5N1/1K4PP/2R4R b - -|e7d8 c1c8 d8d7 h1c1 f8d6 c8h8|2463|qu
0B4kv|3r4/5kpp/P2b2p1/1B6/4R3/1P3n2/3P1PKP/8 b - -|f3d2 e4e8 d8e8 b5e8 f7e8 a6a7|2464|mn
1kA33|8/3q4/2p1p3/1pPpQ1P1/1P1PpPk1/4K3/8/8 b - -|g4g3 f4f5 g3g4 f5e6 d7a7 e5f4|2464|jC
0gyoe|8/p4ppp/1p2k3/2p3P1/P1P2K2/4P2P/P7/8 w - -|h3h4 f7f6 g5f6 e6f6|2465|z
1hwaT|r3r1k1/1pp2ppp/p7/3P1qn1/1P1Q4/N4PP1/P3P2P/R2R2K1 w - -|g1f2 e8e2 f2e2 a8e8 e2d2 g5f3 d2c1 f3d4|2465|gmop
0WhIt|8/5pk1/7p/5K1P/5RP1/8/8/r7 w - -|g4g5 a1a5 f5g4 h6g5 f4b4 f7f6|2465|vA
0Qlv0|6k1/6q1/p4p1Q/1p3P2/2bBp1r1/2P4R/P4K2/8 w - -|d4f6 g4g2 f2e3 g2e2 e3f4 e2f2|2466|y
0g242|6R1/2p5/1p1p1r2/1P1P2k1/2Bn4/1P3pK1/8/8 b - -|g5f5 c4d3 f5e5 g8g5 d4f5 g3f3|2466|o
1VqcY|6k1/q4pbp/3r2p1/1p2p3/2pn4/P2P1B1P/1PP2QP1/R4RK1 w - -|d3c4 e5e4 f3e4 d4e2 g1h1 a7f2 f1f2 e2g3|2466|hjoy
0Y6Td|8/8/1K3p2/p5b1/P1B3P1/1P2p2k/8/8 w - -|b6a5 h3g4 c4e2 g4g3 a5b5 g3f2 a4a5 f2e2|2467|B
05MpP|8/1p2b3/p1p1p1k1/P3P3/2K2BP1/2P5/8/8 b - -|e7g5 f4g5 g6g5 c4c5 g5g4 c5b6 g4f4 b6b7 f4e5 b7a6|2468|B
1a0Ku|3R2rk/p4p1p/4p3/4P2P/2p2P1n/6N1/r4P2/3R1K2 b - -|h7h6 g3e4 f7f5 e5f6|2468|u
0WB96|r1b1r1k1/pp3p2/6p1/1R3qB1/P1Q5/2bpP3/3N1PP1/4K2R b K -|c3d2 e1f1 e8e3 g5e3 f5g4 c4g4|2468|v
1IKYi|8/8/4K2k/6pp/5r1P/7R/8/8 w - -|h4g5 h6g5 e6e5 h5h4|2469|vA
1XUKI|r1bq1rk1/p1pp1pp1/3b2n1/1B4P1/8/2P2N2/PPQN2P1/3K3R b - -|a8b8 b5c4 d6h2 c2g6 d7d5 g6h5|2469|h
1l8no|8/8/2k3p1/p5Kp/P1p4P/6P1/2P5/8 b - -|c6c5 c2c3 c5d5 g5f4|2470|uvwz
1VOlx|8/1Pk5/2PN4/6np/4p3/8/3K4/8 b - -|g5e6 d6e8 c7b8 e8f6|2470|B
0ktJb|r3k2r/p4pp1/2pnp2p/1p1qN2P/1B1P1bP1/3Q1P2/1PP5/1K1R1R2 b kq -|d6c4 e5g6 f7g6 d3g6 e8d8 g6g7 h8e8 g7f6|2470|m
0dz2E|6k1/p5pp/2b5/2P2p2/4p3/1P2Q1P1/Pq1p3P/3R3K w - -|d1d2 b2c1 h1g2 c1d2 e3d2 e4e3 g2f1 e3d2|2471|jmnp
0bDMp|k7/1pp5/4p3/5p2/2PQ2P1/1P3K2/P3RP1q/6r1 w - -|e2e6 h2h1 f3e3 g1e1 e3f4 e1e6|2471|i
0mz5Z|8/7p/4kpp1/pp1p4/3P1KPP/1PP5/P7/8 w - -|a2a4 b5a4 b3a4 h7h6 f4f3 g6g5|2471|uz
14fB3|2rr4/1p3pkp/p3P1p1/5n1P/2P2q2/1PN5/P2RQ1P1/3R3K w - -|e2f3 f4h4 h1g1 d8d2 d1d2 h4e1|2471|y
0tZe3|r3k1nr/pp1qb1pN/2n1p1p1/3pP3/5B2/P2Q4/1P3PPP/RN2K2R b KQkq -|h8h7 d3g6 e8f8 g6h7 g7g5 f4d2|2473|g
1cXqV|5rk1/3b1pp1/3N3p/2nPP1n1/2p3P1/q5NP/2B2R1K/5Q2 b - -|c5d3 d6c4 a3c5 c2d3|2473|k
1DyMI|5rk1/rp2bppp/1Qn1p3/3q4/3P4/4BN2/PP3PPP/R4RK1 w - -|a2a3 a7a6 b6b7 a6a7 b7b6 f8b8 b6c6 d5c6|2473|l
1AlBG|1r4k1/2p4p/3p2n1/3q4/p6P/P2B2Q1/1bPK4/3R3R w - -|h4h5 b2c3 d2c3 d5a5 c3d4 a5c5|2474|mp
0t1CM|5k2/p4ppp/5n2/3pp3/8/1P2P1N1/q4PPP/2Q3K1 b - -|a2b3 c1c5 f8g8 c5c8 f6e8 c8e8|2474|c
19Dmy|2r5/8/p3k1p1/1p5p/1bn2PP1/3R1K2/8/2BR4 w - -|c1e3 h5g4 f3g4 c4b2 d3d8 b2d1|2474|g
0ejFe|r5k1/p2R1p1p/q2R2p1/2r1Pp2/2p5/2P5/P3Q1PP/6K1 b - -|c5c6 e5e6 a6b6 g1f1|2474|v
0BIxi|8/6p1/3k2p1/5PPp/4K2P/8/8/8 b - -|g6f5 e4f5 d6e7 f5g6 e7f8 g6h7 f8f7 h7h8|2474|z
0K4vt|2Q5/4b3/r3r1pk/5p2/p3p3/8/1P3PPK/8 b - -|a6c6 c8h8 h6g5 g2g3 g5g4 h2g2 f5f4 h8h3 g4g5 h3h4 g5f5 h4f4|2475|cu
0yGip|8/P6p/1Q4pk/8/4P3/5Pp1/q5P1/6K1 w - -|g1f1 a2d2 b6d4 d2d4|2475|C
14VBk|5r2/4p2k/1Q1n2pp/pP1P4/2P2p2/7q/4PP1P/2R2RK1 w - -|b6d4 f4f3 e2f3 f8f5 d4g4 f5g5|2475|h
1IrhG|3q1r1k/3Q2pp/7r/1Np1B1N1/P7/1P2n3/6P1/R4R1K w - -|e5h2 f8f1 a1f1 h6h2 h1h2 e3f1 h2g1 d8d7|2475|p
0B4Hl|r3k1nr/p4p1p/b1n5/3pP3/1ppP2pN/2P1q1P1/PPK1B1P1/RN1Q1R2 w kq -|h4f5 b4b3 a2b3 c6b4 c3b4 c4b3|2476|cmr
0FVQE|6k1/1RQ2pp1/7p/4P1n1/8/2P3BP/1P3PPK/q2r4 w - -|b7b8 g8h7 g3h4 d1h1 h2g3 h1h3 g2h3 a1g1|2476|m
1O0Fw|7r/5R2/4R3/p3Pp1k/2p3pp/6PP/r4P2/6K1 b - -|h5g5 f2f4 g4f3 f7g7 g5h5 g3g4 f5g4 h3g4|2476|cA
0cZWw|2knR3/1pp2p2/1r3Ppp/2Np2q1/3P4/P1P3Pb/1QP4P/1R4K1 w - -|b2a2 g5d2 e8d8 c8d8 a2d5 d8c8|2477|v
0oLqZ|8/8/7p/3k1pp1/8/2P2KPP/8/8 w - -|g3g4 f5f4 f3e2 d5e4 e2d2 e4f3|2477|uwz
0BJkQ|2q2k2/p3npb1/1p4p1/3p4/4rB2/8/PP1Q1PPP/R2R2K1 w - -|f2f3 c8c5 g1h1 e4d4 d2e3 e7f5 e3c1 c5c1 a1c1 d4f4|2477|k
04Wkb|8/p7/4p3/2N1Pk1p/1P1pnP2/6PK/8/8 w - -|c5e4 f5e4 h3g2 h5h4 g3h4 e4f4|2478|o
0dMmo|4Q3/pp3r1k/4P2P/3p1p2/8/2PB4/P2K4/6q1 b - -|g1f2 d3e2 f2f4 d2d1 f7c7 e6e7 c7e7 e8e7|2478|nv
0htkQ|r1bq1rk1/1p3pb1/p3p1p1/2p3Np/2n1Q2P/P1BP4/1PP2PP1/R4RK1 w - -|c3g7 c4d6 e4e5 f7f6 g7f6 f8f6|2479|g
1PwuR|rnbq1rk1/pp2b1p1/2p1p1P1/3p1Pn1/2P5/1P2P3/PBQP1P2/RN2KB1R b KQ -|e6f5 c2d1 f8f6 d1h5 f6g6 h5g6|2479|u
0EUim|3Rbk2/q7/5Bpp/1BP5/1p6/4PP1P/6P1/6K1 b - -|a7c5 b5e8 c5e3 g1f1|2479|v
0yUTj|8/8/3p4/2b1p3/1pK1P3/3P4/1R6/2k5 w - -|b2b4 c5b4 c4b4 c1c2 b4c4 c2d2 d3d4 d2e3 d4e5 d6e5 c4d5 e3f4|2479|w
0DuJ3|r2q1rk1/pp2bpp1/3p1n1Q/3Np3/2BpP3/3P1b2/PPP2P1P/R3K1R1 b Q -|f6h5 e1d2 f8e8 g1g7 h5g7 a1g1 e7f8 d5f6 d8f6 h6f6|2480|ghmq
1cEEq|r1k1r3/p1pbb3/2p5/7Q/1pq4P/1N6/P4PP1/3RR1K1 b - -|c4g8 d1d7 c8d7 h5f5 d7d8 b3a5|2480|mp
0843V|4kb2/8/5P2/P3K2p/7P/1p6/b7/2B5 b - -|f8h6 a5a6 e8f7 a6a7 h6c1 a7a8q|2480|nB
0Zsf7|r5k1/P5pp/2P5/3P4/2n1p3/7P/6P1/R5K1 b - -|g8f8 a1b1 a8a7 b1b8 f8e7 b8b7 e7d6 b7a7|2480|u
06rFK|5k2/8/3KP3/5P2/8/5n2/5P2/8 b - -|f8e8 f5f6 e8f8 f6f7 f3h4 e6e7 f8f7 d6d7|2481|nvwyB
1kaJd|rnb2rk1/ppp1q1p1/1b1n1pN1/6BQ/3P4/8/PPP3PP/RN3RK1 b - -|e7e8 h5h8 g8f7 f1f6 g7f6 h8h7 f7e6 g6f4|2481|cmy
0PFqt|8/5ppp/4k3/8/5PPP/8/6K1/8 w - -|f4f5 e6e5 g2f3 h7h5 f3g3 e5e4 f5f6 g7g6|2481|vz
0U52w|1r3q2/7k/pp6/2pnp3/P1Np4/1P1P4/2PQ3P/4R1K1 w - -|e1e5 f8f3 d2g5 b8g8 g5g8 h7g8|2481|hq
19XPl|3R4/p4p1k/4b1pp/4B3/5P2/1r4q1/6P1/3Q2K1 b - -|g6g5 d8h8 h7g6 f4f5 g6f5 e5g3|2481|j
1XXnu|rn1qkb1r/p2b1ppp/4pn2/1p2N3/2pP1B2/2N1P3/1P3PPP/R2QKB1R b KQkq -|f8b4 d1f3 f6d5 e5f7 e8f7 f4g5|2482|jmx
0fp52|5rk1/Q3Rp1p/3p4/4p3/8/2qPPNP1/P1r3PP/5RK1 w - -|f3g5 c3d2 a7b7 d2e3 g1h1 c2c1|2482|g
0sgmJ|6k1/1p3r2/p2bq2p/3pp1RN/8/3P1r2/PP1Q1P1P/6RK b - -|h6g5 d2g5 g8f8 g5d8 e6e8 d8d6 e8e7 d6b8|2482|oy
0ta9x|1r6/p1p1k1b1/2Bp4/4p3/PP1nNp2/K1P3qP/4RnP1/R1BQ4 w - -|e4f2 g3c3 a3a2 c3c4 a2b1 d4e2|2482|g
08wbB|8/ppk4p/2pp2p1/3P2P1/PPP1K1P1/8/8/8 b - -|c6d5 e4d5 c7d7 a4a5 d7e7 a5a6 b7a6 d5c6|2482|uwz
0June|8/2p5/1pk5/5p1p/1PpP1K1P/2P5/8/8 b - -|c6d5 f4f5 c7c6 f5f4 d5e6 f4g5|2482|z
1RB66|2kr4/p1q3pp/2p2r2/2b1pb2/N7/1B6/1P2QPPP/R4RK1 b - -|f5d3 e2g4 d3f5 g4f5 f6f5 b3e6 c8b8 a4c5|2482|gmy
04l33|r1b2rk1/ppq2ppp/8/2bQn3/5B2/2N3P1/PP2N2P/R4R1K b - -|c8d7 f4e5 c7c8 e2d4 c5d4 d5d4|2483|u
02ZOs|2R5/8/8/1p6/nk6/1p6/1K6/8 w - -|b2b1 b4a3 c8c6 b3b2 c6a6 a3b3 a6a4 b3a4 b1b2 a4b4|2483|nvw
0el5f|8/rB6/P1Pk4/1P2p3/7p/5P2/K7/8 b - -|h4h3 b5b6 h3h2 c6c7|2483|n
0HWsC|5rk1/6pp/1pp5/3pb3/4n3/1PN2Q2/P5PP/R6K w - -|f3e3 e4f2 h1g1 e5h2 g1h2 f2g4 h2g3 g4e3|2485|gmp
0uRvJ|6k1/pp6/4N1p1/2pP4/1PP4p/2Q1B3/1P2K1q1/7r w - -|e2d3 g2f1 d3c2 f1d1|2485|b
0gxtO|8/2Q5/1p4pk/1Pp5/P1Ppq3/7P/5K2/8 w - -|c7b6 e4e3 f2g2 d4d3 b6d8 d3d2|2486|nC
0MzpC|3R4/5k2/7p/1p2K3/1Pp5/P7/4b2P/8 w - -|d8d5 c4c3 d5d7 f7g6 d7e7 c3c2|2487|nv
0T7Zc|6k1/p1q2p2/1p2pPpp/2p5/2P4P/3Q4/PP3PP1/6K1 b - -|c7f4 d3d8 g8h7 g2g3 f4c1 g1g2|2487|vC
0hEqW|8/8/3k1p2/p2p1p1p/P2P2pP/4PPP1/4K3/8 w - -|e2d3 g4f3 d3d2 d6e6 d2e1 f5f4 e1f2 e6f5 e3f4 f5e4 f4f5 e4d4|2487|z
1B6oB|2k5/6pp/1KP2p2/4r3/2B5/8/8/8 b - -|e5e8 c6c7 e8e5 c4a6 c8d7 c7c8q|2487|ny
1jM8u|8/k6p/5pp1/7P/6K1/5P2/5P2/8 b - -|a7b7 h5g6 h7g6 f3f4 b7c6 f4f5 g6g5 g4h5 c6d5 h5g6 d5e5 f2f3|2488|uvwz
0T8cs|8/1p6/p2Pk1K1/n1P2p2/7P/8/8/8 b - -|a5b3 h4h5 f5f4 h5h6 f4f3 h6h7 f3f2 h7h8q f2f1q h8e8 e6d5 d6d7|2488|nuB
1lmLR|5rk1/pp1b2p1/1q2P1p1/3p4/8/1P2R3/PB3rPP/R2Q2K1 w - -|b2d4 f2f1 d1f1 f8f1 g1f1 d7b5 f1g1 b6d4|2489|ghp
03DIX|4rrk1/5pp1/3p3p/p1p5/2q1P3/4Q3/PP3P2/1K2R1R1 b - -|g7g5 e3g5 h6g5 g1g5 g8h8 e1h1|2489|cm
0lLtd|8/7p/3k4/4pPp1/1pK3P1/8/7P/8 b - -|h7h5 g4h5 e5e4 c4b4|2489|z
0lrwu|8/8/5kpp/8/4B3/2p2K2/8/8 w - -|f3f4 g6g5 f4e3 f6e5 e4g6 g5g4|2489|vB
1AUbZ|5Q2/1p1k1p2/1r2p1p1/3pP3/2r5/5qP1/5P1P/1R3RK1 b - -|c4c6 b1b6 c6b6 f1c1 b6c6 c1b1 b7b6 b1a1|2489|uv
0V4h2|8/pp6/7Q/kNbr1b2/P7/2K1P1P1/1P3r1P/R3R3 w - -|h6h8 c5b4 c3c4 d5c5 c4b3 f5e6|2489|cy
1juYP|3r4/8/3p2k1/p1pP1r2/1pP2qp1/1P3P2/PQ2RNP1/6K1 b - -|g4f3 e2e4 f4g5 e4g4 g6f7 g4g5|2489|h
1FCdw|4r3/8/P1R5/5k1p/6r1/1P6/1B4P1/6K1 b - -|g4g6 c6g6 f5g6 b3b4 e8a8 b4b5|2489|uv
0u8BE|8/8/1p2k2p/pP2pp1P/P3P3/4KP2/8/8 b - -|f5e4 e3e4 e6f6 f3f4 e5f4 e4f4 f6e6 f4e4|2490|vwz
1fVFe|4rr2/pb3p1k/1p3P1b/2p3pR/4P3/3B4/P1P1K3/6R1 b - -|f8g8 h5h6 h7h6 g1h1 h6g6 e4e5 b7e4 d3e4|2490|cjmpy
1WbmU|4r2r/1k4p1/1pb1qp2/4p2p/1Q1b3P/6P1/3B3K/RR6 b - -|d4a1 b4b6 b7c8 b6b8 c8d7 b1b7 c6b7 b8b7 d7d8 d2a5 e6b6 a5b6|2491|c
152DD|8/8/K1p3k1/P1Pp4/2nP4/4pN2/8/8 w - -|f3e1 g6f5 a6a7 c4a5 a7b6 a5b3 b6c6 f5e4 c6d7 b3d4|2491|B
0s9eK|r2qr1k1/4bppp/p3pn2/3pB3/1p1P4/2PB2RP/PP3PP1/R2Q2K1 b - -|b4c3 g3g7 g8g7 d1g4 g7f8 g4g5|2491|hmpy
0Vsyf|r6k/ppp1b1pp/5r2/4p3/4Ppq1/P4N2/1PP1QPN1/R1B2RK1 w - -|f3d4 f4f3 d4f3 f6g6 f3h4 g4e2 h4g6 h7g6|2492|gu
0bhT5|r2q1rk1/1R5p/4Rpp1/p2n4/2Qp4/2P2P2/P5PP/6K1 b - -|d4c3 e6e7 d8e7 c4d5 e7f7 b7f7 f8f7 d5a8|2492|hmo
1GMPR|2kr1b1r/pbpp3p/1p3p2/2q5/2BQ4/2N5/PPP2PPP/4RRK1 w - -|d4f6 c5c4 f6h8 c4g4 c3e4 b7e4 e1e4 g4e4|2494|m
16wa6|r4rk1/ppq4p/4pBp1/4P1Q1/7R/2p4R/Pn4PP/6K1 b - -|c3c2 g5g6 h7g6 h4h8 g8f7 h8h7 f7e8 h7c7|2494|imy
1C4d6|rn3r1k/2p3b1/1pqppp2/p6p/3P3P/1PP2P2/3NB2B/1Q1K2R1 b - -|c6c3 b1g6 c3a1 d1c2|2495|v
14Qov|2kr4/pp1bqp2/4p1p1/3pP2r/2pPP3/2P2Q2/PPB4P/2R2R1K w - -|f3f7 h5h2 h1h2 d8h8 h2g3 e7g5 g3f3 h8h3 f3e2 h3e3|2495|mpy
1PXGg|4k2r/5pp1/2B1p2p/qp2P3/1bpB1P2/r7/1Q3P1P/2R3K1 b k -|e8e7 d4b6 c4c3 b6a5 c3b2 a5b4 e7d8 c1d1|2495|g
1Kcuy|4r1k1/1b2r1q1/pp1b4/5B2/1P1p1PNp/7P/P2Q2P1/2R1R2K b - -|d6f4 e1e7 f4d2 e7e8|2495|y
1GV46|8/2k2p2/2p2p1p/1pKp4/3P1PPP/2P5/8/8 b - -|c7d7 h4h5 d7c7 g4g5 f6g5 f4g5 h6g5 h5h6|2496|uz
0wRTd|2rq1rk1/1b3ppp/p2bpn2/1p1pN1P1/2nP1P2/2PBB3/PP1N3P/R2Q1R1K b - -|f6d7 d3h7 g8h7 d1h5 h7g8 f1f3|2496|mpvy
1RQmf|6k1/pp1b3p/4p1p1/2r4P/3q4/1B6/PP3PP1/3Q2KR b - -|d4b2 d1d7 b2a1 b3d1|2497|fhv
0tdso|N1k5/2P3p1/5p2/1pK3pP/6P1/p1P2P2/b7/8 w - -|c5c6 a2d5 c6d5 c8d7 d5c5 a3a2|2497|mn
1THO5|8/4k1p1/4Pp2/1b1p1P2/pP1P1K2/B7/8/8 b - -|b5c4 b4b5 e7d8 e6e7 d8e8 b5b6|2497|jnB
12d1f|8/8/4k3/p2ppp2/P2PP2p/3K1P1P/8/8 w - -|d4e5 f5e4 f3e4 e6e5|2497|rz
0BNSS|r4qr1/1pp1k3/p3P3/Pb2pP1p/2N3n1/1PP4p/2B1Q3/4RR1K b - -|a8c8 f5f6 g4f6 e2e5 b5c6 c2e4 f6e4 f1f7 f8f7 e6f7|2497|gjmnoy
1GW8w|6k1/1p3pp1/4p3/p1p1P2p/P1P2K1P/1P2P1P1/8/8 b - -|f7f6 e5f6 g7f6 e3e4|2498|vz
0F7ew|5nk1/8/2P2p1p/pB2p3/1P6/r4N2/5PPP/5K2 b - -|a5b4 b5c4 g8g7 c6c7 a3a8 c4a6 f8e6 c7c8q a8c8 a6c8|2498|nu
1jCK9|5r1k/p3b1pp/4Q3/qp2B1N1/3PP1P1/2r4P/PP6/R3K2R w KQ -|e6e7 c3c1 e1e2 c1c2 e2d1 a5d2|2499|cjy
0f3zy|6k1/1R4pp/4pn1r/3pN3/3P1PK1/4P3/5r1P/4R3 w - -|g4g3 f6e4 g3g4 h6h4 g4h4 f2h2 h4g4 h7h5 g4f3 h2f2|2499|cmp
0FhL1|3rr2k/1B3p2/3b3p/p1p2R2/P1P4q/1P5P/2Q5/5R1K w - -|b7g2 h4g3 c2b2 d6e5|2499|v
1boDw|8/p1p3b1/1p1k4/3P1p1p/P1P2P2/3K3P/5B2/8 w - -|f2d4 g7d4 d3d4 h5h4 a4a5 a7a6 d4d3 d6c5|2501|uwB
0hzaz|8/1pp2k2/7p/r2PNb2/2P4P/1PQP4/r3q3/1NK3R1 b - -|f7e8 g1g8 e8e7 c3b4 e7f6 g8f8 f6e5 f8e8|2501|my
0lBhP|8/6pk/2QN3p/1p1pq2P/p1P5/1P6/P5P1/6K1 w - -|c6e8 e5e8 d6e8 d5c4 b3c4 b5b4 e8d6 b4b3 a2b3 a4a3 d6e4 a3a2|2501|nu
0G4py|8/6p1/3k1p1p/pp1Pp3/4P1PP/1P1K4/1P6/8 b - -|d6c5 b3b4 a5b4 h4h5 c5d6 d3c2|2501|uvwz
0e24f|r7/5pkp/4q1p1/2BpPpQ1/3P1P1P/8/6PK/8 b - -|a8a2 g5d8 h7h6 c5e7 e6e7 d8e7|2501|u
1I0S8|8/4kpp1/4p3/p2pP2P/P2P2K1/4P3/8/8 b - -|f7f6 h5h6 g7h6 g4h5 e7f8 h5h6 f6e5 d4e5|2501|z
04ktP|8/R7/2k1K3/3p4/P2P4/1rp5/8/8 w - -|a7a6 b3b6 a6a5 c6c7|2502|jvA
1KDjl|1r3rk1/p3ppbp/3p2p1/7P/q3PPP1/PPpR3Q/2P5/1KB4R w - -|h5g6 b8b3 b1a2 f8b8|2502|qv
002e8|r3nrk1/1b3pp1/4pb2/p3q3/1p1N4/3B2R1/PPPQN2P/1K4R1 b - -|a8d8 d2h6 g7g6 g3h3|2502|hv
19CL4|1k2r3/2p2p2/ppq4p/2N3p1/1Q6/P3nP1P/1PP3P1/1K2R3 w - -|c5a6 b8b7 b4b3 e3c4 e1e8 c4d2 b1a2 d2b3|2502|gmv
08J9l|8/1R6/8/k7/1R6/3K2P1/4rr2/8 w - -|d3c4 e2e4 c4c5 f2c2 c5d5 e4b4|2503|oA
0Yitd|1r3n2/R1p1k1pp/2B1b3/1P1PP3/8/8/3n2PP/6K1 b - -|e6g4 d5d6 e7e6 d6c7 b8c8 b5b6|2503|hn
1MF7h|5rk1/3R1ppp/p1Q5/1pp1P1P1/7P/8/q4PK1/8 b - -|c5c4 e5e6 f7e6 c6e6 g8h8 e6f7 f8g8 d7e7 a2d2 e7e8 d2d5 f7d5|2503|u
07joG|4R3/6p1/2K4p/8/4p3/3p1k2/5P1P/8 w - -|e8d8 f3f2 c6c5 e4e3 d8d3 e3e2 d3d7 e2e1q|2503|nA
1VW69|5k2/5p2/1P1K1P2/2N1P3/8/8/8/7q b - -|h1a8 b6b7 a8b8 d6c6 f8e8 c5a6 b8b7 c6b7|2504|nv
10Rd4|8/4k3/p3p1K1/Pp2P2p/5P2/8/8/8 b - -|e7d7 g6f7 d7c7 f4f5 b5b4 f5e6 b4b3 e6e7 b3b2 e7e8q b2b1q e8e7|2504|nz
0DQGU|6k1/1p3p2/p7/P1N3p1/3PP3/5K1p/7q/5Q2 w - -|f1f2 h2f4 f3e2 h3h2|2504|n
0i4s6|5k2/8/R4K1p/1p3P2/8/8/8/4r3 b - -|e1e8 f6g6 e8e3 a6a8 f8e7 f5f6 e7d6 f6f7|2505|nyA
1LK6V|8/8/p3p3/1p1k4/3P4/PP1K4/8/8 w - -|d3c3 d5e4 a3a4 e4e3 a4b5 a6b5 b3b4 e3e4|2505|z
1K62c|7r/P6P/8/8/2N2kp1/5p2/4pK1R/8 w - -|h2h4 h8e8 h4g4 f4g4 c4e3 e8e3|2505|u
0nLNQ|8/8/8/8/1p1K4/pk1N4/8/8 w - -|d4c5 a3a2 d3c1 b3c2 c1a2 b4b3 a2b4 c2d2 c5d4 b3b2 b4d5 b2b1q|2505|nvB
1bpKh|6k1/6R1/5K2/4P2p/5p2/8/4r3/8 b - -|g8h8 g7g5 f4f3 f6f7|2505|vA
1DLt9|r1b1r1k1/1p3pp1/2p5/2n1bNNp/2P3n1/P2BP2q/R7/3Q1RK1 b - -|g4e3 f5e7 e8e7 d3h7 g8h8 d1d8 e7e8 d8e8|2505|cgmq
0TWjp|8/1p4p1/5k2/1p2p1p1/2p1P1KP/P1P3P1/1P6/8 b - -|g5h4 g3h4 f6g6 h4h5 g6h6 g4f5 h6h5 f5e5|2505|z
0vHLT|3kr3/1p2r1P1/pP1Q4/3Pp3/8/6Bp/5P1K/5q2 b - -|e7d7 d6b8 d8e7 g3h4 e7f7 b8e8 f7g7 e8d7|2506|y
1PYoB|8/7p/8/p2p1p2/P4K1k/8/1PP5/8 b - -|h7h5 b2b4 a5b4 a4a5 d5d4 a5a6 d4d3 f4e3 b4b3 c2b3|2506|uz
16jAr|8/4k3/6p1/5p1p/7P/5KP1/5P2/8 b - -|e7f6 f3f4 f6f7 f4g5 f7g7 f2f3 g7f7 g5h6|2506|uwz
09gkF|1n1r3r/1kq1b1p1/1N2p3/1Pp5/Q2pb3/P3P1P1/1B4B1/2RR2K1 w - -|g2e4 b7b6 g1g2 e7h4 g3h4 h8h4|2506|f
1D34i|8/R2k1p2/5Ppp/2r1P3/5K2/8/8/8 b - -|d7e6 a7e7 e6d5 e7d7 d5c6 d7f7|2507|yA
1QMv8|8/7k/1p1pKP2/3P4/1P2P3/8/1r6/8 b - -|h7g8 e6e7 b2f2 e4e5 b6b5 e5e6|2507|A
02eak|3Q4/1N4pk/p2P3p/1b3p2/3q4/P6P/2P2KP1/4R3 w - -|e1e3 d4d2 f2f3 b5c6 f3f4 d2d4|2507|g
1NC18|8/8/8/7p/8/3pNk1P/2pK4/8 w - -|e3f5 f3g2 h3h4 g2h3 f5d4 h3h4|2507|B
0gNrr|8/p5p1/7p/4k3/PPK1pp2/7P/5PP1/8 b - -|g7g5 b4b5 h6h5 a4a5 g5g4 h3g4|2507|uz
0zjvV|8/8/8/2pkq3/6K1/P7/2Q5/8 w - -|c2d3 e5d4 d3d4 d5d4 a3a4 d4c4 a4a5 c4b5|2507|C
1JKau|8/8/7p/p2pk2P/1p2p1P1/1P2P1K1/P7/8 b - -|d5d4 e3d4 e5d4 g3f2 d4e5 f2e3|2508|wz
0HvAk|r4rk1/ppp2p1p/1bnp2q1/3NPR2/2BP4/3QP2P/PP4P1/6K1 b - -|a8e8 d5f6 g8h8 f5h5 g6h5 f6h5|2508|g
1ENyO|r2qr1k1/pb3ppp/3b1n2/2p3Q1/8/1PB4P/P4PP1/RN1R1BK1 b - -|d6h2 g1h2 d8d1 b1d2 d1h5 c3f6|2508|hmu
17NRe|8/2nk3p/3p2p1/1p1P1pPP/3K1P2/8/4B3/8 b - -|d7c8 h5h6 b5b4 e2h5 g6h5 g5g6|2509|mq
1klPI|8/2k2p1p/2r1p1p1/3pP3/1R1P4/7P/P4KP1/8 w - -|a2a4 c6b6 b4b6 c7b6|2509|A
01zXk|6k1/5p2/4p1r1/2Q3P1/7P/8/r7/6K1 b - -|f7f6 c5c8 g8h7 c8b7 h7h8 b7b1|2509|yC
0NTHi|8/8/p2k4/1p2p3/2P1K1p1/P4P2/8/8 w - -|c4b5 g4f3 e4f3 a6b5 f3e4 d6e6|2509|rvz
09bNT|6k1/p2q2p1/1p5p/8/4RP2/1P3QPK/P2r3P/8 w - -|g3g4 h6h5 h3g3 h5g4 f3g4 d2g2 g3g2 d7g4|2509|hop
1fAxC|8/8/p2k1p2/1p3Pp1/1P1K3p/2P2P1P/8/8 w - -|c3c4 b5c4 d4c4 d6e5 c4c5 e5f4 c5b6 f4f3 b6a6 g5g4|2509|z
1HpVC|2k5/ppp2p1p/2qr1p2/8/3Q2r1/2PB2Pb/PP3P1P/R3R1K1 w - -|d3f5 d6e6 e1e4 g4e4 d4e4 c6e4 f5e4 e6e4|2509|v
0Y1pD|5rk1/2q2ppp/3p3P/p2B4/4P1R1/5QP1/2r2P2/b5K1 b - -|a1f6 f3f6 c7c3 g4g7 g8h8 f6f5 c3e1 g1g2 c2f2 f5f2 e1f2 g2f2|2509|h
05ZV5|8/8/3k4/1P2pppp/2K5/5PP1/7P/8 b - -|h5h4 g3g4 e5e4 g4f5 e4f3 c4d3|2510|vz
1m5zX|8/5p2/3K1pp1/7p/8/2k5/5PPP/8 b - -|f6f5 d6e7 c3d3 e7f7 d3e2 f2f4 h5h4 f7g6|2510|uz
0oYdb|2R2r1k/6bp/4Q1p1/p2P4/3pP3/5PPK/1q5P/8 b - -|b2b4 d5d6 b4b5 c8f8 g7f8 d6d7 b5g5 e6e8|2510|hn
0lr7T|b5k1/5p1p/5Pp1/2p1P3/2Pp4/1P4N1/2K4P/8 b - -|g8f8 c2d3 f8e8 g3e4 a8e4 d3e4 e8d7 b3b4 d7e6 b4b5|2511|v
1hfZQ|8/p7/1p4p1/1P5p/2P2k1P/3K1P2/6P1/8 w - -|d3e2 f4g3 e2e3 g3g2 e3f4 g2f2 f4g5 f2f3 g5g6 f3g4|2511|z
0KTjI|8/7K/5k2/p3pp2/P4P1P/8/8/8 w - -|f4e5 f6f7 h7h6 f5f4 h4h5 f4f3|2511|uvz
0xw1b|r3r1k1/ppp2pp1/3p1q1p/5P1Q/8/2Pn1R2/PP1B2P1/5RK1 b - -|d3b2 f3g3 g8f8 g3g6 f7g6 f5g6|2511|hm
1O8TT|8/2p2p1p/8/2K5/1P6/4k3/6PP/8 b - -|e3f2 g2g4 f2f3 h2h3 f7f5 g4f5|2512|uz
095uu|8/7p/pP2k1p1/5p2/2K1p3/P4P2/6PP/8 b - -|e6d6 f3e4 f5e4 a3a4 a6a5 c4d4|2512|uz
1831Y|r7/7p/5kp1/2p2p2/1bPp3P/1P3RP1/P3RP2/5K2 w - -|f3f4 d4d3 e2e3 a8d8 e3e1 d3d2 e1d1 d8e8|2512|nuv
1I8J3|8/5pp1/1pp1k3/1p2P1p1/1P2K3/2P3P1/1P3P2/8 b - -|c6c5 b4c5 b6c5 b2b4 c5b4 c3b4 g5g4 e4d4|2512|vz
1CIHP|8/1p1P2kp/8/1p1Q4/2n4r/n3q2P/6PK/2R5 b - -|c4b6 d5g8 g7g8 d7d8q g8f7 c1c7|2512|gnp
04yi1|R7/7k/5K2/4P3/6r1/7p/8/8 w - -|a8a3 g4g6 f6f7 h3h2 a3h3 g6h6 h3h2 h6h2 e5e6 h2f2|2513|nA
1NtGT|8/1pb1k3/p3b3/P3ppPP/1Pp5/5P2/6K1/3R4 b - -|c7d6 h5h6 e5e4 d1d6 e7d6 h6h7|2513|mn
1bubE|2r5/5pk1/5p1p/8/1prp4/8/PRP2PPP/1R4K1 w - -|b2b4 c4b4 b1b4 d4d3|2513|A
0hQhN|8/6pp/P1k5/8/1p1p1p2/1P4PP/1K1R4/5r2 w - -|d2d4 f1f2 b2c1 f4g3 d4c4 c6b6|2513|A
1WZTh|8/8/3Kp3/3p1k2/2pP4/1pP5/1P6/8 b - -|e6e5 d6d5 e5e4 d5c4 f5f4 d4d5 e4e3 d5d6 e3e2 d6d7 e2e1q d7d8q|2513|nuz
0UbOc|r3kr2/p4p1p/b2bpQp1/3pN3/3p1P1B/2q5/P5PP/4RRK1 b q -|a6f1 e5f7 f8f7 e1e6 e8d7 f6f7 d7c6 h4e7|2514|gjkox
1aNrr|4rr1k/p1p3pp/3b4/4n3/4QB2/2P3Pq/PP3P1P/R2B1RK1 w - -|d1a4 f8f4 e4f4 e8f8|2515|mq
1IKZh|8/2k4P/p2p4/1ppP4/K1P5/1P6/P6Q/2q5 w - -|c4b5 a6b5 a4b5 c1f1 b5a5 c7b7 h2d6 f1e1 a5a4 e1b4|2515|cpC
1XDIO|Q4R2/1pp5/pk1p1B1p/8/4Pnn1/P7/1PP1r3/R6K w - -|a8c8 e2h2 h1g1 h2g2 g1f1 g4e3 f1e1 g2e2|2515|cy
0Skkq|5r2/2p4k/pp2q3/3p3B/3BnRbP/6r1/PPP1Q3/2K4R w - -|h5g4 e6h6 d4e3 g3e3 e2e3 f8f4|2515|h
0LHqw|2r5/5pkp/1q1p2p1/2rPp1PP/p7/P4Q2/1P2BP2/1K1R4 b - -|c5c3 f3f6 g7g8 h5g6 h7g6 d1h1 c3c1 h1c1 c8c1 b1c1|2515|ou
0sBhI|k7/p4p2/4p2r/3pP1p1/1RPP1p2/7P/3Q1KP1/7q b - -|h1h2 b4b3 f4f3 b3f3|2516|u
1NBRO|4k2r/1Q3ppp/4p3/2r3q1/P2P4/2N1n1K1/1P3PP1/R1B2R2 w k -|g3f3 g5g2 f3e3 c5c3 b2c3 g2b7|2516|gy
1Elhr|2k2b1r/1b3p1p/p2pp1p1/1p6/4P3/3PBP1P/PP2N1P1/2R3K1 b - -|c8d7 e3b6 b7c6 e2d4 f8g7 c1c6 g7d4 b6d4|2516|u
0QqEW|R7/7p/8/7P/1k4PK/pr6/8/8 w - -|a8b8 b4c3 b8a8 c3b2 h4g5 b3b6|2517|vA
037KQ|r1r3k1/pR3pp1/4p2p/2p5/4Q3/q2B3P/P1P2PP1/6K1 b - -|g7g6 e4f4 c8f8 d3g6 f7g6 f4h6 a3c1 h6c1|2517|j
0EXuq|8/8/8/3k2pp/4p3/1P2N1b1/P2K4/8 b - -|d5d4 e3f5 d4e5 f5g3 h5h4 g3e2|2517|gv
1c2le|5rk1/pppb1ppp/1b1p2q1/3P4/4rB1Q/2P2R2/PPB3PP/5R1K b - -|e4f4 f3f4 g6c2 f4f7 d7f5 f7f8|2517|y
1QaOv|8/8/8/6B1/5pbP/3kbB2/6K1/8 b - -|g4f3 g2f3 d3d4 g5f4 e3g1 f3g4|2517|vB
1UJZ0|6k1/7r/4p3/3P2p1/6p1/Q7/2P1R1Pq/6K1 w - -|g1f1 h2h1 f1f2 h7f7 f2e3 f7f3 g2f3 h1f3|2518|mt
1AtMC|8/8/K5p1/8/P2b2P1/2pk1P2/8/2B5 w - -|a4a5 d4e3 c1a3 d3c4 a6b7 c4b3|2518|B
0NFLE|4Q3/4Bnk1/8/2P1q1p1/3p1pP1/4pP2/8/5K2 b - -|d4d3 e8f8 g7g6 f8g8 e5g7 g8g7 g6g7 c5c6 e3e2 f1f2|2518|y
03LwQ|1r6/7p/3P2p1/2P5/6k1/4p1P1/5pP1/R4K2 w - -|c5c6 b8b2 c6c7 g4g3 a1a3 b2b1|2518|uA
19fMm|2k5/1p2qR1p/NQn1P3/8/K7/3r2P1/PP5P/3r4 b - -|d3d4 b2b4 c6b4 a6b4 d4b4 b6b4|2518|v
0sBdy|3r1rk1/ppqn1ppb/6Np/3B2bP/8/4P1N1/PP1Q2P1/R4RK1 b - -|c7g3 f1f7 h7g6 f7f3|2518|jm
08flf|1r1r2k1/p5pp/Q2Rp3/4p3/1P6/P3P2P/2q1KPP1/6NR w - -|e2f3 d8f8 f3g3 c2g6 g3h2 f8f2|2518|o
0aSuq|6rk/5prp/5R1Q/p3p3/2pqb3/6N1/1PP3PP/5R1K w - -|f6f7 g7f7 f1f7 d4d1 f7f1 d1f1 g3f1 g8g2 f1d2 g2g6 d2e4 g6h6|2519|jm
0tkjO|2r1r1k1/pp3ppp/8/3q2NP/1P2pn2/P2p1B2/1P1Q1P2/1K1R3R w - -|f3g4 e4e3 f2e3 c8c2 d2c2 d3c2|2519|n
1D8tf|8/8/6p1/8/6N1/4pk2/2K5/8 w - -|g4h2 f3g3 h2f1 g3f2|2519|vB
0IJza|B3rbk1/R6p/4bqp1/1p1pp3/8/Q1P3P1/1P3P1P/3R2K1 w - -|a3a6 f8c5 d1d2 e8f8 a6e6 f6e6|2520|q
1QKE0|8/p6p/1p2k1p1/4P1P1/4K2P/8/P7/8 b - -|a7a6 e4d4 b6b5 d4c5 e6e5 c5b6|2520|z
14A8U|8/6p1/2R5/r3KBkp/4P1p1/8/8/8 w - -|e5e6 g7g6 f5g4 h5g4|2520|l
1PnTl|5r2/8/pR4kp/2pPQpr1/P1P4q/5B2/4KP2/8 b - -|g6h7 e5e7 h7g8 b6g6 g5g6 e7h4|2521|g
0BPEg|R7/3k3P/3p4/2p2p2/8/3p4/7r/2K5 b - -|d7c6 h7h8q h2h8 a8h8 c6d5 h8h4|2521|nv
0fs1z|5rB1/7k/2P3pP/3pB1P1/2nP4/1b6/rb6/1K2RR2 b - -|h7g8 h6h7 g8h7 f1f7 f8f7 e1h1 h7g8 h1h8|2522|cmnpqy
0Vsmi|rnb1nrk1/pp2b1p1/2p1p3/5qPQ/2P5/2N1B3/PP3PP1/2KR3R b - -|b8d7 g2g4 e8f6 h5h8 g8f7 g4f5 f8h8 h1h8|2522|y
1D87E|1r1k2r1/p5pp/1b2Q3/3p2q1/8/8/PPP3PP/5R1K b - -|g5g6 e6g8 d8c7 g8d5 b8c8 f1f7 g6f7 d5f7|2523|fy
09whl|2r3k1/5p1q/p4Q2/1P4pp/P2Rp1P1/3p3P/5P2/6K1 b - -|a6b5 d4d5 h7g6 d5g5 g6g5 f6g5|2523|h
0k9Ni|8/pp4p1/8/2pk4/3p1PP1/5K1P/PP6/8 w - -|b2b3 b7b5 f4f5 c5c4|2524|uz
12lYH|r6r/p1R3pp/4p3/P3Q3/2kP4/1pP5/1P4qP/R3K3 b Q -|c4d3 e1c1 g2d2 d1d2|2524|bj
11vZK|5rk1/4R2p/Q5p1/1p6/2rP4/7P/P4q2/6RK b - -|f2d4 a6e6 g8h8 e7h7 h8h7 e6g6 h7h8 g6h6|2524|cmp
1BmZy|5N2/4k3/p3p3/3p4/2pn1P2/1p1P3R/1r1K4/1B4R1 w - -|d2c1 c4c3 g1g7 e7d6|2524|v
0U01C|2rq4/1p2kr1Q/p2pb1p1/4p3/3nN3/5P2/PPP3P1/2KR1BNR w - -|h7g6 c8c2 c1b1 d8b6 g6g5 e7d7|2524|v
14Tr3|5rk1/2Q2ppp/6q1/8/3B4/3b1p1P/P4K2/R2R4 w - -|d1d3 g6g2 f2e3 g2e2 e3f4 e2h2 f4f3 h2c7|2525|iy
15bTf|1R4k1/3q1pb1/p3p1p1/3r4/P4Q2/4B3/5PP1/6K1 b - -|g7f8 f4b4 d5d1 g1h2 d7d6 b4d6|2525|h
0Nj3Z|7k/1p4pp/p7/2Pq4/PP2p3/2Q2p1P/5PP1/6K1 w - -|b4b5 d5d1 g1h2 d1f1 h2g3 f3g2|2525|nC
0bZsE|2rq1r1k/pb3ppB/1pn2b1p/4p1N1/3P3P/2P2N2/PPQ2PP1/R3K2R w KQ -|h7g8 e5e4 c2e4 f8e8 f3e5 h8g8|2525|gh
08Zb0|8/6pp/5p2/5KP1/3k1P2/7P/8/8 b - -|d4e3 h3h4 f6g5 f4g5 e3f3 h4h5 f3g3 h5h6|2526|uz
1AOdr|4k2r/pp3pp1/2r1pbp1/3p4/3q4/2NB4/PPP3PP/R2Q1R1K w k -|d3b5 h8h2 h1h2 f6e5 f1f4 d4f4|2526|mpy
1T7dC|8/8/1kP5/1P4P1/5r2/3p4/3N1P2/4K3 b - -|b6b5 c6c7 f4f8 d2e4 b5b6 g5g6|2526|nu
1ag4T|rn3k1r/pR3ppp/4p2n/3pP1NB/2pP4/1b6/q4PPP/2Q1K2R b K -|g7g6 g5e6 f8g8 e1g1|2526|v
19vpE|8/2p5/1pPp2p1/3Ppk2/PP4R1/2K2P1r/8/8 w - -|g4g2 e5e4 c3d4 e4f3|2527|hA
17kdj|8/1p1knp2/p3pQ1q/3pP3/5KP1/1B3P2/3Q4/6r1 w - -|g4g5 h6h4 f4e3 e7f5 f6f5 g1e1 e3d3 e6f5|2527|r
0a2YZ|4q1k1/5r1R/p5n1/2PQ2P1/1P6/P3pp2/2P2K1R/8 w - -|f2g3 e3e2 d5f7 e8f7 h7f7 e2e1q|2527|n
1Dxz9|8/p1k5/1p5p/1P1p2p1/P2P1p2/5P1P/5KP1/8 b - -|c7b7 h3h4 g5h4 f2g1 h4h3 g1h2 h3g2 h2g2 b7c8 g2h3|2528|vz
16Kpg|8/1p6/2k1p3/2P2p2/PK1Pp3/4P3/8/8 w - -|a4a5 c6d5 b4b3 e6e5 d4e5 d5c5 b3c3 c5d5|2528|owz
0S80C|5rk1/3P1p1p/5Rp1/1p1B4/8/3n1PK1/8/8 b - -|d3b4 d5f7 g8g7 f7e8 f8f6 d7d8q|2528|n
0eIDy|8/1p6/p1pR2n1/4p1k1/PP2PrB1/N1PPb1KP/3r4/R7 w - -|a3c4 f4g4 g3f3 g4g3 f3g3 e3f4 g3f3 g6h4|2529|cmp
1EjAq|8/pp6/2pk1pp1/8/2PK1PP1/1P6/P7/8 b - -|f6f5 c4c5 d6e6 g4g5 b7b5 c5b6|2529|uz
03q1Y|r1b1kb1r/pp1ppppp/1qn2n2/8/3P1B2/5N2/PPPN1PPP/R2QKB1R b KQkq -|b6b2 d2c4 b2b4 c2c3 b4c3 f4d2|2529|v
0UBsJ|3r2k1/5pp1/p1Q4p/1p2bPq1/8/2P3P1/PP5P/1B2R1K1 b - -|e5g3 e1e8 g8h7 c6g6 f7g6 f5g6 g5g6 b1g6 h7g6 e8d8|2529|m
0no3V|r2q1rk1/6pp/p7/1pbPp2n/5pb1/1PN2P2/1PP3PP/R1B1QR1K w - -|f3g4 h5g3 h2g3 d8g5 f1f2 g5h6 h1g1 f4g3|2529|hmy
0R7v5|8/5p1k/p1qB3b/4Pbp1/8/4Q1P1/3R1P1P/6K1 w - -|d6e7 c6c1 g1g2 f5h3 g2h3 g5g4 h3h4 h6e3|2529|jmp
1MMYd|4k3/p2n1pp1/2Q1p3/2Pp4/3P2P1/2NKB1q1/P5r1/R4B1r w - -|a1b1 g3e3 d3e3 h1h3 e3f4 g7g5 f4g5 f7f6 g5f4 g2f2|2529|cmp
11Fwm|3q1r1k/1b3R2/pp5p/4p2B/P2b2Q1/2N4P/1P4P1/7K b - -|f8g8 h5g6 g8g7 f7g7 h8g7 g6e4|2529|ju
1IEFJ|r3r1k1/pp1q1ppp/8/3pb1BB/1P1n4/P6P/3Q1PP1/3RR1K1 b - -|d7d6 f2f4 e5f6 e1e8 a8e8 g5f6|2529|y
0dlaI|8/6p1/1pk3p1/1Rr5/P5P1/1P5P/7K/8 w - -|b5c5 c6c5 h2g3 g6g5 g3f3 c5b4 a4a5 b6a5|2529|u
0ZN27|3r2k1/pp1q1pPp/8/2p5/4r3/2P1bP2/P1QN2PP/2BK3R w - -|f3e4 d7g4 d1e1 g4g2 h1f1 e3g5 f1f2 g5h4 d2f1 h4f2|2530|hx
1gsaF|2kr4/1p1qbp2/2p4r/1p1pP3/Q2P1Pp1/2R3Pp/P2B3P/2R3K1 w - -|c3c6 c8b8 a4b5 h6c6|2530|rv
0hdV3|4k1r1/p6r/2p1p3/8/3Pp3/2P1Q3/PP4p1/R5K1 w - -|a1e1 h7h1 g1f2 h1e1 e3e1 g2g1q e1g1 e4e3 f2e3 g8g1|2530|nyC
0tXpV|r4rk1/B4ppp/4bn2/4p3/1pP1P3/1P3P2/2K1Q2P/3R1N2 w - -|a7c5 a8a2 c2d3 f8d8 d3e3 f6g4 f3g4 a2e2 e3e2 e6g4|2530|p
12N2V|5r2/2ppk1pp/5p2/2Ppq3/p7/P5P1/1Q3P1P/R4BK1 w - -|b2b4 e5a1 c5c6 e7f7|2530|fv
13u0T|6k1/1p2r3/p1q2pp1/2p5/1PP1Q1R1/P5Pp/1B3P1P/6K1 w - -|g4g6 g8f8 g6f6 c6f6 b2f6 e7e4|2530|v
1Taq9|8/5p2/4pB2/4PkP1/R4n2/6K1/Pr6/8 w - -|a2a3 f4h5 g3f3 b2b3 f3e2 h5f6|2531|y
1Jl6y|3q1r2/3b3k/3p1pp1/p2P4/Pr4pN/3Q2R1/1P4PP/5R1K b - -|d8e8 g3e3 e8f7 e3e7 f7e7 h4g6|2531|hmo
06vuB|r3nrk1/1pqbp1bp/p2p2p1/4n3/4P1P1/1NN1BP2/PPPQB3/R3K2R w KQ -|e3h6 e5f3 e2f3 g7c3 b2c3 f8f3|2531|ghj
0TMY8|r5k1/1bpQ1pb1/1p1p2p1/7P/p3r3/KP2P3/P1P2P2/5BR1 w - -|d7c7 a4b3 a3b3 a8c8 c7c8 b7c8|2532|j
0V5dp|8/1k6/6R1/3K4/P7/2p5/1r6/8 w - -|a4a5 b2d2 d5e4 c3c2 a5a6 b7c7 a6a7 c2c1q|2532|nA
1huh4|2b5/8/2p2k2/ppN1p1p1/P3P1P1/1P1K3P/8/8 b - -|c8e6 b3b4 a5b4 a4a5|2532|v
0YIfm|8/8/5K2/5P1k/1R5p/8/8/5r2 w - -|f6e6 h5g5 b4b8 f1e1|2532|A
0Ej1p|N7/pp6/2kp4/4p1p1/2Pn2B1/b2P3P/P4r2/K2R3R w - -|h1f1 f2b2 d1c1 b2b4 g4d1 a3c1|2533|js
1QWpg|r2qr1k1/4bpp1/ppn2n1p/8/1P1p1Nb1/P2P1N2/BB3PPP/R2Q1RK1 b - -|c6e5 f3e5 g4d1 e5f7 g8h7 f7d8|2533|m
0Jol7|8/4k2N/4p3/pp1pP1p1/2pP1nP1/P1P1K3/1P6/8 b - -|f4d3 b2b4 a5b4 a3b4|2533|B
1acFY|r1b1k2r/pp1n1ppp/1qp2n2/2b1p3/2B1PP2/2N2N2/PPPB2PP/1R1QK2R w Kkq -|f3e5 d7e5 f4e5 c8g4|2533|q
09oaI|rn3rk1/pbpp3p/1p2pqpQ/4N3/2B1nP2/P7/1PP3PP/RN3RK1 b - -|d7d6 f4f5 f6e5 c4e6 e5e6 f5e6|2533|my
06K84|1r1k1b1r/2q2ppp/p3p3/n3P1N1/Q1BP2b1/4P3/PP4PP/2R1K2R b K -|b8b2 e1g1 b2b4 g5f7 c7f7 a4a5|2533|goy
0t1pp|3r4/1r1Pkp2/pp3p2/4p2p/1PP4P/2KR4/P5P1/3R4 b - -|b7d7 d3d7 d8d7 d1d7 e7d7 g2g4|2533|A
1DKqU|6rk/1p3R2/p2p1P1p/2pP4/P7/3BKP1p/1PP4r/8 b - -|g8e8 e3f4 h2g2 f7h7 h8g8 f6f7|2534|nvy
1mQuy|8/6Rp/3rkp2/4p3/8/6P1/5PKP/8 b - -|d6d7 g7d7 e6d7 g2h3|2534|vA
09L0s|7R/3k1p2/4pP2/3pP3/1ppP2P1/2P2K2/1r6/8 w - -|h8f8 b4c3 f8f7 d7c6 f7e7 c3c2|2534|nA
1Sv8W|r5k1/1p5p/2p3pQ/p3q3/2Bp2b1/5R2/PPP4P/3K4 b - -|g4e6 h6f4 e5f4 c4e6 g8h8 f3f4|2534|mor
0rK8f|r3b3/pp3rkp/2n5/q4PN1/2Bp2P1/1Q5P/8/5R1K b - -|f7f6 b3b7 e8f7 g5e6 g7h8 b7a8|2534|g
1T5Bs|4rr2/1pp3pk/p1nn3p/5p1P/2B2P1q/1P6/PBPRQ1P1/3R2K1 w - -|e2f3 d6c4 b3c4 e8e1 d1e1 h4e1|2535|y
07QdJ|3r4/3q1p1k/1r1PpQp1/7p/1pB5/1P3RP1/5PP1/6K1 b - -|h7g8 c4e6 f7e6 f6g6 d7g7 g6e6 g8h8 f3f5 b6d6 f5h5|2535|o
0q9MG|3r4/pbN5/1pn2k1p/1B4p1/1P1bn3/P4KB1/5PPP/3R2NR w - -|g1e2 e4d2 f3g4 h6h5 g4h5 d8h8 h5g4 b7c8 c7e6 c8e6|2535|cpy
0zldJ|8/1pp4p/2p5/5k2/1PPP2p1/p3KP2/P6P/8 w - -|c4c5 h7h5 f3g4 f5g4|2535|uz
0uU9z|r2q1r2/5pkp/p2p2P1/3bn3/3N2P1/2p2P2/P1P1B3/R1Q1K2R b KQ -|h7g6 c1h6 g7f6 h6h4 g6g5 h4h6 e5g6 h1h5|2535|q
0Smta|2R4Q/5pp1/5qkp/p2P3P/1b1p1P2/3P2P1/4P1K1/q7 b - -|g6f5 c8c6 a1a2 h8c8 f6e6 c6e6|2535|q
0WB0q|1rb2rk1/pp3pp1/3b3p/3N4/3PpB2/PB3P1q/1PP2P2/R2Q1RK1 b - -|d6f4 d5f4 h3f5 f4e2 e4f3 e2g3|2535|u
0FALL|6k1/2q2pbp/B1Np2p1/n2P4/4Q3/r3B2P/1r3PP1/4R1K1 b - -|a5c6 e4e8 g7f8 e8f8 g8f8 e3h6 f8g8 e1e8|2535|cmp
0N6sO|r1bqr1k1/ppp2pPp/7B/7Q/2pb4/8/PP3PPP/RN3RK1 b - -|d4f2 g1f2 d8d4 f2g3|2535|fv
1ZOkf|8/8/6p1/8/2K2k2/2P5/8/8 w - -|c4d4 g6g5 d4d3 f4f3 d3d2 g5g4|2536|uvz
1MthP|8/5pk1/r3p1pp/2p5/2P1PP2/1P1Q2PP/1q6/3R2K1 w - -|d1d2 a6a1 g1f2 b2c1 f2f3 h6h5|2536|v
1XNvb|r6r/ppq2kp1/2n1Rn2/6Q1/3p4/5N1P/PPP2PP1/2K1R3 b - -|a8e8 g5f5 e8e6 f3g5 f7g8 f5e6 g8f8 e6f6 g7f6 g5e6 f8f7 e6c7|2536|gmo
00zu9|8/1p3p2/4p1k1/P2pPpPp/1p1P3K/1P5P/5P2/8 w - -|f2f3 f5f4 a5a6 f7f6 e5f6 b7a6|2536|uwz
0pvDk|4b3/8/2k1PNp1/7p/pKpp1P1P/6P1/8/8 w - -|f6e8 c4c3 e8f6 c6d6 f6e4 d6e6|2536|B
0QNtQ|r7/1p4b1/p3b1B1/5P1P/6k1/6P1/PP5K/5R2 b - -|e6d5 f1f4 g4g5 f5f6 g7f6 f4f5|2536|q
1l2pb|8/3k4/p2Np3/P3P1p1/1P4Pp/2n2K2/8/8 b - -|d7e7 b4b5 c3d5 b5a6|2536|B
0fBlH|4r1k1/pp3pp1/1b5p/8/3r1P1q/2Q4P/PP1B2P1/3R1R1K w - -|d2e3 d4d1 f1d1 b6e3|2537|j
0w11w|4kr2/Q7/1p4Rp/2p3n1/2P1q3/8/PPK1P3/6R1 w - -|c2b3 f8f3 e2f3 e4d3 b3a4 d3c4 a4a3 c4b4|2537|cgmo
0gAHj|2r4k/p5pp/1p6/2p1Pr2/P5Rb/1Q1PB3/1P2KP1q/5R2 w - -|b3c4 h4f2 f1f2 f5f2 e3f2 c8f8|2537|m
097kn|4r1k1/pp2n1p1/q6p/2p1N3/3PQ3/2P3Pb/PP1B1K1P/4R3 w - -|e5g6 a6g6 e4g6 e8f8 f2e2 e7g6|2538|mr
0grjo|6rk/pp3P1n/2p4R/3pP3/3P4/1P3n2/P3b2P/R6K b - -|g8f8 e5e6 h8g7 e6e7 g7h6 e7e8q|2538|n
14F1d|8/5kp1/2r2p1p/1p6/7P/1P3KP1/2P1R3/8 b - -|c6e6 e2e6 f7e6 h4h5|2538|vA
175HP|3r2k1/8/R5p1/1p2p3/4q3/2P5/P1P2Q1K/8 b - -|e4c4 a6g6 g8h7 g6g3 c4h4 g3h3 h4h3 h2h3|2538|hu
1Hiio|6r1/1pQ3bk/8/p7/3p4/6rP/P3q3/1R3R1K b - -|g3g1 f1g1 e2e4 h1h2 h7h8 b1e1|2538|f
0NySe|2rqr1k1/1b3pp1/p1n2b1p/1p1B4/4N3/1P3N2/P4PPP/2RQ1RK1 b - -|f6b2 e4d6 d8d6 d5f7 g8f7 d1d6|2539|jmy
05S9J|r3nrk1/p4pp1/1p2b3/2p2PR1/2q5/5PQ1/PP5P/3R2K1 b - -|e6d5 g5g7 g8h8 g7g4 c4g4 f3g4|2540|y
18gdB|4r1k1/ppR2pp1/1n5p/5qb1/1P1p1B2/PQ1P2P1/5PBP/6K1 w - -|f4g5 e8e1 g2f1 h6g5|2541|r
10wXM|5r2/p1p4p/2p2ppk/3p4/6PP/3P1N2/PPP1rPK1/7R b - -|e2c2 f3d4 c2b2 d4e6 f8e8 g4g5 h6h5 e6g7 h5g4 g7e8|2541|g
1ONRb|8/p1p4p/1p1p4/3Bk3/2P4Q/4q2P/PP2p1P1/7K w - -|h4h5 e5d4 h5h4 d4d3 h4e1 e3d2 e1b1 d3d4 b1e4 d4c5 b2b4 c5b4|2541|v
0jDa5|2br1k2/p1p2ppQ/1pB1pb1p/8/3P4/5N2/1qPK1PPP/3R3R w - -|d1b1 f6g5 f3g5 d8d4 d2e1 b2b1|2542|mos
1409j|r6k/pp4p1/3p1rQp/8/8/1BP2pK1/PP1q1P2/R6R w - -|g6e4 d2g5 e4g4 g5e5 g3h3 f6f5|2542|vy
1TTCO|r6k/q4ppB/b3p2p/1p1nN3/1PpPQ3/6P1/5P1P/4R1K1 b - -|a7e7 h7g6 f7f5 g6f5 e6f5 e4d5|2542|o
1ArqE|4r3/3k2p1/R7/B1brPp1p/3N1n1P/3P1K2/8/2R5 b - -|f4d3 a6a7 d7c8 a7c7 c8b8 d4c6|2542|y
1PAjE|8/8/3pBk2/p2K1P2/1p3P1p/8/P7/8 w - -|d5d6 a5a4 e6d5 h4h3 d6c5 b4b3 a2b3 a4a3 b3b4 h3h2|2543|nuB
0jmc8|5b2/2p4k/1p4qp/3Pp3/4PnP1/P4P2/2r1N2Q/R4RK1 w - -|e2f4 f8c5 f1f2 c2f2 f4g6 f2a2|2543|jm
0u2Uy|2r1r3/pR5p/3p2k1/2b2pP1/2B5/1P5R/P5PP/7K w - -|g2g4 e8e1 h1g2 e1g1 g2f3 f5g4 f3f4 c8f8|2543|g
13Zo2|5bk1/5pp1/7p/1p2PQ2/3p3P/p1q2BP1/1r3P2/5RK1 b - -|b5b4 e5e6 c3c7 e6f7 c7f7 f3d5 f7d5 f5d5|2543|hn
1CdIS|8/p7/1ppp3p/5k2/PPPP1P2/4K3/8/8 b - -|a7a6 b4b5 c6b5 a4a5 b6a5 c4c5 f5e6 c5c6|2543|mz
0xTmW|2kr1b1r/Qppb2pp/3q1n2/3P4/1PB5/8/P1P3PP/R4R1K b - -|d7g4 c4b5 f6d7 b5c6 b7c6 a7a6 c8b8 d5c6 d6c6 a6c6|2544|mru
0UqIX|8/5Qrk/p4K2/8/8/8/1P6/8 b - -|g7f7 f6f7 h7h6 f7f6 h6h5 f6f5 h5h4 f5f4 h4h3 f4f3|2544|v
1PNWw|8/8/p6p/1p5P/1k2KP2/6P1/8/8 b - -|a6a5 f4f5 b4c5 f5f6 c5d6 e4f5 b5b4 f5g6|2545|uz
1WNxd|1kr5/5R2/p3p3/2qpP3/4n1P1/1Pp2Q1P/P1P1B3/2K5 w - -|c1d1 e4g5 f3f2 g5f7 f2c5 c8c5|2545|g
0y0KB|8/7R/3K4/8/6p1/6kp/8/8 w - -|d6d5 g3h2 h7c7 g4g3 c7c1 g3g2|2545|nA
0PVPc|1k3R1r/1pp3p1/p7/6qn/1P2P3/1QP3P1/PB1r2B1/5RK1 b - -|h8f8 f1f8 b8a7 c3c4|2546|v
1ViM5|8/4NR2/3pN1pk/3P2R1/4P3/8/3r2n1/r5K1 w - -|g1h2 g2h4 h2g3 d2g2|2546|j
0bLFC|7k/6p1/8/2pp4/2P2pq1/5Nnp/PP2Q1P1/3B2K1 w - -|e2f2 h3h2 f3h2 g4d1 h2f1 d5d4|2546|nv
0L4Ly|r2qkb1r/pp3ppp/2n2n2/2pp4/2PP2b1/2N1BN2/PP3PPP/R2QKB1R w KQkq -|d4c5 d5d4 e3d4 g4f3 d4f6 d8d1 c3d1 f3d1 a1d1 g7f6|2546|g
1bFdH|8/5p2/2k3p1/4Pp1p/2P1pP1P/4K1P1/8/8 w - -|e3d4 c6b6 c4c5 b6b5 d4d5 e4e3 c5c6 e3e2 d5d6 e2e1q|2546|nvwz
01AyE|8/4k3/ppp2pKp/4p2P/PPP5/3P4/8/8 b - -|e7e6 g6h6 e6f7 b4b5 a6b5 c4b5 c6c5 a4a5|2547|z
166oC|r4r1k/1p2R1pB/2b4p/2qp4/p7/2P1R3/2Q2PPP/6K1 b - -|a4a3 c2g6 f8g8 h7g8 a8g8 e3e6 c5e7 e6e7 a3a2 e7e1|2547|v
11fuE|8/5k2/8/2n3PP/3N1P2/ppK5/8/8 w - -|h5h6 b3b2 c3c2 c5a4 c2b1 a4c3|2547|nuB
12IPe|8/p7/8/3p4/PP1K3R/1r6/6k1/8 w - -|b4b5 b3b4 d4d5 b4h4 a4a5 h4h6|2547|ivA
1I8md|6r1/1k3p2/1p1pp3/8/q2bP1n1/1N4N1/PP2QPP1/2R3K1 w - -|c1c4 a4c4 e2c4 d4f2 g1f1 g4e3 f1f2 e3c4|2547|gm
08nBb|8/p7/2p5/P7/3P4/3K4/8/2k5 b - -|c1b2 d3c4 a7a6 d4d5 c6d5 c4d5|2547|z
0ugYF|8/R6p/3p2k1/3Pp3/2P2b2/3B1P1P/6K1/2q2N2 b - -|g6h6 h3h4 c1b2 g2h3 e5e4 d3e4 b2g7 a7g7|2547|uv
1Ufhs|r7/1bk1r3/2pbpq1p/1Q6/3P1p2/5N2/PP2RPPP/2R3K1 b - -|c7d8 c1c6 b7c6 b5c6 a8a2 c6d6|2547|g
02sYm|8/8/4pk1p/ppr2pp1/3R4/P1P2PP1/1P2K2P/8 b - -|c5d5 d4d5 e6d5 e2e3 f6e5 f3f4|2547|A
03BKg|1rbq1k1r/p1p3pp/2nbPpn1/3N4/3P4/2P2Q2/PP3PPP/R1B1R1K1 b - -|c6e7 f3f6 g7f6 c1h6 f8g8 d5f6|2548|cmr
17u1Y|8/8/2p5/1b1p1kP1/1P2pB2/2P1K1R1/7r/8 w - -|f4d6 d5d4 e3d4 h2d2 d4c5 d2d5 c5b6 d5d6|2548|opy
0PCso|r6k/2q1p2p/p1p5/2p5/2PNnb1Q/7P/PBP5/6RK b - -|c5d4 b2d4 f4e5 h4f4 e5d4 f4c7|2549|h
0afCF|1kq5/p6r/1P2pp1r/1P1pP3/1QnP4/6P1/2R2P1p/R6K b - -|a7b6 c2a2 c4a5 a2a5 b6a5 b4a5|2549|u
1PCY9|3r2k1/1bq4p/pp4pQ/8/2Prp3/1P1B3P/P2R2P1/3R3K w - -|d3c2 d4d2 d1d2 d8f8 d2d1 c7g3 c2e4 b7e4|2549|u
0fm0n|8/6p1/1RPB1p2/1P3k1p/1n1p3P/8/r3KPP1/8 w - -|e2f3 a2a3 f3e2 d4d3 e2e3 b4d5 e3d2 a3a2|2549|gy
13szn|8/3nkp2/3p2pp/3P4/3KNPPP/8/8/8 b - -|d7f6 e4f6 e7f6 d4c4 h6h5 g4h5|2550|wB
0FkAm|8/6pk/2q4p/pp2Q3/2p5/P4P2/1P3P1P/5K2 w - -|e5e4 c6e4 f3e4 b5b4 a3b4 c4c3 b2c3 a5a4 f1e2 a4a3|2550|muC
0DKsN|rnbqk2r/pppp2pp/5P2/2b5/2B5/5p2/PPPP2PP/RNBQK2R w KQkq -|f6g7 d8h4 g2g3 f3f2 e1f1 h4h3 f1e2 h3g4|2550|gn
1kqI3|2r2r1k/pp3p1p/8/3p1Qp1/2n2P1q/P3P1NP/1P3KP1/R2R4 b - -|c4b2 f5f6 h8g8 d1d5 h7h6 f4g5 c8c2 f2f3|2550|gv
0UutY|8/8/4p3/3p1k1p/p2P1P2/Pp2K1PP/1Pr1R3/8 b - -|c2e2 e3e2 f5e4 h3h4 e4d4 g3g4|2550|u
0gDMj|8/3R4/3b4/3kB3/1p1Pp2p/2r5/8/6K1 b - -|b4b3 d7d6 d5c4 d6c6 c4b4 e5d6 b4a4 c6c3|2551|o
1jk6Z|8/1p1k4/2p5/pPP2p1p/2K2PpP/P5P1/8/8 b - -|d7c7 b5c6 c7c6 a3a4|2551|vz
0jK7N|r3r3/b1N2ppp/p4n2/1p2p3/k7/6P1/PP1B3P/2R4K b - -|a8c8 c1c3 b5b4 c3a3 b4a3 b2b3|2552|cmu
1ByoU|8/1p6/p3p3/P1k2pp1/2P4P/4K1P1/8/8 b - -|f5f4 e3f3 g5h4 g3h4 c5d4 h4h5 d4e5 h5h6|2552|uvz
0dxeR|8/7p/4N1k1/3R1Qp1/6P1/7P/7K/q1q5 b - -|g6h6 f5f8 h6g6 f8e8 g6h6 e8h5|2552|c
0gBV7|6k1/4qp1p/4p1pP/1P1pP3/3P2P1/1R2PQ2/6K1/r7 w - -|b5b6 e7h4 b3b2 a1h1 f3g3 h1g1 g2g1 h4g3|2552|opuy
0a9fY|2kr1b1r/ppp2p1p/5p2/4n3/6b1/P2BBN2/1qP2PPP/1R1Q1RK1 b - -|b2a3 f3e5 g4d1 d3f5 c8b8 e5c6 b8a8 c6d8 d1c2 f5c2|2552|hm
0fN55|3r1rk1/5pp1/p2p2P1/1pp1q2p/7n/1BP5/PP1Q3P/1K1R2R1 b - -|h4f3 g6f7 g8h8 d2d3 f8f7 b3f7|2552|ny
05F1i|rnb2rk1/pppp1ppp/8/4P3/2B1n2q/1Q4P1/PB3P1P/R3K1NR b KQ -|e4g3 f2g3 h4e4 e1f2|2553|v
1gL2E|1r3r2/2p3k1/3pq1PP/1p3p2/p2PPQ2/P1P5/1P3P2/1K1R4 b - -|g7g6 f4g3 g6f7 g3g7 f7e8 h6h7|2554|n
1Kwbn|8/8/2K1k3/8/1P1n1PP1/7p/8/6B1 w - -|c6c5 d4f3 f4f5 e6d7|2554|v
0KXFA|8/pR6/3pQ1pp/3Pp3/4Pr1k/4qP2/P1r4N/6RK w - -|e6e7 h4h3 e7e6 f4f5 g1g3 h3g3|2554|v
0qX59|5rk1/ppp3pp/2nb4/4p2r/4N1q1/2P2bP1/PPQ2P1P/R1B1RBK1 w - -|e4d2 g4g3 f2g3 d6c5 e1e3 c5e3|2556|cmy
0CavA|8/8/P1n5/8/3p1n2/3Nk3/2K5/8 w - -|d3f4 e3f4 c2d3 f4e5 d3c4 c6a7|2557|vB
0uer0|r2r2k1/1b3p1p/pp3p1B/4N3/2B5/1P6/q1P3PP/3R1R1K b - -|f6e5 d1d8 a8d8 f1f7 d8d1 f7f1 g8h8 f1d1 b7g2 h1g1|2557|j
1i0zj|8/7p/p5pk/1p3b2/3Q4/N1P1n3/PP2q1PP/3R2K1 w - -|d4f4 h6h5 f4e3 e2e3|2557|v
13aYW|1R6/3b2kq/2P1p2r/2PpPp2/3N1Pp1/P1Q3P1/8/6K1 w - -|d4e6 d7e6 b8b7 e6f7 g1f2 h6h1 e5e6 g7g6|2558|fuv
0UBYz|8/8/p5pp/3k4/1p1p1PPP/1P1K4/P7/8 b - -|a6a5 h4h5 g6h5 g4h5 d5c5 d3e4 a5a4 f4f5|2558|vwz
1mZj7|5r1k/Q4b1p/5p1N/8/p3pP2/Pp1q3P/1P4RK/8 b - -|f7g6 a7e7 d3d8 e7d8 f8d8 g2g6 h7g6 h6f7 h8g7 f7d8|2558|gm
0CUEj|7k/1b4p1/3BKp1p/5B1P/5PP1/8/8/2b5 b - -|b7c8 e6f7 c8b7 f5e6 b7e4 d6f8|2558|quvB
0Tkd3|1rR5/5p1p/4p2b/3pP1kN/3P3N/4P3/6P1/1q1Q2K1 w - -|c8g8 g5h4 g2g3 h4h3 d1b1 h6e3 g1f1 b8b1|2558|fm
0QApe|2r1r1k1/1b3pp1/pq2p2p/3n4/1P2N3/1Q2PB2/1P3PPP/2RR2K1 b - -|b6b4 b3b4 d5b4 e4d6 b7f3 d6e8 c8e8 g2f3|2558|g
1RCQa|3rk2r/p5Qp/1b3p2/1b2pq2/8/1PB5/PK5P/2R1R3 b k -|h8f8 c3b4 b6d4 b2a3|2559|v
0ay9Q|8/8/2k1p1p1/Kp5p/5P2/P5P1/7P/8 b - -|c6c5 h2h4 c5c6 a5a6|2559|uwz
0hb8W|r6k/2N4p/pp4p1/4p3/P7/BQP1q2P/1P4P1/6K1 w - -|g1f1 a8d8 c7d5 e3d3 f1g1 d8d5|2559|u
0bk57|4k3/R4P1p/1N1Kp2P/3pPbp1/8/5r2/8/8 b - -|e8f8 a7e7 d5d4 b6d7|2560|b
11ZfI|8/6p1/4k3/4pR2/4Pp1P/2bp4/5P2/5K2 w - -|f5g5 f4f3 g5g6 e6d7 g6g3 d3d2|2560|nv
0EEiZ|r1bq1rk1/ppp1b1pp/4p3/3pNn1Q/5PP1/2NB4/PPP4P/R4RK1 b - -|g7g6 e5g6 h7g6 h5g6 g8h8 g6h5 h8g7 g4f5|2560|y
1SewU|r5k1/1pq3p1/p1n1N3/3pPr1p/8/2NQ4/PPP4P/4b1RK b - -|c7f7 g1g7 f7g7 e6g7 f5e5 g7h5 e5h5 d3g6|2560|g
1SeCE|5rk1/1b3rpp/1R5q/1Pp1Q2n/2P1Ppn1/5P2/1B2B1PP/3R2K1 w - -|f3g4 f4f3 e2f3 h6e3 g1h1 f7f3 e5e6 g8h8|2561|qrv
14Mnw|5k2/2p2p2/2pp1Pb1/p6p/P3P2K/1P1B4/2P5/8 b - -|f8e8 b3b4 a5b4 a4a5 e8d7 a5a6|2561|uB
0Wp34|r1b2rk1/1pq1bp2/p4n1Q/4p3/3NP3/2NRR3/PPP3PP/2K5 b - -|e5d4 e3h3 c8h3 d3h3 c7f4 h6f4|2561|mu
16Gjl|1k1r3r/ppp1bppp/2q1p3/4P2b/1n2P3/1QN1BPP1/PP4BP/R1R3K1 b - -|b4d3 c3d5 d3c1 a1c1 c6c1 e3c1|2561|m
0Ju0v|r6k/8/1rp4p/4p3/p6P/2P1q1RK/8/Q5R1 b - -|e3e4 a1f1 e4f4 g3f3 b6b1 f3f4 b1f1 f4f1|2562|u
1LEeu|8/8/4n1KP/4k1P1/8/8/8/8 b - -|e5f4 h6h7 e6f8 g6f7 f8h7 g5g6 h7g5 f7e7 g5f3 g6g7|2562|nvB
03qQI|8/8/1p2p3/pP3k2/4Q3/3Rr3/1P5P/1K6 b - -|f5e4 d3e3 e4e3 h2h4 e3f4 b1c2 f4g4 c2d3|2562|uvA
0Mpyu|r4rk1/pp3p1p/1q2ppn1/3p3N/3P4/2P5/PP4PP/R1BQ2K1 b - -|f6f5 h5f6 g8g7 d1h5 f5f4 c1f4 g6f4 h5g5|2562|mqy
0Cfvp|r3kb1r/pp1n1ppp/4p3/1Q1pqP2/8/2N1B3/PPP3PP/R4RK1 w kq -|f5e6 e5e3 g1h1 f7e6 c3d5 e3c5 b5c5 f8c5|2562|fr
0gCc6|6k1/2r2Nb1/4p1pp/p2r4/3P1Q2/pq4PP/1P2R1PK/5R2 b - -|c7d7 e2e6 d5f5 f7h6 g8h7 h6f5|2563|gy
00Kip|8/6pp/8/3k4/2p2PPP/2K5/8/8 w - -|f4f5 d5e5 h4h5 h7h6 g4g5 h6g5|2563|uz
0tYOA|8/8/p3p3/1p1k1pp1/3P4/3K1P1P/PP6/8 w - -|b2b3 b5b4 f3f4 g5g4 h3h4 d5d6|2563|uvz
0yGyI|R7/8/5k1p/7P/P3Ppp1/r7/6PK/8 w - -|a4a5 f6g5 a8f8 a3a5|2564|A
0Ivvt|1r3r1k/2R4p/pp4p1/4pp2/P6Q/1P1P1K1P/1q3PP1/8 b - -|h7h5 h4e7 e5e4 f3g3 f8f7 e7f7 b2e5 g3h4 g6g5 h4h5|2564|v
0s6q2|3r1bk1/1qp2ppp/p7/1p1b1N2/3B4/P1P2P1P/1P4P1/R3Q1K1 b - -|c7c5 d4g7 f8g7 e1g3 f7f6 a1e1|2565|mqv
0jLTi|8/8/5pp1/7p/1Pk1K3/7P/5P2/8 b - -|c4b4 e4d5 g6g5 d5e6 g5g4 h3h4 b4c3 e6f6|2565|uz
0FRQv|2kr2r1/pp1n1p1p/8/2P1pB1b/Q1Pp3q/5P2/P5PP/R1B2RK1 w - -|a4a7 g8g2 g1g2 d8g8 c1g5 h4g5 f5g4 h5g4|2565|gmp
1ZHq4|5rk1/3RRr1p/5ppP/pp3P2/2p4Q/8/1qP2PP1/6K1 b - -|b2c2 e7f7 f8f7 d7d8 f7f8 d8f8 g8f8 h4f6|2565|p
05pky|8/8/8/N1p1p3/5k2/5p2/8/5K2 w - -|a5c4 f4e4 f1f2 e4d4 c4d2 e5e4 d2b3 d4c4|2566|uvB
0xOKu|2Q4k/2p3b1/3p1qpp/3rp3/8/P4BPP/3r1P2/1RR3K1 b - -|h8h7 b1b8 h6h5 c1c7|2566|u
1cKya|8/7p/1p4kP/pP1p4/P2P1K2/3P4/8/8 b - -|g6h6 f4e5 h6g7 e5d5 h7h5 d5e5|2566|vz
04lyO|8/8/4k3/1pp2p2/p1P2P1p/P2K3P/1P6/8 b - -|b5c4 d3c4 e6d6 b2b3 a4b3 c4b3|2566|z
0deWG|3r2k1/5p1p/6p1/p1pN4/1pP1q1P1/1P3b1P/P4Q2/2R3K1 b - -|d8d6 c1f1 d6d5 c4d5 e4d5 f2f3|2567|u
1DpDG|3B2k1/6R1/5P2/7p/p1r5/8/6P1/2b3K1 b - -|g8f8 d8e7 f8e8 e7d6 c1e3 g1f1 c4f4 d6f4|2567|u
0Ih4w|r1b2r1k/ppp3pp/8/4N1q1/3n4/P4NPn/1PB2PK1/R2Q3R b - -|h3f4 g2f1 c8h3 h1h3 f4h3 d1d4|2568|v
06F9M|8/1R6/P5pk/1K1B4/8/8/7p/3r4 w - -|b5c5 d1d5 c5d5 h2h1q d5c5 g6g5|2568|npv
0pBAO|8/4pQ1p/2nk2p1/1p6/3q3P/1P1P4/1P1K4/7R w - -|d2c2 c6b4 c2b1 b4d3 b1c2 d3b4|2570|o
02MZc|8/2p5/p2k1p2/2p1p1p1/1PP1P1P1/P3KP2/8/8 w - -|e3d3 c5b4 a3b4 d6c6 d3c3 c6b6 b4b5 a6b5|2571|z
011jz|2rrk3/p1p2p2/1p3P2/2p1P1PR/7p/1P6/P5P1/6K1 b - -|d8d5 h5h8 e8d7 h8c8 d7c8 e5e6|2572|A
1IKGs|r1k4r/pp1b2q1/2nR3p/6pQ/8/6P1/PPP1BPP1/4R1K1 b - -|h8e8 e1d1 e8e7 d6d7 e7d7 e2g4|2572|hmu
0AaTE|3q2k1/p1r3pp/4p3/2rpQp2/2p5/6RP/P4PP1/1R4K1 b - -|c4c3 b1b8 d8b8 g3g7 c7g7 e5b8 g8f7 b8a7 f7f6 a7c5|2572|ghms
1CzaD|8/2pk2p1/K2p3p/1P1Np2P/4P1P1/4b3/8/8 b - -|e3g5 a6a7 c7c6 b5b6 c6d5 b6b7 g5e3 a7a8|2573|mnv
1HGFz|2n5/3K4/2P3kp/1p6/6P1/p1B5/7P/8 b - -|c8a7 h2h4 h6h5 g4g5|2573|uv
0slGH|r5k1/p1pq2p1/2p4p/2Pp1rn1/8/2N4P/PPQ2PP1/R4RK1 w - -|a1e1 g5f3 g2f3 f5g5 g1h2 g5h5|2575|mqy
0FcdM|5k2/R5p1/p6p/4P3/4PK1P/1p6/r5P1/8 w - -|f4f5 a2a5 f5e6 f8g8|2575|vA
0Q3fl|r3rbk1/5p1p/p4Pp1/q1p3PP/1pBpb3/1P2B1Q1/1PP5/2KR3R w - -|h5g6 e4g6 c1b1 e8e3|2575|j
1TEQf|6k1/1p4p1/p3r2p/2P5/1P2pR2/P6P/4QKP1/1q6 w - -|e2c4 e4e3 f2f3 b1g6|2575|q
0QUg8|8/7p/8/p3R3/1p6/7P/q4kP1/4R2K b - -|b4b3 h1h2 a2c2 e1e3 c2d1 e3f3 d1f3 g2f3 a5a4 e5b5|2576|C
12cAu|8/3k3p/6p1/ppPK1p2/7P/P5P1/5P2/8 w - -|f2f4 d7c7 c5c6 b5b4 a3b4 a5b4 d5c4 c7c6 c4b4 c6d5|2576|vz
0fY0q|6k1/1p2pp1p/p5p1/1bqP4/5N1P/6Q1/PPr2PP1/3R2K1 b - -|c2b2 f4d3 b5d3 g3b8 g8g7 b8e5|2576|gmq
0oXzZ|3r4/ppp2k2/2P5/4p1n1/P5p1/3P1qP1/2Q2P2/R5KR w - -|c6b7 g5h3 h1h3 g4h3 c2c4 f7g7 c4e4 h3h2 g1h2 d8h8|2577|np
0CCFX|3r1r2/2p1q2k/6b1/3n4/Q5N1/2P2pP1/PP2P2P/R1B1KB1R w KQ -|g4f2 d5e3 c1e3 e7e3 a1d1 f3e2 d1d7 d8d7 a4d7 f8f7 d7f7 g6f7|2579|gn
0M2KW|r7/bpp1n1p1/p2pBk2/8/1P1NP3/P1P1BPq1/4Q1Pr/RN3RK1 w - -|e6d5 a8h8 e4e5 d6e5 e3g5 g3g5|2580|u
0tlJb|8/1r6/5p2/3k4/5KP1/8/1p3P2/2R5 w - -|c1d1 d5c4 d1b1 b7b5|2580|vA
0kHmp|3R1bk1/p7/4pBp1/2p1P2p/1p6/2p5/P4PPP/6K1 w - -|d8d3 c5c4 d3d8 b4b3 a2b3 c4b3 d8b8 b3b2|2581|n
09Uc0|8/1pR3pp/1P2p1k1/p2pP3/4q3/6PK/5Q1P/r7 b - -|h7h5 f2f7 g6g5 f7g7 e4g6 g7e7 g5f5 e7f8 f5e4 f8f4 e4d3 f4f3|2581|o
13scD|3rr1k1/pp3ppp/1bp3q1/4B3/6b1/1BP3Q1/PP4PP/4RKNR w - -|h2h3 g6f5 g1f3 f5d3 e1e2 e8e5|2581|h
0OZXt|r1bq2k1/pp3p1p/2pN2p1/2Prn3/8/2RB3P/PP3PP1/3QR1K1 b - -|b7b6 f2f4 d5d3 c3d3 e5d3 e1e8 d8e8 d6e8|2581|gm
0lFxi|8/1R6/6K1/8/3p4/2pk4/8/8 w - -|g6f5 d3c2 b7a7 d4d3|2582|A
0SUnj|r4rk1/p1p1qpp1/1b2bn1p/3pp3/8/P1NPBN1P/1PP1QPP1/R4RK1 w - -|f3e5 d5d4 e5c6 e7d7 c6d4 b6d4 e3d4 d7d4|2582|g
0dl8a|8/4r3/pk2Pq1p/2p2P2/1P1p4/2P1Q3/P7/4R2K w - -|c3d4 f6h4 h1g1 e7g7 g1f1 c5d4|2582|y
0CXAn|8/6p1/8/1p1pkP1p/6P1/5K1P/2P5/8 w - -|f3e3 h5g4 h3g4 b5b4 e3d3 e5f4 d3d4 f4g4 f5f6 g7f6|2582|uwz
11OB1|6k1/pp3p1p/1q1p1n2/3P2p1/2Br4/5K2/P1R1Q1PP/4R3 w - -|c4d3 d4f4 f3g3 b6e3 e2e3 f6h5 g3h3 f4h4|2583|cmy
0tsAy|r1q1r2k/p3bQpR/8/2p1pbP1/5P2/4B3/PPP2K2/3R4 b - -|h8h7 d1h1 f5h3 f4f5 c8f5 f7f5|2583|hu
1Ndv9|2rb4/pRP2ppk/4q1p1/3N1p2/P1Q5/6PP/5PK1/8 b - -|d8c7 c4h4 h7g8 d5e7 g8f8 e7c8|2584|g
0uEQn|4r2k/4r2p/Q2b2p1/1p1P1p2/2p5/P4P1R/1P1q3P/1B4RK b - -|d6c5 a6g6 c5g1 b1f5|2584|hm
0fKCE|6r1/2p2p1k/b2p1Brp/p7/2p5/P1P1RP1q/1PQ1R1P1/6K1 b - -|a6b7 e3e8 g8e8 e2e8|2584|h
1Hoy3|2kr1b1r/pp1n1Rpp/2p1Bn2/4N3/1q2P3/4B1PQ/P1P4P/R5K1 b - -|b4c3 e6d7 d8d7 f7d7 c3e3 g1f1|2584|v
1jwWo|2k5/p1p4r/1q6/7p/2Q2PnP/6P1/PPP5/4R2K b - -|b6f2 e1e8 c8b7 c4e4 c7c6 e4h7 b7a6 h7d3|2584|g
07N7O|rn2kbnr/pp2p1pp/3q4/3N4/8/7P/PPP2PP1/R1BQR1K1 b kq -|b8c6 c1f4 e7e5 f4e5 c6e5 d1h5 g7g6 e1e5 g8e7 h5e2 e8c8 d5e7|2585|mu
1lU9I|2rk1b2/pQ2p3/4q3/3p4/6n1/2N5/P1K5/R4B1R w - -|f1b5 e6e4 c2b3 c8c3 b3c3 d5d4|2585|hmpy
1Zbrf|8/6p1/1pk5/p4P2/P1P1K3/8/8/8 w - -|e4e5 c6c5 e5e6 c5d4|2586|z
1Q2d2|8/8/5pp1/4k3/6KP/8/5P2/8 b - -|e5e4 f2f4 f6f5 g4g5 e4e3 g5g6 e3f4 h4h5 f4e3 g6f5|2586|uvwz
1h8Tp|8/2R3R1/8/3p2k1/3P2P1/8/1r3PK1/q7 b - -|g5f6 c7f7 f6e6 g4g5 b2f2 f7f2 a1d4 f2f6 d4f6 g5f6|2586|uyC
1PPZy|8/P5kp/2B1ppp1/q2p4/3Q4/8/b1r2PPP/R5K1 b - -|e6e5 d4a4 a5c3 a1f1|2586|v
05G3v|r3r1k1/7p/p5p1/1bbP1p2/1p3B1R/1P4QP/2B1q1P1/2R4K b - -|c5e3 h4h7 g8h7 c2f5 e2d1 c1d1|2587|m
1EsQ6|8/8/1p3p1p/p3k3/P1B4p/1P2KP1P/2b3P1/8 b - -|e5f5 e3d2 c2b1 d2c1|2587|B
0AzWN|8/8/5kp1/p2p1p1p/P2P1K1P/8/6P1/8 b - -|f6f7 f4e5 f5f4 e5d5 g6g5 d5e4|2588|z
1Jijw|8/8/8/3k1pp1/1p6/1P2KP1P/8/8 b - -|f5f4 e3d3 d5e6 d3c4 e6e5 c4c5|2588|vwz
18ULC|r4R2/ppp5/5Q1p/4p1r1/1kP1P1q1/2N1P2p/P7/3R3K w - -|c3d5 b4a5 f6f1 g4g2 f1g2 h3g2 h1g1 a8f8|2589|nvy
1hcWf|r1b2r1k/pp5p/4p1q1/2Pp1p1R/8/1R6/P3B1PP/4Q2K b - -|f8g8 e1a1 g6g7 h5h7 h8h7 b3h3|2589|hmpy
07VjD|8/8/pp3p2/8/Pk2P2K/8/5PP1/8 b - -|b4a4 f2f4 b6b5 e4e5 f6e5 f4e5 a4a5 e5e6 b5b4 e6e7|2590|nuz
1MUyE|8/1p4k1/p1pp2p1/2P1p3/1P2P3/5P2/2PK2P1/8 b - -|d6d5 e4d5 c6d5 c2c4 d5c4 d2c3 g7f7 c3c4 f7e6 g2g3|2590|vwz
0xhOS|8/5p2/2k1p1p1/4P2p/4KPP1/7P/8/8 w - -|f4f5 h5g4 h3g4 g6g5|2590|vz
11gtZ|8/7p/1n3p2/8/3N4/1Pkp1P1P/P5P1/5K2 w - -|d4b5 c3b2 b3b4 d3d2|2590|nvB
0AF3g|1B6/6p1/4k3/1pppPb1p/5P2/P5P1/1P5P/6K1 w - -|b2b3 d5d4 b8a7 e6d5|2590|uB
1f39B|8/8/8/5pk1/r5p1/4P1K1/P2R4/8 w - -|d2f2 a4a3 f2e2 f5f4 g3f2 f4f3 e2d2 g5h4|2592|hvyA
0CiJ6|1r3r2/3R1pk1/6p1/2p5/6P1/P1P1P3/qP1R1Q2/2K5 w - -|g4g5 a2a1 c1c2 c5c4 b2b4 c4b3|2592|u
0y9MU|8/2k2N2/2n1PKp1/7p/5P2/6Pn/8/8 b - -|h3f4 g3f4 h5h4 f7e5 h4h3 e5c6 h3h2 e6e7 h2h1q e7e8q|2592|fnB
05SOm|6rk/3b1prp/p2p1Q2/2pPp3/3qP1P1/5B1P/5PK1/R6R w - -|f6d6 d7g4 h3g4 g7g4 f3g4 d4e4 g2f1 e4h1 f1e2 h1e4|2592|ghimo
0Mc5z|5rk1/ppp4p/3p2p1/3P1r2/1PP1N2q/P2Q4/R2B2PP/6K1 w - -|e4g3 f5f1 d3f1 f8f1 g3f1 h4c4 a2a1 c4d4|2592|y
0Wg34|1rr1b1k1/2q4p/4pBp1/2PpPn1P/2nP1P2/2RQ1B2/1p2N2K/1R6 b - -|g6h5 f3d5 e6d5 d3f5 e8g6 c3g3|2592|ho
0nfFx|r3r2k/pp2P1pp/8/3B4/3P1pb1/7q/PP2QP1P/2K1R2R w - -|e2e5 h3d3 d5b7 g4f5 e5f5 d3f5|2593|u
0Vhi5|r4r2/pp4bk/6pp/2p2p2/2P3nq/PPN1P1N1/1BQ2PP1/2RR2K1 w - -|g1f1 f5f4 e3f4 f8f4 d1d7 g4e3 f1g1 e3c2|2593|h
0FEKi|5rk1/8/R4pK1/5P2/8/8/8/8 b - -|g8h8 a6f6 f8g8 g6h6|2593|vA
1akb6|4kr2/p6Q/2n1q2p/3p3P/4N2B/3nP3/Pr3PP1/3R1K1R w - -|d1d3 b2b1 f1e2 b1h1 h7g6 e6g6|2593|i
1jus0|r6r/p2k1Qpp/1p1p4/8/4nB2/2P2bPq/PP3P1P/3RR1K1 b - -|d7d8 d1d6 e4d6 f4g5 d8c8 f7f3 c8c7 e1e7|2594|jmy
1HSax|8/8/1p2kp1p/8/4KP2/8/1P5P/8 w - -|e4d4 e6f5 d4e3 f5g4 e3e4 h6h5 f4f5 h5h4|2594|uvz
0ND1s|8/R2Qbr2/5p2/2q1kp2/2B1p3/5p2/1PP2P1P/7K w - -|d7e6 e5f4 e6f7 c5f2 f7g7 f2e1 g7g1 e1g1 h1g1 e7c5 g1f1 c5a7|2595|gmp
0BxB8|r3b2R/3k4/p3pQP1/3pP3/1BpP1PK1/P7/P5q1/8 w - -|g4h5 e8g6 h5h6 g2h3 h6g6 a8h8 f6e7 d7c8 e7c5 c8b7|2595|v
0XMMa|r1bqr1k1/1p3pbp/3p1np1/8/pn1N4/1BN1BP2/PPPQ2PP/R4RK1 w - -|b3a4 e8e3 d2e3 b4d5 e3d2 d5c3|2595|m
0OQQt|8/6p1/2k4p/1p2KP2/p6P/P7/1P6/8 b - -|c6c5 e5e6 c5d4 e6f7 d4e5 f7g7 e5f5 g7h6|2596|z
0gzTa|8/2k5/P6R/8/8/r2K4/7p/8 w - -|d3e2 a3a1 h6h7 c7b8 h7h8 b8a7|2596|vA
01BBu|2r5/3R4/2P2p2/1P3P2/7k/6pp/1K6/8 w - -|d7h7 h4g4 c6c7 c8c7 h7c7 h3h2 b5b6 h2h1q|2596|mnA
1S0xf|8/7r/pR6/P1k5/4pP2/6P1/3r1PKp/4R3 w - -|b6a6 e4e3 g2h1 e3f2 e1c1 c5d5|2596|hnvA
09HXJ|8/4k1p1/1p6/p1p2PP1/P2p2K1/1P3R2/8/4r3 b - -|e1e3 f3e3 d4e3 g4f3 b6b5 a4b5|2597|A
1Lg3U|6k1/5qrp/4b1pQ/3pP2P/2pP4/1pP1P3/1P5R/1B3rRK w - -|h2g2 e6h3 g2g3 f1g1 g3g1 f7f3 h1h2 f3f2|2597|y
00iXO|r6r/pp2kB2/1bpR1p2/4p1p1/6b1/1QP3p1/PP3PP1/4R1K1 w - -|d6d2 b6f2 d2f2 h8h1 g1h1 g3f2|2598|gmn
0XAOu|2kr1r2/pppqbpQp/2n1b2B/1B1pP3/8/2P2N2/PPP3PP/R3K2R w KQ -|e1c1 f8g8 g7h7 g8h8 h7d3 h8h6|2598|i
0k7dV|1r2q1k1/p4pBp/3p2p1/Q1p5/4Pnb1/P7/R2N1PPP/4K2R w K -|g7h6 b8b1 d2b1 e8e4 e1d2 e4e2 d2c3 f4d5 c3b3 c5c4|2598|gmo
0rj5W|r4r2/p1p4k/1p1ppq1p/8/2PPbBRp/P1P5/3Q1P2/2KR4 b - -|e4f3 d2d3 h7h8 d3f3 h6h5 g4g8 h8g8 d1g1|2599|gmp
0TE7s|1R6/5pk1/3p2pp/p2P1q2/P1Pp1P2/5Q2/3r2NP/6K1 w - -|b8b3 f5c2 g2e1 d2d1 g1f1 c2c1 f3d1 c1d1|2599|h
02u6i|8/1p6/2b5/p2pPk2/2P1pp2/8/P3KPr1/3Q4 w - -|c4d5 c6b5 e2d2 e4e3 d2c3 e3f2 d1b1 f5g5 b1b5 g2g1|2600|hmnv
0RANK|2r2rk1/p1p1q1bp/1p4p1/3b4/3PN3/1P2P3/P1Q1B1PP/2R1R1K1 w - -|e4c3 e7e3 g1h1 d5g2 h1g2 f8f2 g2h1 e3f4 e2c4 g8h8 c2f2 f4f2|2600|py
1DPt6|4Q3/5ppk/4p1bp/3p4/2p2P2/5B1P/P5PK/1r6 w - -|a2a4 c4c3 f4f5 c3c2 f5g6 f7g6 e8e6 c2c1q|2600|mn
0bguZ|r5k1/1p3p2/6pp/8/N7/1p1P2P1/2r2P1P/R4RK1 w - -|f1b1 c2a2 a1a2 b3a2 b1a1 a8a4|2600|kn
1FLQ7|rn1qr1k1/pbpp1ppp/1p1b4/8/8/2PBBN2/PPP2PPP/R2Q1RK1 w - -|d3h7 g8h7 f3g5 h7g8 d1h5 d8f6|2600|f
1kLTB|r1b1k2r/ppp1bpp1/2p2q2/8/3PP1P1/2P1B1p1/PP2B2P/RN1QK2R w KQkq -|b1d2 f6h4 d2f3 g3g2|2600|jn
0SltD|3rr1k1/pb5p/2p2qp1/1PPpp3/1P1nB3/3Q1N2/P4PPP/3RR1K1 w - d6|b5c6 b7c6 f3d4 d5e4 d3b3 c6d5 b3e3 e5d4|2600|l
139Wd|8/pp5p/6p1/3Q4/5p2/2P2k2/4qB2/6K1 b - -|e2e4 c3c4 g6g5 g1f1 e4d5 c4d5|2600|u
0YKFI|4r1k1/1p2P2p/p1p2Q2/2P2R2/Pr4q1/6P1/6BP/7K b - -|g4g7 g2d5 c6d5 f5g5 g7g5 f6g5|2601|hm
0S8ya|R7/8/1P5k/2K5/6p1/8/8/1r6 b - -|g4g3 a8a3 h6g5 a3g3|2601|A
0a40R|8/8/4p1p1/3pP1k1/p1pPp3/P1P1P1K1/6P1/8 b - -|g5f5 g3h4 g6g5 h4h5 g5g4 h5h6|2602|vz
0efCP|8/PK6/3Rn2p/5k2/1P4p1/8/8/r7 b - -|h6h5 d6d5 f5g6 d5a5 a1f1 a7a8q|2602|n
1WoZ8|5rk1/4Rp2/2pQ1bp1/1rP3qp/2N1P3/5PP1/P6P/3R2K1 w - -|e7c7 f8d8 d6c6 d8d1 g1g2 b5b8|2602|iv
1KXEx|2R5/p2r1k2/1p2rq2/8/1p4QP/4P1P1/P4PK1/8 b - -|d7d2 g4g8 f7e7 g8e8 e7d6 e8d8 f6d8 c8d8 d6e7 d8d2|2603|iy
01uWs|2kr3r/bpp2pp1/2pqbn2/P6p/1p2P3/2PP3P/2N1BPP1/R1BQK2R w KQ -|c2b4 f6e4 d3e4 d6c5 e1g1 d8d1|2604|jm
0Wk5a|8/8/5p1p/8/2P4k/p3K3/P7/8 b - -|h4g4 e3d4 g4f5 d4d5 f5g6 c4c5 g6f7 d5d6|2605|uvz
10abZ|r4rk1/5ppp/1pp1bn2/6N1/3p4/2P1R3/PP3PPP/RN4K1 w - -|g5e6 d4e3 e6f8 a8a2 a1a2 e3e2 b1d2 e2e1q|2605|mn
0sUUc|r1k4q/2p4p/7Q/1R1p1b2/2p1n3/P3P2P/2P2PP1/4K1NR w K -|b5d5 h8c3 e1f1 c3a1 f1e2 e4c3 e2f3 f5e4 f3g3 e4d5|2605|g
1AqOA|8/8/4p3/1k3p2/6P1/5P1K/8/8 b - -|b5c5 g4g5 c5d6 f3f4 e6e5 g5g6|2605|uz
0XGnb|r4k2/1p2p1q1/1Q5R/3P2p1/2P2pB1/1P3P1P/r5PK/8 w - -|h6g6 a2g2 h2g2 a8a2 g2h1 a2a1|2606|mp
0du9w|3r4/pp2Q2p/3P1ppk/8/3B4/1B3r1q/P6P/R5K1 w - -|e7d8 h3g4 g1h1 g4e4 d8f8 h6g5|2606|g
10ngI|2r3k1/1p2qpp1/2n1r2P/8/1p1pNQ2/P2P4/3K1P2/5R1R b - -|b4a3 h6g7 e7b4 d2e2 b4b2 e2f3 c6e5 f3g2 b2b5 h1h8 g8g7 h8c8|2606|in
1I3Il|8/8/3k1p2/pKp1p1p1/P3P2p/5P1P/5P2/8 b - -|d6e6 b5a5 f6f5 e4f5|2606|z
0A05m|5rk1/pp4p1/7p/3pp2Q/P2n4/2Pbq2N/1P1N1bPP/R1BK3R w - -|c3d4 f8c8 d2c4 d3c2 d1c2 c8c4 c2b1 e3d3 b1a2 c4a4|2607|cpy
1eCDR|8/pp6/4kppp/8/1P2KP1P/P7/7P/8 w - -|h2h3 b7b5 h4h5 f6f5 e4d4 g6g5 f4g5 h6g5|2607|uwz
0lsLh|5rk1/pppq2pp/3p2r1/8/4PP2/N5b1/PPP1Q2P/4RRK1 w - -|h2g3 d7h3 e2h2 g6g3 g1h1 h3g4|2607|ry
0uCom|8/4k3/ppp1pp1p/5P2/1PP1K3/8/P5PP/8 b - -|e7d6 f5e6 d6e6 g2g4 c6c5 b4c5|2607|uz
1amgi|r1r3k1/pR3p1p/2pp1p1B/4P3/2b1B3/b3P1P1/P4R1P/6K1 b - -|f6e5 f2f5 g8h8 h6g5|2607|v
1QBR4|r1bq1rk1/p2n1p2/1p2p1p1/2np2p1/6Q1/3B4/PPP2PK1/R1B4R b - -|g8g7 c1g5 f7f5 h1h7 g7h7 g4h4|2607|mp
1CrRv|3R4/5pkp/2p5/8/2r1p2P/4P1P1/5PK1/8 w - -|d8d4 c4d4 e3d4 g7f6 f2f3 f6f5|2608|vA
08aqk|1k4r1/pp6/6q1/4P3/2Pp4/1P3RP1/P3RK1r/5Q2 w - -|f2e1 h2h1 f1h1 g6b1 e1d2 b1h1|2608|himy
0Z4MG|6k1/6p1/p6p/1q6/1P2QK2/7P/6P1/8 b - -|g8f7 e4f5 b5f5 f4f5 g7g6 f5e5 f7e7 h3h4|2608|vwC
0bW8R|r6k/4rpbp/6p1/8/1K1P1B2/1P3P2/6PP/3R3R w - -|d4d5 a8c8 b4a4 e7a7 a4b5 a7b7|2608|u
0a1p5|R7/8/2p5/P7/1bPkp3/1P3p2/4K3/8 w - -|e2f1 e4e3 a8d8 d4c5 d8e8 e3e2 f1f2 b4a5 e8e5 c5b6|2609|nvy
0opSo|5r2/p2nk3/1pQN2p1/4q3/7p/4p2P/PPP3P1/1K1R4 b - -|e3e2 d6c8 f8c8 c6d7 e7f6 d1d6 e5d6 d7d6|2609|gy
0GK2k|r1b5/1p6/2p1pP1k/p3K3/3P4/P7/5P2/3r1BR1 b - -|b7b5 f6f7 c8a6 e5f6 d1f1 g1f1|2609|n
1Me6z|8/5p1p/4pk2/pK1b4/1p4P1/1B4P1/P6P/8 w - -|b3d5 e6d5 b5a5 b4b3 a2b3 d5d4|2609|v
07Duy|2r1kr2/2q2p1R/3p4/p2BbPQ1/1p2P2P/3p4/PPPR1P2/1K6 w - -|c2c4 b4c3 d5f7 c7f7 h7f7 c3c2 d2c2 d3c2|2610|mn
0OqYl|1k6/1ppq1p2/p1r2b1Q/4p3/1B1nP1b1/P2B1N2/1PP2PP1/1K1R4 w - -|b4c5 g4f3 g2f3 f6d8 h6d2 c6c5|2610|u
1KGbB|1k1r2r1/pppq1p1p/2n2p2/1B1p1b2/Q2P4/2N1P3/PP3PPP/R4RK1 w - -|b5c6 g8g2 g1g2 f5h3 g2h1 h3g2|2611|mpy
0pDkf|r1bq2k1/4bp2/pp1ppprB/7Q/4P1R1/PNN5/1PP3PP/6K1 b - -|d8e8 g4h4 e7f8 h6f4 f8g7 h5h7 g8f8 f4d6|2611|quy
1S102|8/k5p1/Pp2pp1p/1K6/3P2PP/6P1/8/8 b - -|g7g5 h4h5 f6f5 d4d5 f5f4 g3f4 g5f4 b5c4 f4f3 c4d3 f3f2 d3e2|2611|uwz
1UYK1|5k2/p1p2p2/1pK5/3P1B1p/2P4P/Pr4b1/1P4R1/8 b - -|f8e7 g2g3 b3g3 c6c7 e7f6 f5c8|2611|v
1aUc7|1Q4R1/5p1p/p3bppk/1p6/7q/5P1P/2r3P1/1R5K b - -|h4f2 b8f4 h6h5 b1g1 f2g3 f4g3|2611|u
1W3os|1R6/2K5/3P4/2k5/p6r/8/8/8 b - -|a4a3 d6d7 h4d4 b8b3 a3a2 b3a3|2612|nA
0QzTo|4r1k1/R4pp1/2Q4p/1pPP4/1P1b4/4r3/6PP/5K2 w - -|g2g3 e3f3 f1g2 f3f2 g2h3 e8e2 c6c8 g8h7|2613|uy
1ISTe|8/5pk1/q4bp1/2pBp3/6PP/1PPRQ2K/2r5/8 w - -|e3f3 e5e4 d5e4 f6e5|2613|q
1lbjw|5rk1/p3qpNp/bp1p1b2/3BpP2/1P1nP1Q1/P1R4P/6PK/5R2 b - -|a6f1 g7e6 g8h8 e6f8|2614|jy
1lgIX|1k1r3r/pPp5/8/2N1R2p/2Pq2p1/P6P/5PP1/1R4K1 b - -|a7a5 c5a6 b8a7 b7b8q d8b8 a6b8|2614|n
062TF|r4n1r/6R1/2k1Pp1p/1bPp1P2/1Q1P3p/5N1q/1P3K2/2R5 b - -|h3f5 g7b7 f5d3 b7b6 c6c7 b6b5|2614|o
1GK5g|8/6p1/1p3p1p/pPp2P2/P1P2KPk/8/2P5/8 w - -|f4f3 h4g5 f3e4 g5g4 e4d5 h6h5 d5c6 h5h4 c6b6 h4h3 b6a5 h3h2|2614|nuz
0EOLc|8/p7/1p6/3r3p/2p4P/P1B1kp2/1P6/4KR2 w - -|f1f2 d5d1 e1d1 e3f2 c3d4 f2f1|2614|ov
1VXAY|8/3n2p1/1p3p1p/1K1kp3/1P6/4BP2/6PP/8 w - -|e3b6 d7b6 b5b6 f6f5 b6c7 e5e4|2614|u
1TJNl|r1bq2nk/2p2Qp1/3p3P/pp2p3/4P1p1/1P1P4/1PP2PP1/2KR3R b - -|g8h6 f7g6 d8f8 h1h6 g7h6 d1h1|2615|mqr
16x3l|8/8/2k5/pp3p1p/3K1P2/P2P2PP/8/8 w - -|d4e5 b5b4 e5d4 c6b5|2615|vz
0auQ4|8/8/4p3/8/4k1P1/r7/4K3/6R1 w - -|g4g5 a3a2 e2e1 e4f3 g1f1 f3e3 e1d1 a2a1 d1c2 a1f1|2615|iyA
0O33r|rn1q1r1k/pp3p1p/5p2/7Q/3p4/3B2bP/PPP2PP1/R5K1 b - -|g3f2 g1f2 f6f5 d3f5 h8g7 h5h7 g7f6 h7h6|2615|fy
0mEAp|r7/2q1kp1p/2p1pp2/2Pp1b2/3P4/1P3Nr1/P3B2P/R2Q1RK1 w - -|h2g3 c7g3 g1h1 f5e4 f1f2 g3f2|2615|y
0kw5q|6k1/pQ4pp/1b2n3/5pP1/3q1P2/7P/PPr5/R1B2R1K w - -|b7b8 e6d8 b8a8 c2c6 a8c6 d8c6|2616|v
1Agr9|8/2k5/2P2R2/1p1K4/1P5r/8/8/8 b - -|h4b4 f6f7 c7b6 f7b7 b6a6 b7b8 b4c4 d5d6|2616|vyA
03yEO|r6k/6p1/4Q2p/p4N2/6n1/8/Pq3PPP/3R2K1 w - -|e6f7 b2f2 g1h1 a8g8 f5h6 g7h6|2616|u
01cHu|4r1k1/2q1Ppp1/2pR1n2/p4NpP/8/PQ6/2P5/2K5 w - -|d6f6 g7f6 f5h6 g8h8 h6f7 h8g7 h5h6 g7g6|2617|f
0zQbV|r3kbnr/p4ppp/1pn1p3/3p4/3P1P2/3B1P2/PqPBN2P/R2QK2R b KQkq -|g8f6 a2a3 c6d4 d2c3|2617|u
0Bwhr|7k/1p3p1p/p2bp3/2qp1p1Q/3n1P2/1P1R2NP/P5P1/6K1 w - -|h5f7 d4e2 g1f1 e2g3 d3g3 c5c1|2618|j
0z9Ia|8/2p5/1p1p4/p2P1kp1/P1P4p/5P1P/5KP1/8 w - -|f2e3 f5e5 e3d3 b6b5 a4b5 a5a4 d3c3 a4a3 c3b3 e5d4 b3a3 d4c4|2618|uwz
0GYeR|8/8/7p/p1kpr1pP/Pp2PpP1/1PpR1P2/2P5/3K4 w - -|e4d5 c5d6 d3d4 e5e3 d4e4 e3f3|2618|A
1UDov|2b5/5K2/1pPk4/1P1p1p2/3Pp1p1/1B4P1/5P2/8 b - -|c8e6 f7e8 f5f4 e8d8|2618|vB
07Uyt|8/p3kp2/4b3/2P3p1/3KB1Pp/7P/P7/8 b - -|e7d7 e4d5 e6d5 d4d5 f7f5 g4f5 g5g4 d5e4|2619|vB
0WzSy|3r1rk1/p1p2ppp/1bQ5/3Nq3/4p1b1/4B3/PPP2PPP/3R1RK1 w - -|d1d2 d8d6 c6c4 b6e3 d5e3 d6d2|2619|kl
020IV|8/4kp1p/p7/1p1K2p1/2pP2P1/2P4P/P7/8 b - -|e7f6 a2a3 a6a5 d5c5|2619|uz
1ja1B|8/4k3/2B3R1/pp5p/2p2P1P/P1r5/6K1/8 w - -|g6g3 c3g3 g2g3 c4c3 c6e4 b5b4 a3b4 a5a4|2620|v
1lgRq|7k/6r1/p2p1Q2/8/NpB1P3/1K2q2p/PP6/8 w - -|b3b4 a6a5 b4a5 e3g5|2620|p
0URKL|8/R7/2p5/4k3/1P6/P3rp2/2K5/8 w - -|a7e7 e5f4 e7f7 f4g3 c2d2 e3a3 f7g7 g3f2|2620|vA
1MTrr|2q2b2/2p4k/2p3pp/2N5/1r1P4/6P1/P1Q1P1KP/R7 w - -|c2e4 f8c5 a1f1 c8g8|2621|q
1e8m2|8/2Q5/6pk/4Kp2/8/4P3/8/5q2 b - -|f1f3 e5f6 f5f4 c7g7 h6h5 g7g6 h5h4 g6g5 h4h3 e3f4|2621|C
04RyU|1r1q1rk1/ppp2p1p/8/2bP2N1/2P5/6Qp/PP4P1/R1B4K b - -|h3g2 g3g2 d8f6 g5e4 f6g6 e4c5|2621|gj
15dg6|8/7p/8/p2p1kp1/3P4/4KP2/P4P1P/8 w - -|a2a4 h7h6 h2h3 h6h5 f3f4 g5f4 e3d3 f5g5 d3e2 g5h4 e2f3 h4h3|2621|uwz
0qWJK|rn1q2k1/pbpp2pp/1p2p1r1/5p2/P1PPn3/2PBPN2/2Q2PPP/R1B2RK1 w - -|a4a5 e4d2 e3e4 d2f3|2621|hy
1Ggyb|8/6R1/8/6p1/7P/pk3K2/2r5/8 w - -|h4g5 c2c3 f3e4 c3c4 e4f5 a3a2|2621|nyA
0aaJE|3r1k2/8/p1pp1pQ1/1pn2P1B/4q3/8/PPP5/5RK1 b - -|e4e3 g1h2 e3e5 h2h3 d8d7 f1g1|2621|v
0neOV|rnbqkbnr/ppp3pp/8/7Q/4pp2/1B6/PPPP2PP/RNB1K2R b KQkq -|e8d7 h5d5 f8d6 d5f5 d7c6 b3a4 b7b5 f5b5|2622|c
0aMbT|8/4bk2/3p4/1Q1Pp3/rBn1Pp1p/P1P2P1R/K4Pq1/1N6 w - -|b5a4 g2f2 a2b3 f2b2 b3c4 b2e2 c4b3 e2d1 b3b2 d1a4|2622|gimo
0Ajqd|8/1p5p/6p1/pP6/P2pkP2/1b1N2PP/4K3/8 b - -|b3a4 d3c5 e4d5 c5a4 d5c4 g3g4|2622|gv
1Y3VY|8/8/8/8/1P3KP1/2k5/3n4/8 b - -|c3b4 g4g5 d2c4 g5g6 c4b6 f4e5 b6d7 e5f5|2623|uvB
0vm9W|8/1k4p1/p5p1/4pp2/1K1p4/3P1P1P/P5P1/8 b - -|b7b6 b4c4 b6c6 f3f4|2623|z
1lfA8|4k3/1b4p1/pp1bPp2/3p1P1r/1P1N3p/P5qP/3Q1RP1/5R1K w - -|d4f3 d5d4 h1g1 h5g5 d2d4 b7f3 d4d6 g3d6|2624|hu
0up8u|8/8/1p5p/4k1pP/pPR1P1K1/P1P3P1/4r3/8 w - -|b4b5 e2e4 c4e4 e5e4 c3c4 e4e5 c4c5 b6c5 g4f3 e5d6 f3e4 d6c7|2624|vwA
1UXpU|8/p4p1p/3k4/P5p1/2K1p3/4P1P1/5P1P/8 b - -|f7f5 g3g4 f5g4 c4d4 d6e6 d4e4 a7a6 e4d4|2626|vz
0DoNL|5k2/1R6/7p/4KP1P/8/8/8/7r b - -|h1h5 e5e6 h5h1 b7b8 f8g7 f5f6 g7g6 b8g8|2627|yA
1bdyQ|8/8/6K1/2r2P2/1p1k2P1/8/8/1B6 b - -|d4e5 f5f6 e5f4 f6f7 c5c6 g6h5 c6c8 g4g5|2627|nv
1DJta|8/2q5/5kp1/2PQ1p1p/8/5KPP/8/8 b - -|c7e5 d5e5 f6e5 h3h4 f5f4 c5c6 f4g3 c6c7|2628|nuC
1Nada|2rqk1nr/3n1pp1/p1NPp2p/1p6/7P/2Q5/PP3PP1/R1B1K2R b KQk -|d8b6 c3g7 b6c6 e1g1|2628|mv
1Vgtl|3b1B2/3b1pR1/4p2k/p2p4/2pP1PK1/2r3NP/8/8 b - -|e6e5 g3f5 d7f5 g4f5 d8e7 g7g6 h6h7 g6h6 h7g8 f8e7|2629|jy
1i8AD|1r2kb1r/p4p2/b1p1p1pp/q1ppP1N1/P2P4/2P4Q/2PB1PPP/R3K2R w KQk -|g5e6 a6c8 c3c4 a5b6 c4d5 c6d5|2629|u
16Nld|8/6p1/5p2/5P1p/1K2Bk2/2p2P2/8/8 w - -|e4d3 c3c2 d3c2 h5h4 b4c4 h4h3|2629|nuB
0ahro|8/6p1/8/Pp3pp1/1P2k3/4P2P/r5P1/1R3K2 w - -|g2g4 f5f4 e3f4 g5f4 g4g5 f4f3|2630|A
17NCU|2r3k1/1p2pp1p/3pq1p1/1n4PP/pBr1P3/P3QP2/1PP5/1K1R3R w - -|c2c3 c4b4 c3b4 b5c3 e3c3 c8c3|2630|m
1K3lj|6r1/5p2/R7/4Pk1p/1P4r1/P2R2nK/1N6/8 w - -|b2d1 g3e2 d3f3 e2f4|2630|u
0B1Wu|2r2rk1/1p3p2/4b1p1/6PR/2p5/1P4Q1/P3PP2/2K2B2 w - -|h5h6 c4b3 c1b2 c8c2 b2b1 b3a2 b1c2 a2a1q g3c3 e6f5 e2e4 f5e4|2631|jny
0d5Ew|5rk1/6p1/3NP2p/2p2P1P/1p2Q3/3P1P1K/8/6q1 b - -|g1d4 e4d4 c5d4 e6e7 f8a8 f5f6|2631|n
1AdMw|r3r1k1/pppbqpn1/1b2p1pB/4P1N1/3P1PPP/P2R4/1PQ4K/5R2 b - -|d7c6 h6g7 g8g7 f4f5 f7f6 g5e6|2631|y
1Rwrm|8/8/4p2p/5p2/8/3K1kP1/8/5N2 w - -|d3d2 f3f2 f1e3 h6h5|2632|vB
1mOB5|8/8/pp3kpp/2pp4/3P1PPK/2P5/PP6/8 b - -|c5d4 c3d4 f6e6 f4f5 e6f6 f5g6|2632|wz
0Mc5l|r3r1k1/bpp3pp/6p1/p2qNn2/P2P4/1PP4P/2Q2PP1/R1B2RK1 w - -|c1e3 e8e5 d4e5 f5h4 f2f4 a7e3|2632|my
1ICAz|8/p1k2p2/P7/1PP3p1/3K4/8/8/8 b - -|f7f6 d4d5 g5g4 b5b6 a7b6 c5c6|2632|yz
1conC|8/8/pp6/4p2K/5k2/8/PPP2P2/8 w - -|h5h4 e5e4 c2c4 a6a5 a2a4 f4f3|2633|uz
13qr5|r5k1/p2p4/1p2q2p/5rp1/1B1Pp3/5p2/1P2QPPP/R4RK1 w - -|e2d2 f5f4 g2f3 e6h3|2633|qu
1CZxU|2k5/1p6/1Kp5/8/P1P5/8/8/8 b - -|c8b8 c4c5 b8a8 a4a5 a8b8 a5a6 b7a6 b6a6 b8c7 a6a7|2634|uwz
0gWNO|7k/8/Bp1P4/p7/2P5/P5p1/r7/6K1 b - -|a2a3 a6b7 a3a1 g1g2 h8g7 d6d7 a1d1 b7d5 g7f6 d7d8q|2634|nu
170lR|8/8/3p3r/1P1Pp1K1/8/3BP2k/8/8 b - -|h6h4 d3f5 h3g3 e3e4 h4h8 g5f6 h8e8 f6f7|2634|u
0HIWV|r4rk1/p1p3pp/2pb4/5p2/6nq/2N1PQ1P/PPP2PP1/R1B1R1K1 w - -|h3g4 d6h2 g1f1 f5g4|2634|ry
1M65u|r3k1r1/ppR2p2/3p2qp/4n2b/3bP3/1B5P/PP1N1PN1/R4QK1 b q -|e5f3 d2f3 h5f3 b3f7 g6f7 f1b5 e8d8 c7f7|2635|gmrx
1jUnZ|2r2rk1/3qpp1p/3p4/2p2p1Q/1p2P3/3P1R1P/2P3P1/5R1K b - -|f7f6 f3g3 g8h8 h5h7 h8h7 f1f4 d7e8 f4h4 e8h5 h4h5|2636|cmy
0NM2P|8/8/3k2p1/p2p1p2/1p1P1P2/2P1K1P1/1P6/8 w - -|e3d3 b4c3 d3c3 d6c6 c3b3 c6b5 b3a3 b5c4 a3a4 c4d4|2636|z
08qSi|5r1r/k5pp/1p6/p1pB4/P3P3/4B3/1q4PP/1RR4K b - -|b2e5 c1c5 f8f1 b1f1 b6c5 f1f7 a7b8 e3f4 e5f4 f7f4|2636|h
0VPVH|8/7p/8/2kp1pK1/1r3P2/7P/8/1R6 w - -|b1b4 c5b4 g5f5 d5d4 f5e4 b4c4|2636|uv
0AOZj|6Q1/4b1p1/4Ppkp/8/6PP/4P1B1/2q2P1K/1q6 b - -|e7f8 e6e7 f8e7 h4h5 g6g5 g8g7 c2g6 h5g6|2638|gno
11fHn|3r4/p3qpk1/4p1p1/1pp1P1P1/3rN2P/1P1B4/P1P2Q2/5RK1 w - -|e4c5 d4g4 g1h2 d8h8 f2f6 g7g8|2639|v
0W3GM|r2qr3/1p3pk1/2p2nnp/p1b1pR2/2P1P3/3P2Q1/PP2B1PP/R1B4K b - -|d8d4 c1h6 g7h6 g3g5 h6h7 f5f6|2640|gmp
0THsN|7k/ppNq4/3pNpp1/4n3/P1n1P1P1/5P2/1PP1Q3/2K5 w - -|f3f4 d7a4 c1b1 e5f3 e2f3 c4d2 b1c1 d2f3|2641|gmpu
1F7BD|5bk1/1b2qnp1/4p2p/2B1P3/3p1QPP/2PN4/8/5R1K w - -|h1h2 e7h4 h2g1 f7g5 f4f8 g8h7 f8h8 h7h8|2642|mu
10zOl|8/8/p3p1p1/8/2k1PPP1/4K3/8/8 b - -|a6a5 g4g5 a5a4 e3d2 c4b3 d2c1|2642|uvz
0PQbc|r1bk3r/ppN2pp1/8/3p4/1B3Pp1/3BP1q1/PPP3P1/R2Q1RK1 w - -|f1e1 g3h2 g1f1 h2h1 f1f2 g4g3 f2f3 h1h5 f3g3 h5h4 g3f3 c8g4|2643|cy
0UoAK|1rbqr1k1/4pp1p/6pB/p2B4/7P/5P2/PbPQ2P1/1K1R3R w - -|d5f7 g8f7 d2f4 c8f5 d1d8 e8d8|2643|f
0PcEZ|r4rk1/p1p4p/3qp1p1/3nb3/2B5/4P3/PP3PPP/R1BQK2R w KQ -|d1g4 e5b2 c4d5 b2c3 c1d2 c3d2|2644|gm
131uK|8/p7/2pk1p1p/1p3P2/1P1K3P/P3P3/8/8 w - -|e3e4 h6h5 d4e3 c6c5 b4c5 d6c5 e4e5 f6e5|2644|uwz
11NqW|8/5pp1/3k3p/7P/p1p1p1P1/P3P3/1PK5/8 b - -|g7g6 g4g5 d6e6 h5g6 f7g6 g5h6 e6f7 c2c3|2644|z
1U6j1|7r/1k6/p6p/1ppb1ppq/4n3/Q1P4P/PP1r1PPN/R3RBK1 w - -|f2f3 h5h4 f3e4 h4f2 g1h1 d5c4|2644|m
15iay|Q6r/p2n1kpp/5q2/4p3/1Prb4/P7/R2P1PPP/1NB2RK1 w - -|a8h8 d4f2 g1h1 c4h4 f1f2 f6f2|2644|y
1Xaiq|8/8/4k2p/1p1p2p1/2pP2P1/2P5/1PK4P/8 b - -|e6d6 c2b1 d6c6 b1a2 b5b4 c3b4|2645|z
0qBuD|8/4kp2/6p1/2p4p/4B2n/pP3PP1/P1P5/3K4 b - -|h4g2 d1e2 f7f5 e4f5 g6f5 e2f2|2645|m
0KOZY|4r3/pp3pkp/3p2p1/5PN1/2Pq4/3n1Q2/P5PP/5R1K b - -|d4f4 g5e6 f7e6 f3b7 g7f6 f1f4|2645|jm
1Q9YA|r3k2r/4bppp/p3p1b1/q1nB2N1/1p1P1BP1/7P/PP3P2/R2Q1RK1 b kq -|c5d3 d5c6 e8f8 g5e6 f7e6 d1f3 d3f4 f3f4|2646|gm
1S5uZ|8/1p3p1k/p3p2p/P1Np4/1P1P1qrP/2P4Q/4R3/7K w - -|c5d3 f4f5 e2e3 f5h5 h3f3 h5h4 f3h3 h4g5|2646|y
07CMS|5B2/1p5p/p5p1/8/1Pk2PPP/5K2/2n5/8 b - -|c2b4 f8b4 c4b4 f4f5 g6f5 g4g5 a6a5 h4h5 a5a4 g5g6 h7g6 h5h6|2646|mu
0Z1Qf|8/8/1k1p4/1p1K4/p3N3/1pbP4/P7/8 w - -|e4c3 b3a2 c3a2 b6a5 a2c1 b5b4 d5c4 d6d5|2646|nuB
0gHdq|8/8/2p3pp/3k1p2/p1P2P2/P2K2P1/7P/8 b - -|d5c5 d3c3 g6g5 h2h3 c5d6 c3b4|2647|uwz
0UACx|8/5pk1/7p/6p1/1p6/6P1/1PK3P1/8 b - -|g7f6 c2b3 f6e5 b3b4 e5d5 b4a5|2648|vz
0Yy6b|8/8/4k3/2R5/1R1p1P2/1PpP3P/r1r3PK/8 w - -|b4d4 c2g2 h2h1 g2e2 d4e4 e2e4 d3e4 c3c2|2648|nuA
1hIbM|6k1/p1r3p1/1p1pr3/7R/1P1Qp2n/P3P1qP/1B4P1/5R1K w - -|f1g1 h4f3 g2f3 g3f3 g1g2 f3h5 g2g7 g8f8|2648|gm
0DUKK|8/2pQ1pk1/pp2r3/2p3p1/2P5/4PqP1/PP1R1P2/6K1 w - -|d2d5 e6f6 d5g5 g7h6 d7d2 h6g5|2649|uv
0kXxf|4B3/8/4p1p1/5bKp/4kP1P/8/8/8 w - -|e8g6 f5g6 g5g6 e4f4 g6h5 f4f5 h5h6 e6e5 h4h5 e5e4 h6g7 e4e3|2649|uB
0vA6s|8/5pkp/8/3pq3/6P1/4Q2P/5PK1/8 b - -|e5e4 e3e4 d5e4 g2g3 g7g6 g3f4 h7h5 g4g5 e4e3 f2e3 f7f6 g5f6|2649|uC
0wOhm|rqbr1nk1/2b3pp/p1pBp3/1p2PpQB/1P3P2/2NR4/6PP/R6K b - -|d8d7 d6f8 g8f8 a1d1 d7d3 d1d3|2649|u
0s3O9|8/8/p1p2kp1/2P1p2p/PP2K3/5P2/7P/8 b - -|f6e6 h2h4 g6g5 h4g5 h5h4 e4e3|2650|uvz
09Jue|r1bqk3/pp2b2Q/2p2rn1/6B1/2pP4/8/PPP2PPP/R3R1K1 b q -|d8d4 h7g8 g6f8 e1e7 e8e7 g8g7|2650|hmopy
1L8cC|2b5/p5k1/2p2p1p/1p1p1N2/1P1P1K2/7P/P5P1/8 b - -|c8f5 f4f5 g7f7 g2g4 f7e7 h3h4|2650|uvw
1RIIp|8/8/8/6p1/4kp2/6PP/4KP2/8 b - -|f4g3 f2g3 e4f5 e2d3 f5e5 d3e3|2650|vwz
0vrXj|8/4kp2/pp6/2pP4/P1P2P1p/5K1P/8/8 w - -|f3g4 e7d6 f4f5 b6b5 c4b5 a6b5 a4a5 d6d5|2650|z
1I6Iq|8/7p/PR4p1/1b1r4/8/2Bp2P1/4pPk1/4K3 b - -|d5f5 a6a7 b5c6 b6c6 f5f2 e1d2|2651|n
1QDJj|3r2r1/pb1q3k/1p1P2pp/2p1p2n/P1Pb2N1/1P1B3P/4Q1PB/3R1R1K w - -|g4e5 h5g3 h2g3 d7h3 g3h2 d4e5 f1f7 g8g7 f7g7 h7h8 g7h7 h8h7|2651|hm
1H0oz|r3k3/p1p1q3/1p5p/3p1p2/4bP2/3B3N/PP2QPrP/4RK2 b q -|e7g7 d3e4 f5e4 e2h5 e8f8 h5f5 g7f7 f5f7 f8f7 f1g2|2651|y
1Di98|r3k3/1pb2pp1/p1n1pn2/3p2P1/3P4/4BB1r/PPP1NKPq/R2Q1R2 w q -|f1h1 f6e4 f3e4 c7g3 f2f1 h2h1|2652|hms
0HZj3|8/pb5k/1p3Ppp/2p3q1/2Bp4/P2P3Q/1PP1r1PP/5RK1 w - -|f1f2 g5c1 f2f1 c1e3 h3e3 e2g2|2652|moy
1aPuS|6r1/pQ2RRbk/2p3pp/3p4/2nP4/2P4P/PP1q2P1/6K1 b - -|d2c1 g1h2 h7h8 b7c7 c4d2 c7f4|2652|v
07Lzp|4b3/8/5p1p/2k1pPp1/2p1P1P1/2P3P1/2BK4/8 w - -|c2b1 e8a4 b1c2 c5b5 d2c1 a4b3|2653|uB
1Vx7y|2r5/1p1r2kp/p5p1/5N2/Pq3n1Q/8/5PPP/3R2K1 b - -|g6f5 d1d7 g7g6 h4h7 g6f6 d7f7 f6e5 h7f5|2653|f
1EMXf|8/8/2K2p2/1Bp3p1/PkP3P1/4b3/8/8 b - -|e3d4 c6b6 f6f5 a4a5 f5f4 a5a6|2653|uB
0wsxz|r1b1r1k1/pppp1ppp/8/4Pq2/1B6/7P/PPP3P1/R2QR1K1 b - -|e8e5 d1d5 d7d6 e1e5 f5e5 a1e1 c8e6 e1e5 e6d5 e5d5|2653|pqr
06sAf|q3r1k1/2p2ppp/p2b4/1p6/3n4/3PB3/PPP1QPPP/RN4K1 w - -|e2d2 d4f3 g2f3 a8f3 b1c3 d6h2 g1h2 e8e5 e3g5 f3h5 h2g1 e5g5|2653|my
1YsSR|Q7/1K4p1/6p1/1q2k3/1P6/8/7P/8 w - -|b7c8 b5c4 c8b8 c4b4|2654|C
1ODRs|r4k2/p7/q5pp/3p4/1p1P1N1P/2P3R1/PPK2P2/6R1 b - -|a6a2 f4g6 f8e8 g6e5 b4b3 c2d3|2654|uv
1dr7t|2r5/1RP2p2/1k6/4n3/2p1B2p/6p1/P5P1/6K1 b - -|b6c5 e4f5 c4c3 f5c8 c3c2 b7b5 c5d4 b5d5 d4d5 c8e6 f7e6 c7c8q|2654|npq
1Jeg9|4r3/R1R5/1p1Nppk1/6pp/1P5P/P5P1/1r2b3/4n1K1 b - -|f6f5 d6e8 e1f3 g1h1 f5f4 c7f7|2654|f
0CSTB|2r1rk2/1R2pp2/1RN3q1/2QpP1p1/5Pbp/2P1P1P1/6P1/6K1 w - -|c5d5 h4g3 c6e7 g6h7 e7g6 f8g8|2654|uv
0MotG|7k/1pb1q1pp/p2p4/4pr2/2P2Pn1/1P4P1/P3N1KP/2RR2Q1 w - -|h2h3 e5f4 h3g4 e7e2 g2h3 f5f6|2655|jv
02ynC|8/5ppk/7p/1p6/7q/1PQp3R/5PPK/4r3 b - -|h4d8 c3e1 d3d2 e1d1 d8c7 h3g3 c7c1 d1g4|2655|f
0Kw4g|r4q1k/1pp2b1n/1bnp4/p3p1N1/1P2P2Q/P1NP3P/1KP5/6R1 b - -|f8g7 g5h7 g7g1 h7g5 h8g7 h4h7 g7f6 h7f5|2655|jmy
0VSvx|5k2/8/P4r2/1K6/1PP3r1/8/6p1/6R1 b - -|f6f1 a6a7 g4g5 b5a4 f8g7 a7a8q|2656|nvA
08hpi|4qr2/6p1/5bk1/2pQp1p1/2P1P1R1/5B1R/P5K1/1r6 b - -|e8a8 g4g5 f6g5 f3h5 g6h7 h5e8 g5h6 d5a8|2656|jmqs
1LUUX|5r1k/p5pp/3Q2n1/4p3/4P1bq/2PPBBN1/PP3K1P/5R2 w - -|f2g2 g4h3 g2g1 h3f1 g1f1 f8f3|2657|ikp
14RLG|1k1rR2b/1pp5/p5Qp/P1Nq2p1/1P1p4/8/5PPP/6K1 b - -|d4d3 g6e4 d5e4 e8d8 b8a7 c5e4|2657|gmor
0xCrA|8/7R/7P/5p2/8/2k3PK/1p2r3/8 w - -|h7b7 e2e6 h6h7 e6h6 h3g2 h6h7 b7h7 b2b1q|2657|noA
0KbHM|3rkbr1/pp3pBp/4b3/3N1p2/8/P5Q1/1q3PPP/3RR1K1 b - -|b2g7 d5c7 e8e7 c7e6 f7e6 g3c7|2657|q
0fsRI|1k3b1r/pp4p1/1np2qp1/3p4/3Pp1B1/1Q5P/PPP3P1/2K2R1R b - -|f6d4 b3g3 b8a8 g3h4 a7a6 h4h8|2658|h
1Glot|4Q3/1p3pkp/p2N2pb/3P4/P7/6PP/1q3P2/5K2 b - -|b2c1 f1g2 c1c7 d6e4|2658|v
1lUOb|6k1/7p/3p2pB/5q2/1p4P1/1Rb4K/4QP1P/r7 b - -|f5e5 e2c4 d6d5 c4c8 g8f7 c8f8 f7e6 f8e8 e6d6 h6f4 e5f4 e8b8|2658|hm
0PhbW|3r1rk1/4R2p/p4pp1/1p1N4/4QPPb/8/P4q1P/3R3K b - -|f6f5 d5f6 h4f6 e4e6 g8h8 e6f6 f8f6 d1d8 f6f8 d8f8|2658|cmo
15DNC|8/7k/4qpp1/8/P4Q1K/6P1/8/8 w - -|f4g4 e6d5 g4e2 d5h1 h4g4 h1h5 g4f4 h5e2|2659|iuC
1NUD4|8/8/k3N2p/3p2p1/2p2bP1/2Pp3P/6P1/3K4 b - -|a6a5 e6f4 d5d4 f4d5 d4c3 d5c3|2660|u
0iunX|1q2r2k/6bp/1PR3p1/8/P4r2/4B3/2Q2P1P/4R1K1 w - -|a4a5 f4g4 g1h1 b8f4 c2e2 f4e4 f2f3 e4c6|2660|ghq
19Xib|8/7p/3k4/3p4/3K4/5PP1/8/8 b - -|d6e6 g3g4 e6d6 f3f4 d6e6 d4c5|2661|uwz
0Anwy|4rrk1/1p4p1/1q2pP1p/1bbp1n1P/p1n2BNN/P1PB3R/1P2QPP1/1R2K3 b - -|f5h4 g4h6 g8h8 f6g7 h8g7 h3g3|2661|npy
0Uio3|N2k2r1/pp2b2p/3p1q1p/4n3/3pP3/N7/PPP1QPPP/R4RK1 w - -|e2b5 e5f3 g1h1 g8g2|2662|hy
1YWc4|8/6p1/5pKp/4k3/8/5PP1/8/8 b - -|f6f5 f3f4 e5e4 g6g7 e4f3 g7h6|2662|z
0ue9S|8/5p2/4k3/1P1p4/P2P1P2/3b2P1/5K2/8 b - -|e6d6 g3g4 d3c2 a4a5|2662|uvB
0AByd|8/8/8/p7/1b3B2/3r1Q2/2k2PK1/8 w - -|f3d3 c2d3 f4e5 a5a4 f2f4 a4a3 f4f5 d3e4 e5a1 e4f5|2662|fu
1ZDks|8/6B1/2b3p1/2Pp1pP1/3P1K2/3k4/8/8 w - -|f4e5 d3e3 e5d6 c6a8 g7e5 f5f4 e5f4 e3f4|2662|uB
0FFta|6rk/1B5p/3p3b/4q3/p1P2p2/P2P1Q1P/5R1K/8 w - -|b7e4 g8g3 f3e2 f4f3 e4f3 h6e3|2663|q
0REfs|5R2/8/3r2p1/4pkp1/8/5P2/5PKP/8 b - -|d6f6 f8f6 f5f6 g2h3 g5g4 f3g4|2663|A
0BuCo|8/6k1/1p1p1pp1/3P4/2PqP2P/2n3P1/2B1Q1K1/8 w - -|e2g4 d4d2 g2h3 c3e2|2663|g
0F6Yf|2r5/5ppk/1p2b3/8/3Q4/Pq4P1/5P1P/K2R3R w - -|d4b2 b3f3 d1c1 c8a8 c1c3 f3h1 b2b1 h1b1|2663|y
0zm3c|8/8/4kp2/1pp5/8/P1P1P3/8/4K3 w - -|e1d2 e6d5 d2c2 c5c4|2663|vz
0fhGd|8/ppk4p/4pp2/2prP3/8/8/PPP1R1PP/2K5 b - -|d5e5 e2e5 f6e5 c1d2 c7d6 d2d3 e5e4 d3e4|2664|A
0kzBy|3r4/p1p2pk1/1p3qp1/8/2P3n1/1P1QPNP1/P4PK1/7R w - -|d3e4 g4f2 g2f2 d8d2 f2f1 d2d1 f1g2 f6b2|2664|hmp
1mUlv|2rr2k1/pp3ppp/2N1p3/8/1n2N3/8/PPPR1PPP/2K1R3 b - -|d8d2 c6b4 d2d4 a2a3|2664|fv
05bfa|5k2/6RK/7p/7P/5rP1/p7/8/8 w - -|h7h6 f4a4 g7g5 a3a2|2664|nA
0gMje|3r1r2/pp4k1/2p1b2p/5p2/4p3/P1B1P3/qPQ1BP1P/2KR4 b - -|g7f7 e2h5 f7e7 c3b4 e7f6 c2c3 f6g5 b4f8 d8d1 h5d1|2665|y
1DVDa|8/2b5/4p3/1PP4p/2K1k1p1/6P1/7P/8 b - -|h5h4 b5b6 h4g3 b6c7|2666|nB
13ATD|2r1r1k1/pq3ppp/3p4/5R2/2p5/1B6/PKP1QPPP/6NR w - -|e2f3 c4c3 b2a3 e8e4 f3e4 b7e4|2666|u
1DI0S|5b2/pb3pp1/1p1ppk1p/1P1P4/P1K1PPP1/3B3P/7B/8 b - -|f8e7 e4e5 d6e5 g4g5 h6g5 f4e5|2666|cB
1Hfyj|8/1pp3k1/2p2p2/p4K1P/4P3/3P4/1PP5/8 w - -|b2b3 b7b5 e4e5 f6e5 f5e5 g7h6 e5d4 h6h5|2666|uz
1XLx1|8/1p6/p1n1P3/P2p1N2/2pP2p1/2P2p1k/5K2/8 b - -|h3h2 f5e3 h2h3 e3d5 c6e7 d5e3|2666|wB
14fcL|8/1p4p1/p5p1/4k3/P7/1P2K2P/6P1/8 b - -|b7b5 a4b5 a6b5 h3h4 b5b4 e3d3 e5f4 d3c4|2666|uwz
02M6N|8/p5r1/1p6/1PkP4/4P2K/8/8/R7 b - -|c5b5 e4e5 g7e7 a1e1 b5c5 d5d6|2667|uA
18J3R|1k6/8/2P4p/6pP/2pp1p2/B1q5/2N2PP1/3B1K2 b - -|c3d2 a3d6 b8a7 d1g4 d2c2 f1g1 c2b1 g1h2|2667|mu
1eIE2|8/2p4r/1p6/1P1KP2P/1P6/5k2/6p1/6R1 w - -|e5e6 h7h5 d5c6 h5h7|2667|vA
1mk1s|5rk1/p4ppp/Q7/4P3/4b1q1/4P1P1/PP3P1P/2RR2K1 w - -|a6c4 g4f3 g1f1 f3h1 f1e2 e4f3 e2d2 f3d1|2667|i
107ve|8/p1p4p/6p1/3k1pP1/6P1/1P1K1P2/1PP5/8 w - -|c2c4 d5e5 d3e3 f5g4 f3g4 a7a5|2668|vz
0wRwQ|8/8/1p1k1p2/2p1pPp1/P1P3P1/4PBn1/3K4/8 b - -|e5e4 f3g2 d6e5 g2h3|2668|v
0Tirb|1r3rk1/1b3p2/4pPp1/p1p2q2/Pp2N3/3P1n2/1PP2PQ1/R1B2K1R w - -|c1h6 f5e4 g2h3 f3d2 h6d2 e4h1 h3h1 b7h1|2668|j
0ufe9|8/6pp/1p3k2/2pp4/p2P1PPP/P3K3/1P6/8 b - -|c5d4 e3d4 h7h5 g4g5 f6e6 g5g6 e6f6 d4d5|2668|wyz
1EMFb|8/p4kB1/Pp5p/6pP/2P1p1P1/b3P3/5K2/8 w - -|g7h6 a3e7 f2e1 f7g8 e1d2 g8h7 d2c3 e7f6|2669|uB
0GSb3|8/p7/1p2k3/2p5/4KP2/1P6/1P6/8 b - -|a7a5 f4f5 e6f6 e4f4 b6b5 f4e4 c5c4 b3c4|2669|z
0fLN6|8/p7/8/1Ppk2p1/6P1/3K4/P7/8 b - -|d5e5 d3c4 e5f4 a2a4 f4g4 a4a5|2669|uvz
1Ksao|r5k1/4bppp/2ppp3/q1n3P1/1p1P1P1P/1P2PQ2/1rP5/1NKR3R w - -|c1b2 a5a2 b2c1 a2c2 c1c2 a8a2 c2c1 c5b3|2670|cmop
0SOyp|2r3k1/1pq2p2/1r4bB/4b3/8/1B3Q2/PPPR1PP1/2K4R w - -|c2c3 b6b3 a2b3 c7a5 d2d5 a5a1 c1d2 a1h1 f3h3 h1h3|2670|imq
1Pn0I|8/p7/3R2p1/kp1Pp3/b3P3/5P2/6PP/6K1 w - -|d6g6 b5b4 g6g7 b4b3 g7b7 a4b5 b7a7 b5a6 a7a8 b3b2|2670|nuv
0Kd5m|4rrk1/pp4pp/1np2p2/6R1/3qN3/3B3Q/PPP3PP/4R2K b - -|f6g5 e4f6 d4f6 h3h7 g8f7 h7h5 g7g6 h5h7 f6g7 e1f1 f7e6 h7g7|2670|hmoy
1Zy8H|8/8/4Pk1p/3n4/8/1p6/2pK3P/4R3 w - -|d2c1 f6e7 c1b2 d5b4 b2b3 b4d3 e1e3 c2c1q|2670|nu
0RCbq|8/3k2p1/2p2p2/2Pp4/8/6P1/5PKP/8 w - -|f2f4 f6f5 g2f2 d5d4|2670|uvz
1E1eA|r3k2r/4b1p1/p3pn1p/q1p3P1/1p2b2P/1P2BP2/P1PQB3/1K1R3R b kq -|f6d5 f3e4 d5c3 d2c3 b4c3 e2h5 g7g6 h5g6 e8f8 g5h6|2671|fmy
0q1lv|1r2b1k1/p6p/q5p1/3Q1p1P/5P2/P1N5/1Bn2KP1/7R b - -|g8f8 d5c5 f8g8 c3d5 b8b2 d5e7 g8g7 e7f5 g6f5 c5e7 g7g8 e7e8|2672|gmquy
0cgc6|8/6pp/8/p2p1k2/2pP4/2P2KP1/P5P1/8 w - -|a2a4 h7h5 g3g4 h5g4 f3e3 f5g5|2673|uvz
0A38J|r4rk1/5pp1/p1p4p/8/1Pp1R2Q/5PP1/1P4KP/R1Bq4 w - -|h4g4 d1c2 g2h3 f7f5 g4g6 f5e4|2673|g
0sYy8|8/8/P1p5/1nPpK3/3P2k1/5p2/8/4N3 w - -|e1f3 g4f3 e5e6 b5c7 e6d7 c7a6|2673|fB
0jEvc|7k/p5p1/3PQ2p/4P3/1P3rK1/P6P/5r2/8 w - -|g4h5 f2g2 e6g6 g2g6 h5g6 h8g8|2673|uvC
19yX9|8/8/7P/6k1/5p2/7R/1p3r2/1K6 b - -|g5g4 h3h1 f2e2 h6h7 e2e8 h1g1 g4f5 g1g8 e8e1 b1b2|2674|nuA
026Tf|8/8/1p2k1pp/p2p4/3K1PPP/1PP5/8/8 b - -|e6d6 c3c4 d5c4 d4c4|2674|z
0qUKl|r1b5/ppqp1Rk1/2n4p/2NR4/Q7/2P1r3/PP2B1Pb/7K b - -|g7f7 d5f5 f7e8 e2h5 e8e7 a4h4 e7d6 h4f6 e3e6 c5e4|2675|chy
0JSpX|6k1/2p2p1p/3p2p1/1P3n2/2P2p2/B4BqP/6P1/3Q3K w - -|f3g4 g3a3 g4f5 g6f5|2676|f
0fyhv|8/5p1p/1p2k1p1/2p3PP/p1P1K1P1/P1P5/8/8 b - -|g6h5 g4h5 f7f6 g5f6 e6f6 e4d5 f6g5 d5c6 g5h5 c6b6 h5g4 b6c5|2677|z
1Rd69|5k2/5p2/pp6/P3P1pP/1pPpK3/8/7P/8 b - -|b6a5 e4d4 a5a4 d4d3 a4a3 d3c2|2678|vz
0qr6G|3rr1k1/1pq2pPp/p1bb4/5QP1/P2p4/2N5/1PP3BP/R4RK1 w - -|c3d5 d6h2 g1h1 d8d5 g2d5 e8e5|2678|jy
1BQRD|7R/5k2/7P/6P1/7K/4p3/8/r7 w - -|h6h7 e3e2 h8f8 f7g6|2678|nvA
0qHbU|r3r3/2q2pk1/b1p1p1p1/p1P3N1/4Q3/P7/5PP1/1B2R1K1 b - -|e8h8 g5e6 f7e6 e4g6 g7f8 g6f6 f8g8 e1e5 c7e5 f6e5|2679|go
15vpx|8/4b3/8/3k2p1/3P2Pp/pP1K3P/8/2B5 w - -|d3c3 a3a2 c1b2 d5e4|2679|nB
0xIi3|8/8/4kp1p/3p4/3K1P2/4P3/7P/8 b - -|h6h5 d4c5 e6f5 c5d5 f5g4 d5e6|2679|z
0FcGP|8/pp5p/7K/2p1k3/7P/PP6/5P2/8 w - -|h4h5 b7b5 h6h7 e5f6 b3b4 c5c4 h7g8 f6g5|2679|uz
1BEhX|6r1/3k3p/p7/1pBQb3/1P3q2/P4np1/6R1/7K b - -|d7e8 d5e6 e8d8 c5e7 d8c7 g2c2 f4c4 c2c4|2679|gy
11OQi|4br1k/1R6/3p2p1/3Bp2p/1p2Pp1b/2qP2PP/4QP2/5NK1 b - -|f4g3 e2e3 g6g5 e3a7 e8g6 b7b8|2680|u
1IRa8|2k5/2P5/1P6/4ppp1/7p/p3K2P/P4P2/8 w - -|f2f3 g5g4 h3g4 h4h3 e3f2 e5e4|2680|z
1WhAX|6k1/p6p/1pq2r2/2br2p1/P1P5/1P1PpRPP/2Q3K1/3R4 w - -|f3f6 d5d6 f6f3 h7h5 d3d4 g5g4 h3g4 h5g4|2680|hju
1U3Db|1r4r1/1qpnk1p1/p3p1Rp/1pb1Pn1P/2p1QB2/P4PNN/1P3P2/2KR4 b - -|f5g3 g6e6 e7e6 e4g6 d7f6 f4g3|2680|gmp
1ivzH|3r4/7k/PQ1b1q1p/1NpPp3/2P1P3/P4p2/5PB1/4R1K1 w - -|g2h3 f6g5 g1h1 g5h4|2680|h
1NiV9|8/8/5kp1/3bN1p1/1p1P1pP1/3K1P2/1P6/8 b - -|d5e6 d3e4 e6b3 d4d5 f6e7 e4d4|2681|uv
1Xe6L|8/1k6/8/1K3ppp/P4p2/7P/5PP1/8 w - -|b5c5 f4f3 g2f3 h5h4 f3f4 g5g4|2681|uz
1PSi7|8/8/3R4/6p1/6P1/1p4KP/1r6/2k5 w - -|h3h4 b2d2 d6c6 d2c2 c6e6 c2c3|2681|vA
04F9F|2r5/4p2k/p3P1pp/2pPQp2/1p6/8/qP4PP/2KR3R w - -|h2h4 c5c4 c1d2 c4c3 d2e2 c3b2 d1d2 b2b1q h1b1 a2b1|2682|hnsu
1RbNI|2krq2r/ppp2p2/3b4/3N2p1/2PBn1b1/6P1/PP2PPB1/R3QRK1 w - -|a1d1 f7f6 d5f6 e4f6 d4f6 e8h5 f6h8 d8h8|2682|mu
16v61|r4r1k/pp2Nppp/2p2n2/q3nQ2/7R/1B2P3/PP3PPP/5RK1 b - -|a8e8 b3c2 e8e7 h4h7 h8g8 h7g7 g8g7 f5g5 e5g6 g5a5|2682|mpuy
0ivtG|8/4k1pp/4p3/4K1PP/5P2/8/8/8 b - -|e7f7 e5d6 g7g6 h5g6 h7g6 d6d7|2683|z
0eVpJ|2r2rk1/pp4p1/4p1Q1/3pP1PR/3P4/2q2PK1/6P1/8 b - -|c3e1 g3h2 c8c6 h5h7 f8f7 g6h5|2683|qv
1LwCH|3r4/5p1k/1n2pPp1/2p1P1Pp/1pPp1B1P/1P1K4/2P5/R7 b - -|d8a8 a1a8 b6a8 f4d2 h7g8 d2b4 c5b4 d3d4 g8f8 d4c5 f8e8 c5b4|2683|o
0lGPK|1r2r3/p4pk1/6p1/4pbQp/3p2PR/7P/Pq3P2/2R2BK1 b - -|h5g4 c1c6 e8e6 c6e6 f5e6 g5e5 f7f6 e5e6|2684|kou
0uFf8|8/8/6p1/4kp1p/8/6PP/4KP2/8 w - -|f2f3 f5f4 g3g4 e5d4 h3h4 d4c3|2684|vz
0DaPh|5qk1/6pp/p1p1P3/2b3P1/4Q1n1/8/PPPP3P/R1B2K2 w - -|f1g2 f8f2 g2h3 h7h5 g5h6 g4f6|2685|u
13KU5|8/8/5n2/5P1p/3pBP2/2k2P2/5K2/8 w - -|f2e2 f6e4 f3e4 d4d3 e2f2 d3d2 f5f6 d2d1q|2685|n
1a17N|8/2k4p/5Kp1/pBP2p2/P3b3/6P1/7P/8 b - -|e4c6 b5c6 c7c6 h2h4|2685|vB
1bC2Z|2r2r2/1bp3k1/pp1qp3/5pQ1/2Pb4/8/PPB3P1/4RR1K b - -|g7f7 f1f5 f7e8 f5f8 d6f8 e1e6 e8d7 c2f5|2685|v
1gUy9|3q4/5k2/8/1p6/4p1Q1/7P/2p2PP1/6K1 w - -|g4f5 d8f6 f5d5 f7g7 d5d7 g7g6|2685|vC
0wE7b|r2q1r1k/p1p3p1/3bB2p/2p5/8/2Q5/PPPB1PPP/R5K1 w - -|d2h6 d8f6 c3f6 f8f6 e6d5 c7c6|2686|g
0ULQe|8/2pprN1p/2b2rp1/1p1q4/1Pk5/8/Q1P3PP/6RK b - -|c4d4 a2b2 d4e4 b2f6|2686|i
0t79Z|8/3B1K1k/2p2Pp1/pp4P1/8/2P5/P3r3/8 b - -|e2a2 d7f5 a2g2 f5g6 h7h8 f7e7 g2e2 e7f8 e2e5 f6f7|2686|n
1CumU|2k4r/1pp2ppp/p2r1n2/6N1/3nP1q1/P2B4/2PB1P1K/1R2QR2 w - -|e1e3 h7h6 g5f7 d4f3 e3f3 g4f3|2686|y
0hdcl|8/8/p7/2B2r1p/1Pk1KP1P/8/8/8 b - -|f5f7 c5d6 f7d7 e4e5 d7d8 e5e6 d8e8 d6e7|2686|uv
08OPe|r2q1k2/pppb2bQ/1n1p2p1/3P4/2P3P1/2NBr3/PP6/2KR3R b - -|e3d3 d1f1 d7f5 h7g6 d8f6 f1f5|2686|h
1l5fr|k4r2/pp4p1/6p1/1P1Qp3/P1p3P1/2P1q3/2K5/3R4 b - -|f8f2 c2b1 a7a6 a4a5 a6b5 a5a6|2686|huv
03QN5|8/p7/1p1k4/2pp4/2PPp2p/1PK1P2P/P7/8 b - -|a7a6 d4c5 b6c5 c4d5 d6d5 b3b4|2687|z
0ydjN|4r2k/1p4p1/p1pb3p/5P2/PP1P2P1/2P1q2P/6Q1/4BR1K w - -|g2f2 e3h3 h1g1 e8e4 f2g2 e4g4|2687|hy
00jdm|r3r1k1/ppp2ppN/3p4/2bq1b1Q/3p4/3B1P2/PPP4P/R1B3K1 b - -|g7g6 h7f6 g8g7 h5h4 e8h8 h4h8 a8h8 f6d5 f5d3 c2d3|2688|g
1jPUP|4Q3/5Rpk/5bp1/3p4/2pn1B2/5r1P/5PPK/q7 w - -|g2f3 d4f3 h2g3 f3h4 f7f6 a1f6|2688|u
1GZCw|6k1/R7/5p2/2p2r1P/4pP1P/P2qQ1K1/8/8 w - -|e3d3 e4d3 g3f2 c5c4|2688|v
13n76|8/4k1p1/4p2p/4P3/6P1/5K1P/8/8 w - -|h3h4 e7d7 g4g5 h6h5|2688|vz
1UhfO|r4r1k/2p1q1p1/pbppB2p/7Q/7n/2N4P/PP3PP1/R1B2RK1 w - -|e6b3 f8f2 f1f2 e7e1 g1h2 e1f2 h5e2 f2g1|2689|hmopy
160gq|5rk1/6p1/R7/5q2/8/P3P3/3NKP1Q/8 w - -|d2f3 f5f3 e2e1 f8c8|2689|v
19ivK|1r6/R1k5/4p1pp/3p4/3P1PP1/7P/3K4/8 b - -|b8b7 a7b7 c7b7 f4f5 g6f5 g4f5|2690|A
1C0iw|2q1r1k1/3b1pb1/3R1P2/p6p/1pp5/2P3BP/PP3QPK/8 b - -|g7f8 d6d5 f8h6 d5h5 h6e3 f2c2|2690|v
0QXpS|r5rk/pp1qpp1p/1n4b1/3Pb3/3P1N1p/1QN5/PP3PPP/R2R2K1 w - -|f4g6 g8g6 d4e5 a8g8 g2g3 h4g3 f2g3 g6g3 h2g3 g8g3|2690|muy
1DS7O|Q7/3nq1pk/2p1p2p/1p1pB3/2rP1P2/4P2P/6P1/R5K1 b - -|e7h4 e5g7 h7g7 a1a7 h4e7 a8c8|2690|hm
13lGl|6k1/PbN1rpp1/3p2q1/3P4/2pB3p/3n1P2/3Q2PP/1R4K1 b - -|h4h3 c7e6 f7e6 b1b7 e7b7 a7a8q b7b8 a8b8|2690|gn
0ELid|1r4k1/5r2/3PR2p/4Pnq1/1NpPQ1p1/2P2p2/6PP/5RK1 w - -|b4d5 f3f2 f1f2 g5c1 f2f1 c1f1 g1f1 f5g3|2690|jmnpy
1ZTQ4|8/8/4pp2/2k5/3pK1P1/2p2P2/3R4/8 w - -|d2c2 c5c4 c2g2 f6f5 g4f5 e6f5 e4f5 d4d3|2691|A
1dIIv|6k1/2p2ppp/3b4/r7/p1P1qPN1/3r3P/1PQ2R1K/R1B5 w - -|f2e2 d3h3 h2h3 e4f3 h3h4 g7g5 f4g5 f3g3 h4h5 g3h3|2692|cmp
1Rycf|6k1/5p2/pQ1bp2p/6p1/4nP2/P3P2P/4N1PK/4r3 w - -|b6d4 e1e2 d4e4 d6f4 h2g1 f4g3|2692|v
0ihgi|2k1r2r/2p1qp2/p4bn1/1pPpP2p/bP1P2pP/P3B1P1/2NN4/1RQ2RK1 b - -|f6e5 d4e5 e7e5 e3f2 a4c2 c1c2|2692|u
0XVxO|8/7p/6p1/p5P1/1k6/N1p5/nPK4P/8 b - -|a5a4 a3b1 a4a3 b2c3 b4a4 b1d2|2692|vB
0mGPY|2r3k1/1p5p/3R2pP/1P6/5Pb1/1K2P3/2r5/5B1R w - -|d6d4 g4e6 b3a4 b7b6|2692|v
0Ap38|2kr1bQ1/p1p4p/6p1/4Pb2/5P2/2Pq4/PP4PP/RNB2R1K w - -|f1e1 f8c5 g8b3 c5f2 b1d2 f2e1|2692|u
1OMk1|2r2rk1/1p5p/5RpB/1P2p1Q1/8/7P/q5P1/7K b - -|a2b1 h1h2 f8e8 g5g4 b1c2 g4d7 c2c7 d7d5|2692|v
1kH5z|r5k1/4b1pp/bnpqp3/p7/2P5/2N5/PP1NQ1PP/R1B4K b - -|a8f8 c4c5 d6c5 e2a6 b6c4 d2f3|2692|jv
070A2|8/5p2/R5p1/P6p/5PkP/6P1/6K1/r7 w - -|a6a8 a1a2 g2f1 g4g3 a8a7 a2f2 f1e1 f2f4|2692|oA
1Duag|8/1p6/p7/4k1pp/PP1p4/3K1PP1/7P/8 b - -|e5d5 f3f4 g5f4 g3f4 h5h4 h2h3 b7b6 a4a5 b6a5 b4a5 d5c5 f4f5|2693|uvwz
1F4eh|8/1pp5/p2p1p2/3PkPp1/1PP3P1/P3K3/8/8 b - -|b7b6 a3a4 b6b5 a4a5 b5c4 b4b5 e5d5 b5a6|2694|uz
1jX02|8/p6p/1p2k1pK/3pP3/1P1P1PP1/P2b4/7P/8 b - -|e6f7 h6h7 d3e2 h2h3 e2f1 f4f5 g6f5 g4g5|2694|uvB
1YcJ5|8/2b5/4k1Pp/3p1p2/2pP3K/1pP5/1P6/2B5 w - -|c1h6 f5f4 h4g4 c7a5 h6f4 a5c3|2694|uB
0n4f5|r4rk1/1p3p2/pq2bR1p/3p2p1/8/2NB2bP/PPP3P1/R2Q3K b - -|g8g7 d1h5 g7f6 c3d5 f6g7 d5b6|2695|m
0NwuC|6rk/1pp2R1p/p2p2r1/8/1b2P2q/1PNP1Q2/1PP4N/R6K w - -|c3d5 b4e1 f3f6 h4f6 f7h7 h8h7 d5f6 g6f6|2695|u
0vuKs|r1b1kb1r/pp2pppp/2p4B/4P3/8/2N5/PqP1QPPP/3RKB1R b Kkq -|g7h6 c3b5 b2b5 e2b5 c6b5 f1b5 c8d7 b5d7|2695|m
0QwBE|r5k1/1p4bp/p5p1/3Pn3/4pqB1/7P/PP3P2/2RQ1RK1 w - -|c1c7 e5f3 g4f3 g7e5 f1e1 f4h2 g1f1 e4f3|2695|qy
0KqWA|8/1p4kp/6p1/p7/3rB1N1/1q6/6PP/4RR1K b - -|a5a4 e4d5 b3d5 e1e7 g7h8 g4f6|2695|mq
10QWb|8/5pk1/4p1p1/8/4B1P1/1Q3PK1/1p6/6q1 w - -|g3f4 f7f6 b3e6 g6g5 f4f5 g1c5|2696|u
0YVun|8/6p1/1p4P1/p3kp2/PP6/2P1K3/8/8 w - -|b4a5 b6a5 c3c4 e5f6 c4c5 f6e5 c5c6 e5d6 c6c7 d6c7|2696|z
0YWuY|r1b2r2/p4k1p/3p1p1q/8/8/2Q2R2/P3B1PB/7K b - -|c8g4 c3c7 f7g8 c7c4 g8h8 c4g4|2696|g
0ASiF|8/6p1/3kp2p/pp1p4/3P1P1P/P2K1PP1/8/8 w - -|d3e3 a5a4 e3d3 b5b4 a3b4 d6c6|2696|uvz
0GuTM|5rk1/1R5p/2p3p1/3p4/P2P2P1/2r5/6P1/R5K1 b - -|c3d3 a4a5 d3d2 a1e1 d2a2 e1e7|2697|uA
03qeA|6k1/6p1/7p/1p2P3/2p5/7P/1P1rRKP1/8 b - -|d2e2 f2e2 g8f7 e2e3 f7e7 e3e4 e7e6 e4d4|2697|w
0fTsF|8/2P2p1p/6pk/8/3Q3P/PP4PK/3p4/4q3 w - -|c7c8q e1h1 h3g4 d2d1q d4d1 f7f5 c8f5 g6f5 g4f5 h1d1|2698|nC
1cwOC|4r1k1/1Q3pp1/p3p2p/4n3/2P1B3/1PN1q3/P4rPP/2R2R1K w - -|c3a4 e3f4 h1g1 e5g4 g2g3 f4e3 b7b6 f2f1|2698|jy
0vS7s|5rk1/p5p1/2p4p/3p3q/N4r2/1PP2pQP/P3R1P1/5R1K w - -|g2f3 f4f3 f1f3 f8f3 e2e5 g7g5 e5e3 f3g3|2698|u
0p70I|2k4r/4bp2/p3q3/B1p1Pp1r/3Q1Pp1/P2P3P/6P1/2R1R1K1 b - -|g4h3 c1c5 e7c5 d4c5 c8b8 c5c7 b8a8 a5b6|2699|vy`;
